export const tileCount = 24;

export function shuffled(items, random) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}

export function createGame(cities, random = Math.random, tiles = tileCount) {
  const solved = new Map();
  let deck = [];
  let previous;
  let round;
  let points = 0;

  function next() {
    if (round?.complete) {
      solved.clear();
      points = 0;
      deck = [];
    }
    if (!deck.length) {
      deck = shuffled(cities.filter(city => !solved.has(city.id)), random);
      if (deck.length > 1 && deck[0] === previous) [deck[0], deck[1]] = [deck[1], deck[0]];
    }
    const city = deck.shift();
    previous = city;
    const neighbours = shuffled(cities.filter(item => item !== city && item.area === city.area), random).slice(0, 2);
    const others = shuffled(cities.filter(item => item !== city && !neighbours.includes(item)), random);
    const choices = shuffled([city, ...neighbours, ...others.slice(0, 3 - neighbours.length)], random);
    round = { city, choices, opened: new Set(), result: null, earned: 0, complete: false };
    return round;
  }

  return {
    next,
    get streak() { return solved.size; },
    get points() { return points; },
    get run() { return [...solved]; },
    reveal(index) {
      if (!round || round.result || !Number.isInteger(index) || index < 0 || index >= tiles ||
          round.opened.has(index)) return false;
      round.opened.add(index);
      return true;
    },
    guess(id) {
      if (!round || round.result || !round.opened.size || !round.choices.some(item => item.id === id)) return null;
      round.result = id === round.city.id ? 'correct' : 'wrong';
      if (round.result === 'correct') {
        solved.set(id, round.opened.size);
        round.earned = tiles + 1 - round.opened.size;
        points += round.earned;
        round.complete = solved.size === cities.length;
      } else {
        solved.clear();
        points = 0;
      }
      return round.result;
    },
  };
}
