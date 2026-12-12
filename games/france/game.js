import { createCompetition } from '../../lib/competition.js';
import { getLanguage, getRecord, saveRecord, setLanguage, starsFor } from '../../lib/preferences.js';
import { byId, element, showLanguage, showStars, text, toggle } from '../../lib/ui.js';
import { copy } from './copy.js?v=3';
import { placeDetail, rounds } from './data.js?v=2';
import { drawInset, drawMap } from './map.js?v=2';

const gameId = 'france';
const modeIcons = { learn: '◇', practice: '◎', challenge: '★' };
const labels = {
  'home-link': 'home', 'subject-label': 'subject', 'game-title': 'title', 'restart-text': 'restart',
  'numbers-label': 'numbers', 'record-label': 'record', 'play-again': 'playAgain', 'credit-label': 'credit',
  'assessment-link-text': 'assessment',
};
const roundIds = Object.keys(rounds);
const random = new URLSearchParams(location.search).get('random') === '1';
let language = getLanguage();
let round = random ? roundIds[Math.floor(Math.random() * roundIds.length)] : 'regions';
let mode = random ? 'practice' : 'learn';
let state;
let mapTargets = new Map();
const topicButtons = new Map();
const modeButtons = new Map();
const nodes = Object.fromEntries([
  ...Object.keys(labels), 'game-controls', 'topics', 'modes', 'map', 'map-caption', 'insets', 'status',
  'question', 'instruction', 'progress', 'feedback', 'learn-places', 'number-answers', 'answer-numbers',
  'hint', 'next', 'restart', 'personal-best', 'record', 'record-stars', 'board', 'results', 'result-stars',
  'result-title', 'result-score', 'result-detail',
].map(id => [id, byId(id)]));
const previousRecordLabel = element('span', 'previous-record');
previousRecordLabel.hidden = true;
nodes['personal-best'].append(previousRecordLabel);

const competition = createCompetition(byId('competition'), {
  language: () => language, board: () => 'france/' + round,
  start: () => { mode = 'challenge'; start(); nodes.question.focus(); },
  quit: () => { mode = 'learn'; start(); },
});
competition.setEntryVisible(true);

function recordId() {
  return rounds[round].recordId ?? round;
}

function shuffle(values) {
  const list = [...values];
  for (let index = list.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [list[index], list[other]] = [list[other], list[index]];
  }
  return list;
}

function start() {
  state = {
    order: shuffle(rounds[round].places), index: 0, score: 0, startedAt: performance.now(),
    seconds: null, selected: null, wrong: new Set(), hinted: false, locked: false, done: false,
    message: '', newRecord: false,
  };
  nodes['number-answers'].open = false;
  refreshLanguage();
}

function correctPlace() {
  return state.order[state.index];
}

function numberFor(place) {
  return rounds[round].places.indexOf(place) + 1;
}

function choose(place, keyboard) {
  if (mode === 'learn') {
    state.selected = place;
    update();
    return;
  }
  if (state.locked || state.done || state.wrong.has(place.id)) return;
  state.selected = place;
  if (place === correctPlace()) {
    if (!state.hinted && !state.wrong.size) state.score++;
    state.message = 'correct';
    state.locked = true;
  } else {
    state.wrong.add(place.id);
    state.message = mode === 'practice' ? 'retry' : 'correction';
    state.locked = mode === 'challenge';
  }
  if (state.locked && state.index + 1 === state.order.length) {
    state.seconds = Math.round((performance.now() - state.startedAt) / 1000);
  }
  update();
  if (keyboard && state.locked) nodes.next.focus();
}

function advance() {
  if (!state.locked || state.done) return;
  state.index++;
  if (state.index === state.order.length) {
    state.done = true;
    competition.complete({ score: state.score });
    if (mode === 'challenge') {
      state.newRecord = saveRecord(gameId, recordId(), state.order.length, state.score, state.seconds);
    }
    update();
    nodes['result-title'].focus();
    return;
  }
  state.selected = null;
  state.wrong.clear();
  state.hinted = false;
  state.locked = false;
  state.message = '';
  update();
  nodes.question.focus();
}

