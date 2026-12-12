import { createCompetition } from '../../lib/competition.js';
import { getLanguage, getRecord, saveRecord, setLanguage } from '../../lib/preferences.js';
import { byId, element, showLanguage, text } from '../../lib/ui.js';
import { cities } from './places.js?v=2';
import { places } from '../paris/places.js';
import { parisCopy } from '../paris/copy.js';
import { copy } from './copy.js?v=2';
import { createGame, tileCount as defaultSize } from './round.js?v=3';

const area = document.body.dataset.photoGame;
const bridges = area === 'paris-ponts';
const pool = area ? places.filter(place => place.area === (bridges ? 'ponts' : 'monuments')) : cities;
const tileCount = bridges ? 4 : defaultSize;
const gameId = area || 'capitales-europe';
let game = createGame(pool, Math.random, tileCount);
const recordRound = 'points';
const maxPoints = pool.length * tileCount;
const photo = byId('photo');
const tiles = byId('tiles');
const choices = byId('choices');
const result = byId('result');
const next = byId('next');
const credit = byId('credit');

let language = getLanguage();
let round;
let picked;
let photoState = 'loading';
const strings = () => area ? { ...copy[language], ...parisCopy(language, bridges) } : copy[language];

function resetGame() {
  game = createGame(pool, Math.random, tileCount);
  startRound(true);
}

const competition = createCompetition(byId('competition'), {
  language: () => language, board: () => area || 'capitals', start: resetGame, quit: resetGame,
});

const tileButtons = Array.from({ length: tileCount }, (_, index) => {
  const button = element('button', 'capital-tile', index + 1);
  button.type = 'button';
  button.addEventListener('click', () => {
    if (photoState !== 'ready' || !game.reveal(index)) return;
    updateTiles();
    updateChoices();
    updateCounters();
  });
  return button;
});
tiles.append(...tileButtons);

const choiceButtons = Array.from({ length: 4 }, (_, index) => {
  const button = element('button', 'capital-choice');
  button.type = 'button';
  button.addEventListener('click', () => {
    const choice = round.choices[index];
    const previous = game.run;
    if (photoState !== 'ready' || !game.guess(choice.id)) return;
    if (round.result === 'wrong' && previous.length) competition.complete({ run: previous });
    if (round.complete) competition.complete({ run: game.run });
    picked = choice.id;
    if (round.result === 'correct') saveRecord(gameId, recordRound, maxPoints, game.points, 0);
    renderRound();
    byId('result-title').focus();
  });
  return button;
});
choices.append(...choiceButtons);

function updateLabels() {
  const labels = strings();
  showLanguage(language);
  document.title = labels.title + ' | Fulham Bilingual';
  for (const id of ['title', 'level', 'instructions', 'question']) text(byId(id), labels[id]);
  text(byId('home-link'), labels.home);
  text(byId('tiles-label'), labels.tiles);
  text(byId('streak-label'), labels.streak);
  text(byId('points-label'), labels.points);
  text(byId('best-label'), labels.best);
  text(byId('scope'), labels.scope(pool.length));
  text(byId('scoring-rule'), labels.scoringRule(tileCount));
  text(byId('scope-detail'), labels.scopeDetail);
  tiles.setAttribute('aria-label', labels.tileGroup);
  byId('counters').setAttribute('aria-label', labels.counters);
}

function updateTiles() {
  for (const [index, button] of tileButtons.entries()) {
    const open = round.opened.has(index);
    button.classList.toggle('is-open', open);
    button.disabled = photoState !== 'ready' || Boolean(round.result);
    button.setAttribute('aria-disabled', String(open || button.disabled));
    button.setAttribute('aria-label', strings()[open ? 'openTile' : 'tile'](index + 1));
  }
  tiles.hidden = Boolean(round.result);
}

function updateChoices() {
  const labels = strings();
  text(byId('status'), {
    loading: labels.loading,
    error: labels.unavailable,
    ready: round.opened.size ? labels.ready : labels.revealFirst,
  }[photoState]);
  byId('status').hidden = Boolean(round.result);
  for (const [index, choice] of round.choices.entries()) {
    const button = choiceButtons[index];
    text(button, choice.name[language]);
    button.disabled = photoState !== 'ready' || !round.opened.size || Boolean(round.result);
    const outcome = round.result && (choice.id === round.city.id ? 'correct' : choice.id === picked ? 'wrong' : '');
    if (outcome) button.dataset.result = outcome;
    else delete button.dataset.result;
  }
}

function updateCounters() {
  text(byId('tile-score'), round.opened.size + ' / ' + tileCount);
  text(byId('streak'), game.streak);
  text(byId('points'), game.points);
  text(byId('best'), getRecord(gameId, recordRound, maxPoints).score);
}

function showCredit() {
  const { city } = round;
  const labels = strings();
  const original = element('a', '', labels.source);
  original.href = city.credit.source;
  const license = element('a', '', city.credit.license);
  license.href = city.credit.licenseUrl;
  for (const link of [original, license]) {
    link.target = '_blank';
    link.rel = 'noopener';
  }
  credit.replaceChildren(
    element('strong', '', city.landmark[language]),
    document.createTextNode(' · ' + labels.photo + ' ' + city.credit.author + ' · '),
    original,
    document.createTextNode(' · '),
    license,
    document.createTextNode(' · ' + labels.crop),
  );
}

function renderRound() {
  updateTiles();
  updateChoices();
  updateCounters();
  const labels = strings();
  result.hidden = !round.result;
  credit.hidden = !round.result;
  next.hidden = !round.result && photoState !== 'error';
  text(next, round.complete ? labels.replay : round.result === 'wrong' ? labels.restart : labels.next);
  if (!round.result) return;

  const city = round.city;
  result.dataset.outcome = round.result;
  text(byId('result-title'), round.complete ? labels.complete(pool.length) : labels[round.result](city.name[language], city.country[language]));
  text(byId('result-detail'), round.result === 'correct' ? labels.solved(round.opened.size, round.earned) : labels.reset);
  photo.alt = city.landmark[language] + ' · ' + city.name[language];
  showCredit();
}

function startRound(focus = false) {
  round = game.next();
  picked = null;
  photo.hidden = true;
  photo.alt = '';
  photoState = 'loading';
  renderRound();
  if (focus) byId('board').focus();

  const active = round;
  const imageBase = (area ? '../paris/photos/' : './photos/') + round.city.id + '.webp';
  const version = ['li', 'pt', 'xk'].includes(round.city.id) ? '?v=2' : '';
  photo.src = new URL(imageBase + version, import.meta.url).href;
  photo.decode().then(() => {
    if (round !== active) return;
    photoState = 'ready';
    photo.hidden = false;
    renderRound();
  }, () => {
    if (round !== active) return;
    photoState = 'error';
    renderRound();
  });
}

for (const button of document.querySelectorAll('[data-language]')) {
  button.addEventListener('click', () => {
    language = button.dataset.language;
    setLanguage(language);
    competition.refresh();
    updateLabels();
    renderRound();
  });
}
next.addEventListener('click', () => startRound(true));

updateLabels();
startRound();
