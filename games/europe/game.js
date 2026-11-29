import { getLanguage, getRecord, saveRecord, setLanguage, starsFor } from '../../lib/preferences.js';
import { byId, element, showLanguage, showStars, text } from '../../lib/ui.js';
import { gameLevels, games, gameUrl, roundSize } from './config.js';
import { copy } from './copy.js';
import { flagSources } from './flags.js';
import { drawMap } from './map.js';
import { comparisonFor, createQuestions, createRound, nextStep, submitAnswer } from './questions.js';

const params = new URLSearchParams(location.search);
const requestedGame = params.get('game');
const mode = Object.hasOwn(games, requestedGame) ? requestedGame : 'capitals';
const game = games[mode];

let language = getLanguage();
let level = gameLevels(mode)[0];
let round = null;
let startedAt = 0;
let improved = false;
let inputValue = '';

function start(chosenLevel, questions = createQuestions(mode, chosenLevel), review = false) {
  level = chosenLevel;
  round = createRound(questions, review);
  startedAt = performance.now();
  improved = false;
  inputValue = '';
  render();
  byId('question').focus();
}

function menu() {
  round = null;
  render();
  byId('title').focus();
}

function flag(country, label) {
  const image = element('img', 'europe-flag');
  image.src = flagSources[country.id];
  image.alt = label;
  return image;
}

function renderMenu(strings) {
  text(byId('menu-title'), mode === 'mixed' ? strings.start : strings.choose);
  const entries = gameLevels(mode).map((id, index) => {
    const [title, years] = strings.levels[id];
    const record = getRecord(game.id, id, roundSize);
    const button = element('button', 'europe-level');
    button.type = 'button';
    button.dataset.level = id;
    button.append(
      element('span', 'europe-year', years),
      element('strong', '', title),
      element('span', '', strings.levelHints[mode][index]),
    );
    if (record.seconds !== null) {
      const stars = element('span', 'stars');
      stars.setAttribute('role', 'img');
      showStars(stars, starsFor(record.score, roundSize), language);
      button.append(element('span', 'europe-record', strings.record(record.score)), stars);
    }
    button.setAttribute('aria-label', [title, years, strings.levelHints[mode][index]].join(' · '));
    button.addEventListener('click', () => start(id));
    return button;
  });
  byId('levels').replaceChildren(...entries);
}

function choose(value) {
  submitAnswer(round, value);
  renderQuestion(copy[language]);
  byId('next').focus();
}

function renderChoices(step, question, strings) {
  const answers = step.options.map((option, index) => {
    const button = element('button', 'europe-choice');
    button.type = 'button';
    button.dataset.option = option.id;
    if (step.type === 'country-flag') {
      button.append(flag(option, strings.flagChoice(index + 1)));
      button.classList.add('europe-flag-choice');
    } else if (step.type === 'capital-location') {
      text(button, strings.marker(index + 1));
    } else {
      text(button, option[step.type === 'country-capital' ? 'capital' : 'name'][language]);
    }
    if (round.answer) {
      button.disabled = true;
      if (option === question.country) button.classList.add('is-correct');
      else if (option === round.answer.choice) button.classList.add('is-wrong');
    } else {
      button.addEventListener('click', () => choose(option));
    }
    return button;
  });
  byId('answers').replaceChildren(...answers);
  byId('answers').hidden = !answers.length;
}

function renderFeedback(question, step, strings) {
  const feedback = byId('feedback');
  const comparison = byId('comparison');
  comparison.replaceChildren();
  comparison.hidden = true;
  feedback.className = 'europe-feedback';
  text(feedback, '');
  byId('next').hidden = !round.answer;
  if (!round.answer) return;

  const { correct, choice } = round.answer;
  const { country } = question;
  const flagsQuestion = step.type.endsWith('flag') || step.type.startsWith('flag');
  const pair = !correct && flagsQuestion ? comparisonFor(question, choice) : undefined;
  const explanation = flagsQuestion ? country.name[language] :
    country.capital[language] + ' · ' + country.name[language];
  text(feedback, (correct ? strings.found : strings.missed) + ' ' + explanation);
  feedback.classList.add(correct ? 'is-correct' : 'is-wrong');
  if (pair) {
    const flags = element('div', 'europe-flag-pair');
    for (const member of [country, choice]) {
      const figure = element('figure');
      figure.append(flag(member, ''), element('figcaption', '', member.name[language]));
      flags.append(figure);
    }
    comparison.append(flags, element('p', '', pair[language]));
    comparison.hidden = false;
  } else if (step.type === 'country-flag' && !correct) {
    const answer = element('figure');
    answer.append(flag(country, ''), element('figcaption', '', country.name[language]));
    comparison.append(answer);
    comparison.hidden = false;
  }
}

