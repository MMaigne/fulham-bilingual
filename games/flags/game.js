import { createCompetition } from '../../lib/competition.js';
import { byId, element, showLanguage, text, toggle } from '../../lib/ui.js';
import { getLanguage, setLanguage } from '../../lib/preferences.js';
import { shuffled } from '../capitals/round.js?v=3';
import { countryRows } from './countries.js';

const zones = {
  europe: ['Europe', 'Europe', 'Europe'],
  world: ['Monde', 'World', null],
  africa: ['Afrique', 'Africa', 'Africa'],
  americas: ['Amériques', 'Americas', 'Americas'],
  asia: ['Asie', 'Asia', 'Asia'],
  oceania: ['Océanie', 'Oceania', 'Oceania'],
};
const labels = {
  fr: {
    title: 'Drapeaux d’Europe et du monde', level: 'CM1–CM2 · Géographie',
    'home-link': 'Tous les jeux', instructions: 'Observe le drapeau entier et choisis le pays qui lui correspond.',
    'zone-label': 'Continent', practice: 'Entraînement', challenge: 'Défi de 10 drapeaux',
    question: 'À quel pays appartient ce drapeau ?', flag: 'Drapeau à reconnaître',
    next: 'Drapeau suivant', finish: 'Voir le score', replay: 'Rejouer',
    correct: name => 'Bravo ! ' + name + '.',
    wrong: name => 'Ce drapeau est celui de ce pays : ' + name + '.',
    progress: (round, score, length) => 'Question ' + round + (length ? ' / ' + length : '') + ' · ' + score + ' pts',
    results: 'Défi terminé', final: score => score + ' bonnes réponses sur 10',
    unavailable: 'Le drapeau n’a pas pu se charger.', retry: 'Réessayer',
  },
  en: {
    title: 'Flags of Europe and the world', level: 'Years 5–6 · Geography',
    'home-link': 'All games', instructions: 'Look at the whole flag and choose its country.',
    'zone-label': 'Continent', practice: 'Practise', challenge: '10-flag challenge',
    question: 'Which country uses this flag?', flag: 'Flag to identify',
    next: 'Next flag', finish: 'See your score', replay: 'Play again',
    correct: name => 'Correct! ' + name + '.',
    wrong: name => 'This is the flag of ' + name + '.',
    progress: (round, score, length) => 'Question ' + round + (length ? ' / ' + length : '') + ' · ' + score + ' pts',
    results: 'Challenge complete', final: score => score + ' correct answers out of 10',
    unavailable: 'The flag could not load.', retry: 'Try again',
  },
};
const zone = byId('zone');
const canvas = byId('flag');
const context = canvas.getContext('2d');
const assets = new Map();
const length = 10;
let language = getLanguage();
let mode = 'practice';
let deck;
let item;
let choices;
let answered;
let score;
let index;
let finished;
let imageStatus;
let loaded = 0;
const t = () => labels[language];
const competition = createCompetition(byId('competition'), {
  language: () => language, board: () => 'flags/' + zone.value,
  start: () => start('challenge', true), quit: () => start('practice', true),
});
const randomize = list => shuffled(list, Math.random);
const name = row => row[language === 'fr' ? 1 : 2];

function loadImage(atlas) {
  if (!assets.has(atlas)) {
    const image = new Image();
    image.src = new URL('./atlas/' + atlas + '.webp', import.meta.url).href;
    assets.set(atlas, image.decode().then(() => image).catch(error => {
      assets.delete(atlas);
      throw error;
    }));
  }
  return assets.get(atlas);
}

async function drawFlag() {
  const request = ++loaded;
  const [,,,, atlas, x, y, width, height] = item;
  imageStatus = 'loading';
  context.clearRect(0, 0, canvas.width, canvas.height);
  render();
  try {
    const image = await loadImage(atlas);
    if (loaded !== request) return;
    context.drawImage(image, x, y, width, height, (240 - width) / 2, (156 - height) / 2, width, height);
    imageStatus = 'ready';
  } catch {
    if (loaded !== request) return;
    imageStatus = 'error';
  }
  render();
}