function hint(event) {
  if (state.locked || state.done || mode !== 'practice') return;
  state.hinted = true;
  state.message = 'hinted';
  update();
  if (event.detail === 0) nodes.question.focus();
}

function createChoices(container, entries, stored, onSelect, className) {
  for (const [id, icon] of entries) {
    const button = element('button', className);
    button.type = 'button';
    const symbol = element('span', 'option-icon', icon);
    symbol.setAttribute('aria-hidden', 'true');
    symbol.dataset.option = id;
    const label = element('span');
    button.append(symbol, label);
    button.addEventListener('click', () => onSelect(id));
    container.append(button);
    stored.set(id, { button, label });
  }
}

function refreshLanguage() {
  const strings = copy[language];
  const learning = mode === 'learn';
  showLanguage(language);
  document.title = strings.title + ' | Fulham Bilingual';
  for (const [id, key] of Object.entries(labels)) text(nodes[id], strings[key]);
  nodes['game-controls'].setAttribute('aria-label', strings.settings);
  nodes.topics.setAttribute('aria-label', strings.topic);
  nodes.modes.setAttribute('aria-label', strings.mode);
  nodes.progress.setAttribute('aria-label', strings.progress);
  nodes['learn-places'].setAttribute('aria-label', strings.places);
  text(nodes['map-caption'], round === 'drom' ? strings.worldMap : strings.metroMap);
  for (const [id, { button, label }] of topicButtons) {
    text(label, rounds[id][language]);
    toggle(button, id === round);
  }
  for (const [id, { button, label }] of modeButtons) {
    text(label, strings[id]);
    toggle(button, id === mode);
  }

  mapTargets = drawMap(nodes.map, round, language, learning, choose);
  nodes['learn-places'].replaceChildren();
  nodes['answer-numbers'].replaceChildren();
  nodes.insets.replaceChildren();
  for (const place of rounds[round].places) {
    const number = numberFor(place);
    const placeButton = element('button', learning ? 'place-name' : 'answer-number', learning ? place[language] : number);
    placeButton.type = 'button';
    placeButton.addEventListener('click', event => choose(place, event.detail === 0));
    placeButton.setAttribute('aria-label', learning ? place[language] : strings.marker + number);
    nodes[learning ? 'learn-places' : 'answer-numbers'].append(placeButton);
    mapTargets.get(place.id).push(placeButton);

    if (round === 'drom') {
      const inset = element('button', 'map-inset');
      inset.type = 'button';
      inset.setAttribute('aria-label', learning ? place[language] : strings.marker + number);
      inset.append(drawInset(place), element('span', 'inset-number', number));
      inset.addEventListener('click', event => choose(place, event.detail === 0));
      nodes.insets.append(inset);
      mapTargets.get(place.id).push(inset);
    }
  }
  update();
}

function updateTargets() {
  for (const [id, targets] of mapTargets) {
    const active = state.selected?.id === id;
    const correct = correctPlace()?.id === id;
    for (const target of targets) {
      target.classList.toggle('is-selected', mode === 'learn' && active);
      target.classList.toggle('is-correct', mode !== 'learn' && state.locked && correct);
      target.classList.toggle('is-wrong', mode !== 'learn' && state.wrong.has(id));
      target.classList.toggle('is-hinted', state.hinted && !state.locked && correct);
      if (target.getAttribute('role') !== 'button' && target.tagName !== 'BUTTON') continue;
      if (mode === 'learn') toggle(target, active);
      else target.setAttribute('aria-disabled', String(state.locked || state.wrong.has(id)));
    }
  }
}

function updateFeedback(strings, learning) {
  const feedback = nodes.feedback;
  let title = '';
  let detail = '';
  if (learning && state.selected) {
    title = state.selected[language];
    detail = placeDetail(state.selected, language);
  } else if (state.message) {
    if (state.message === 'correction') {
      const correct = correctPlace();
      title = strings.correction + numberFor(correct) + ' · ' + correct[language];
      detail = placeDetail(correct, language);
    } else if (state.message === 'hinted') {
      title = strings.hinted(numberFor(correctPlace()));
    } else {
      title = strings[state.message];
      if (state.message === 'correct') detail = placeDetail(correctPlace(), language);
    }
  }
  feedback.hidden = !title;
  feedback.dataset.status = state.message;
  if (feedback.textContent === title + detail) return;
  feedback.replaceChildren();
  if (title) feedback.append(element('strong', '', title));
  if (detail) feedback.append(element('span', '', detail));
}