function renderQuestion(strings) {
  const { question, retry } = round.current;
  const { country } = question;
  const step = question.steps[round.step];
  const { type } = step;
  const total = round.questions.length;
  const progress = byId('progress');
  progress.max = total;
  progress.value = round.scored;
  text(byId('progress-label'), retry ? strings.retry : strings.progress(round.scored + 1, total));
  const subject = type.startsWith('capital-') ? country.capital[language] : country.name[language];
  text(byId('question'), strings.questions[type](subject));

  const instruction = byId('instruction');
  const line = type === 'capital-location' ? strings.place : '';
  text(instruction, mode === 'mixed' ? strings.twoSteps(round.step + 1, line || strings.flag) : line);
  instruction.hidden = !instruction.textContent;
  const promptFlag = byId('prompt-flag');
  promptFlag.hidden = type !== 'flag-country';
  promptFlag.replaceChildren(...(promptFlag.hidden ? [] : [flag(country, strings.flag)]));

  const locating = type === 'capital-location';
  const mapPanel = byId('map-panel');
  mapPanel.hidden = !locating && type !== 'country-capital' &&
    !(round.answer && (type === 'flag-country' || type === 'country-flag'));
  if (!mapPanel.hidden) {
    const caption = locating ? (round.answer ? strings.countryMap(country.name[language]) : strings.map) :
      type === 'country-capital' ? strings.country(country.name[language]) : strings.countryMap(country.name[language]);
    text(byId('map-caption'), caption);
    drawMap(byId('map'), {
      country,
      options: locating ? step.options : [],
      answer: round.answer,
      onSelect: choose,
    });
  }

  const input = byId('capital');
  byId('answer-form').hidden = type !== 'type-capital';
  input.value = inputValue;
  input.disabled = Boolean(round.answer);
  byId('submit').disabled = Boolean(round.answer);
  renderChoices(step, question, strings);
  renderFeedback(question, step, strings);
}

function renderResults(strings) {
  const total = round.questions.length;
  const stars = byId('result-stars');
  stars.hidden = round.review;
  if (!round.review) showStars(stars, starsFor(round.score, total), language);
  text(byId('results-title'), round.review ? strings.reviewed : strings.result);
  text(byId('results-score'), strings.score(round.score, total));
  text(byId('results-record'), improved ? strings.newRecord : '');
  byId('results-record').hidden = !improved;
  byId('review').hidden = !round.mistakes.length;
  text(byId('review'), strings.review(round.mistakes.length));
}

function render() {
  showLanguage(language);
  const strings = copy[language];
  document.title = game.title[language] + ' | Fulham Bilingual';
  text(byId('title'), game.title[language]);
  text(byId('description'), game.description[language]);
  const assignments = {
    'home-link': 'home', subject: 'subject', back: 'back', 'results-back': 'back',
    credit: 'credit', 'answer-label': 'answer', submit: 'submit', next: 'next', again: 'again',
    'other-language': 'otherLanguage',
  };
  for (const [id, key] of Object.entries(assignments)) text(byId(id), strings[key]);

  const more = byId('more-games');
  more.setAttribute('aria-label', strings.more);
  more.replaceChildren(...Object.entries(games).filter(([id]) => id !== mode).map(([id, other]) => {
    const link = element('a', 'button button-secondary', other.title[language]);
    link.href = gameUrl(id);
    return link;
  }));

  byId('menu').hidden = Boolean(round);
  byId('quiz').hidden = !round || round.finished;
  byId('results').hidden = !round?.finished;
  if (!round) renderMenu(strings);
  else if (round.finished) renderResults(strings);
  else renderQuestion(strings);
}

for (const button of document.querySelectorAll('[data-language]')) {
  button.addEventListener('click', () => {
    language = button.dataset.language;
    setLanguage(language);
    render();
  });
}
byId('back').addEventListener('click', menu);
byId('results-back').addEventListener('click', menu);
byId('capital').addEventListener('input', event => { inputValue = event.target.value; });
byId('answer-form').addEventListener('submit', event => {
  event.preventDefault();
  if (inputValue.trim()) choose(inputValue);
});
byId('next').addEventListener('click', () => {
  nextStep(round);
  inputValue = '';
  if (round.finished && !round.review) {
    const seconds = Math.round((performance.now() - startedAt) / 1000);
    improved = saveRecord(game.id, level, roundSize, round.score, seconds);
  }
  render();
  byId(round.finished ? 'results-title' : 'question').focus();
});
byId('again').addEventListener('click', () => start(level));
byId('review').addEventListener('click', () => start(level, round.mistakes, true));
byId('other-language').addEventListener('click', () => {
  language = language === 'fr' ? 'en' : 'fr';
  setLanguage(language);
  start(level, round.questions, round.review);
});

if (params.get('random') === '1') start(level);
else render();
