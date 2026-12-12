import test from 'node:test';
import assert from 'node:assert/strict';
import { access } from 'node:fs/promises';
import { cities } from '../games/capitals/places.js';
import { createGame, tileCount } from '../games/capitals/round.js';

test('every capital has a unique photo, credit and four distinct choices', async () => {
  assert.equal(cities.length, 51);
  assert.equal(new Set(cities.map(city => city.id)).size, cities.length);
  assert.equal(new Set(cities.map(city => city.credit.source)).size, cities.length);
  await Promise.all(cities.map(async city => {
    assert.ok(city.credit.author && city.credit.licenseUrl.startsWith('https://'));
    assert.ok(city.name.fr && city.name.en && city.landmark.fr && city.landmark.en);
    await access(new URL('../games/capitals/photos/' + city.id + '.webp', import.meta.url));
  }));

  const game = createGame(cities, () => 0.41);
  const seen = new Set();
  for (let index = 0; index < cities.length; index++) {
    const { city, choices, opened } = game.next();
    assert.equal(new Set(choices.map(choice => choice.id)).size, 4);
    assert.ok(choices.includes(city));
    assert.equal(opened.size, 0);
    seen.add(city.id);
  }
  assert.equal(seen.size, cities.length);
});

test('wrong guess resets the streak and the next city starts with every tile closed', () => {
  const game = createGame(cities, () => 0.2);
  const first = game.next();
  assert.equal(game.guess(first.city.id), null);
  assert.equal(game.reveal(tileCount), false);
  assert.equal(game.reveal(0), true);
  assert.equal(game.reveal(0), false);
  assert.equal(first.opened.size, 1);
  assert.equal(game.guess(first.city.id), 'correct');
  assert.equal(game.streak, 1);
  assert.equal(game.reveal(1), false);

  const second = game.next();
  assert.notEqual(second.city.id, first.city.id);
  assert.equal(game.reveal(3), true);
  const wrong = second.choices.find(choice => choice !== second.city);
  assert.equal(game.guess(wrong.id), 'wrong');
  assert.equal(game.guess(second.city.id), null);
  assert.equal(game.streak, 0);

  const third = game.next();
  assert.notEqual(third.city.id, second.city.id);
  assert.equal(third.opened.size, 0);
  assert.equal(third.result, null);
});

test('the shuffle never repeats the last capital when the deck starts again', () => {
  const game = createGame(cities, () => 0);
  const revealed = Array.from({ length: cities.length * 3 }, () => game.next().city.id);
  for (let index = 1; index < revealed.length; index++) {
    assert.notEqual(revealed[index], revealed[index - 1]);
  }
});

test('opening fewer tiles earns more points and a wrong guess resets the total', () => {
  const game = createGame(cities, () => .41);
  let round = game.next();
  assert(game.reveal(0));
  assert.equal(game.guess(round.city.id), 'correct');
  assert.equal(round.earned, 24);
  assert.equal(game.points, 24);
  round = game.next();
  for (let tile = 0; tile < tileCount; tile++) assert(game.reveal(tile));
  assert.equal(game.guess(round.city.id), 'correct');
  assert.equal(round.earned, 1);
  assert.equal(game.points, 25);
  round = game.next();
  assert(game.reveal(0));
  assert.equal(game.guess(round.choices.find(choice => choice !== round.city).id), 'wrong');
  assert.equal(game.points, 0);
  assert.equal(game.streak, 0);
});

test('after a loss, winning means recognising each capital in the same streak', () => {
  const sample = cities.slice(0, 7);
  const game = createGame(sample, () => .41);
  const first = game.next();
  assert(game.reveal(0));
  assert.equal(game.guess(first.choices.find(choice => choice !== first.city).id), 'wrong');
  const visited = new Set();
  for (let index = 0; index < sample.length; index++) {
    const round = game.next();
    assert(!visited.has(round.city.id));
    visited.add(round.city.id);
    assert(game.reveal(0));
    assert.equal(game.guess(round.city.id), 'correct');
    assert.equal(round.complete, index === sample.length - 1);
  }
  const fresh = game.next();
  assert(fresh.city);
  assert.equal(game.points, 0);
  assert.equal(game.streak, 0);
});