function advance() {
  const pool = countryRows.filter(row => !zones[zone.value][2] || row[3] === zones[zone.value][2]);
  if (!deck.length) {
    deck = randomize(pool);
    if (deck[0] === item) deck.push(deck.shift());
  }
  item = deck.shift();
  // Keep nearly identical flags apart when both countries are in the same pool.
  const comparable = [['td', 'ro'], ['id', 'mc'], ['pl', 'sg'], ['ci', 'ie']];
  const candidates = pool.filter(row => row !== item && !comparable.some(pair => pair.includes(row[0]) && pair.includes(item[0])));
  const neighbours = randomize(candidates.filter(row => row[3] === item[3])).slice(0, 2);
  const others = randomize(candidates.filter(row => !neighbours.includes(row)));
  choices = randomize([item, ...neighbours, ...others.slice(0, 3 - neighbours.length)]);
  index++;
  answered = null;
  drawFlag();
}

function start(nextMode, focus = false) {
  mode = nextMode;
  deck = [];
  index = 0;
  score = 0;
  finished = false;
  advance();
  if (focus) byId('question').focus();
}

function render() {
  const copy = t();
  showLanguage(language);
  document.title = copy.title + ' | Fulham Bilingual';
  for (const id of ['title','level','instructions','home-link','zone-label','practice','challenge']) text(byId(id), copy[id]);
  for (const option of zone.options) text(option, zones[option.value][language === 'fr' ? 0 : 1]);
  toggle(byId('practice'), mode === 'practice');
  toggle(byId('challenge'), mode === 'challenge');
  canvas.setAttribute('aria-label', answered ? name(item) : copy.flag);
  byId('flag-frame').hidden = finished;
  text(byId('progress'), copy.progress(index, score, mode === 'challenge' ? length : null));
  byId('progress').hidden = finished;
  text(byId('question'), finished ? copy.results : copy.question);
  const buttons = finished ? [] : choices.map(choice => {
    const button = element('button', 'capital-choice', name(choice));
    button.type = 'button';
    button.disabled = Boolean(answered) || imageStatus !== 'ready';
    if (answered) {
      if (choice === item) button.dataset.result = 'correct';
      else if (choice === answered) button.dataset.result = 'wrong';
    }
    button.addEventListener('click', () => {
      answered = choice;
      if (choice === item) score++;
      render();
      byId('next').focus();
    });
    return button;
  });
  byId('choices').replaceChildren(...buttons);
  text(byId('feedback'), finished ? copy.final(score) : imageStatus === 'error' ? copy.unavailable :
    answered ? copy[answered === item ? 'correct' : 'wrong'](name(item)) : '');
  const next = byId('next');
  next.hidden = !finished && !answered && imageStatus !== 'error';
  text(next, finished ? copy.replay : imageStatus === 'error' ? copy.retry :
    mode === 'challenge' && index === length ? copy.finish : copy.next);
}

for (const key of Object.keys(zones)) {
  const option = element('option');
  option.value = key;
  zone.append(option);
}
function freePlay(nextMode) {
  competition.leave();
  start(nextMode, true);
}

zone.addEventListener('change', () => freePlay(mode));
byId('practice').addEventListener('click', () => freePlay('practice'));
byId('challenge').addEventListener('click', () => freePlay('challenge'));
byId('next').addEventListener('click', () => {
  if (finished) start(mode, true);
  else if (imageStatus === 'error') drawFlag();
  else if (mode === 'challenge' && index === length) {
    finished = true;
    competition.complete({ score });
    render();
    byId('question').focus();
  } else {
    advance();
    byId('question').focus();
  }
});
for (const button of document.querySelectorAll('[data-language]')) {
  button.addEventListener('click', () => {
    language = button.dataset.language;
    setLanguage(language);
    competition.refresh();
    render();
  });
}
start('practice');