function updateResult(strings) {
  const challenge = mode === 'challenge';
  const total = state.order.length;
  const personal = getRecord(gameId, recordId(), total);
  nodes['result-stars'].hidden = !challenge;
  showStars(nodes['result-stars'], starsFor(state.score, total), language);
  text(nodes['result-title'], strings.done);
  text(nodes['result-score'], challenge ?
    strings.report(state.score, total, state.seconds) : strings.score(state.score, total));
  text(nodes['result-detail'], challenge ?
    (state.newRecord ? strings.recordSet : strings.recordLine(personal.score, total)) : '');
}

function update() {
  const strings = copy[language];
  const learning = mode === 'learn';
  const total = state.order.length;
  const last = state.index === total - 1;
  nodes.board.classList.toggle('is-done', state.done);
  nodes.board.setAttribute('aria-labelledby', state.done ? 'result-title' : 'question');
  nodes.results.hidden = !state.done;
  nodes['restart'].hidden = learning || state.done;
  if (state.done) {
    updateResult(strings);
    return;
  }

  text(nodes.status, learning ? strings.learn : strings.quizProgress(state.index + 1, total));
  text(nodes.question, learning ? strings.learnQuestion : correctPlace()[language]);
  text(nodes.instruction, learning ? strings.learnInstruction :
    strings[mode + 'Instruction']);
  nodes.progress.hidden = learning;
  nodes.progress.max = total;
  nodes.progress.value = state.index + Number(state.locked);
  nodes.insets.hidden = round !== 'drom';
  nodes['learn-places'].hidden = !learning;
  nodes['number-answers'].hidden = learning;
  nodes.hint.hidden = mode !== 'practice' || state.locked || state.hinted;
  nodes.next.hidden = learning || !state.locked;
  text(nodes.hint, strings.hint);
  text(nodes.next, last ? strings.finish : strings.next);
  const personal = getRecord(gameId, recordId(), total);
  const hasRecord = personal.score > 0 || personal.seconds !== null;
  nodes['personal-best'].hidden = mode !== 'challenge';
  text(nodes.record, hasRecord ? personal.score + ' / ' + total +
    (personal.seconds === null ? '' : ' · ' + personal.seconds + ' s') : strings.noRecord);
  showStars(nodes['record-stars'], starsFor(personal.score, total), language);
  const previousRecord = rounds[round].previousRecord;
  const previous = mode === 'challenge' && previousRecord
    ? getRecord(gameId, previousRecord.id, previousRecord.total)
    : null;
  previousRecordLabel.hidden = !previous || (previous.score === 0 && previous.seconds === null);
  if (!previousRecordLabel.hidden) text(previousRecordLabel, strings.previousRecord(previous.score, previousRecord.total));
  updateTargets();
  updateFeedback(strings, learning);
}

createChoices(nodes.topics, Object.entries(rounds).map(([id, item]) => [id, item.icon]), topicButtons, id => {
  if (id === round) return;
  competition.leave();
  round = id;
  start();
}, 'topic-button');
createChoices(nodes.modes, Object.entries(modeIcons), modeButtons, id => {
  if (id === mode && !competition.active) return;
  competition.leave();
  mode = id;
  start();
}, 'mode-button');
nodes.modes.append(byId('assessment-link'));
for (const button of document.querySelectorAll('[data-language]')) {
  button.addEventListener('click', () => {
    language = button.dataset.language;
    setLanguage(language);
    competition.refresh();
    refreshLanguage();
  });
}
nodes.restart.addEventListener('click', start);
nodes.next.addEventListener('click', advance);
nodes.hint.addEventListener('click', hint);
nodes['play-again'].addEventListener('click', () => {
  start();
  nodes.question.focus();
});
start();
