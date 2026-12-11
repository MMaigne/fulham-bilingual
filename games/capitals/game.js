import { getLanguage, setLanguage } from '../../lib/preferences.js';
import { byId, element, showLanguage, text } from '../../lib/ui.js';
import { cities } from './places.js';
import { copy } from './copy.js';
import { createGame, tileCount } from './round.js';

const game = createGame(cities);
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
const strings = () => copy[language];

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
    if (photoState !== 'ready' || !game.guess(choice.id)) return;
    picked = choice.id;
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
  text(byId('scope'), labels.scope(cities.length));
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
}

function showCredit() {
  const { city } = round;
  const labels = strings();
  const original = element('a', '', labels.source);
  original.href = city.credit.source;
  const license = element('a', '', city.credit.license);
  license.href = city.credit.licenseUrl;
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
  text(next, round.result === 'wrong' ? labels.restart : labels.next);
  if (!round.result) return;

  const city = round.city;
  result.dataset.outcome = round.result;
  text(byId('result-title'), labels[round.result](city.name[language], city.country[language]));
  text(byId('result-detail'), round.result === 'correct' ? labels.solved(round.opened.size) : labels.reset);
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
  if (focus) byId('question').focus();

  const active = round;
  photo.src = new URL('./photos/' + round.city.id + '.webp', import.meta.url).href;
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
    updateLabels();
    renderRound();
  });
}
next.addEventListener('click', () => startRound(true));

updateLabels();
startRound();
