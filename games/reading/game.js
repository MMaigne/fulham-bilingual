import { byId, element, text, toggle } from '../../lib/ui.js';
import { passages } from './texts.js';
import { wordsIn, wordsPerMinute } from './scoring.js';

const duration = 60_000;
const clock = byId('clock');
const timer = byId('timer-panel');
const passageBody = byId('passage-body');
const errorsInput = byId('errors');
const quizForm = byId('quiz-form');
const modeButtons = [...byId('modes').querySelectorAll('button')];
const params = new URLSearchParams(location.search);
const requestedLevel = Number(params.get('niveau'));
let level = params.has('random') ? Math.floor(Math.random() * passages.length) : 0;
if (Number.isInteger(requestedLevel) && requestedLevel >= 1 && requestedLevel <= passages.length) {
  level = requestedLevel - 1;
}
let mode = params.get('mode') === 'comprehension' ? 'comprehension' : 'fluence';
let phase = 'ready';
let passage;
let wordCount;
let wordButtons = [];
let elapsed = duration;
let startedAt;
let countdown;
let lastWord = 0;
let audioContext;

const levelButtons = passages.map(({ title }, index) => {
  const button = element('button', '', index + 1);
  button.type = 'button';
  button.setAttribute('aria-label', `Niveau ${index + 1}, ${title}`);
  button.addEventListener('click', () => {
    if (level === index) return;
    level = index;
    loadPassage();
  });
  return button;
});
byId('levels').append(...levelButtons);

function announce(message) {
  text(byId('announcement'), message);
}

function setPhase(nextPhase) {
  phase = nextPhase;
  timer.dataset.phase = phase;
  const reading = phase === 'reading';
  const marking = phase === 'mark';
  for (const button of [...modeButtons, ...levelButtons]) button.disabled = reading;
  text(byId('timer-instruction'), {
    ready: 'Lis à voix haute dès que le texte apparaît.',
    reading: 'Lis à voix haute.',
    mark: 'Stop ! Clique sur le dernier mot lu.',
    result: '',
  }[phase]);
  byId('start').hidden = phase !== 'ready';
  byId('finished').hidden = !reading;
  byId('no-word').hidden = !marking;
  byId('retry').hidden = !reading && !marking;
  text(byId('retry'), reading ? 'Annuler' : 'Recommencer');
  byId('fluence-result').hidden = mode !== 'fluence' || phase !== 'result';
}

function showText({ chooseWord = false, highlight = 0 } = {}) {
  wordButtons = [];
  let position = 0;
  const paragraphs = passage.paragraphs.map(paragraph => {
    const node = element('p');
    if (!chooseWord && !highlight) return text(node, paragraph);
    let cursor = 0;
    for (const { value, offset } of wordsIn(paragraph)) {
      node.append(paragraph.slice(cursor, offset));
      position += 1;
      if (chooseWord) {
        const button = element('button', 'word-choice', value);
        button.type = 'button';
        button.dataset.position = position;
        button.tabIndex = position === (lastWord || 1) ? 0 : -1;
        node.append(button);
        wordButtons.push(button);
      } else {
        node.append(position === highlight ? element('mark', 'marked-word', value) : value);
      }
      cursor = offset + value.length;
    }
    node.append(paragraph.slice(cursor));
    return node;
  });
  passageBody.replaceChildren(...paragraphs);
}

function resetFluence() {
  window.clearInterval(countdown);
  lastWord = 0;
  elapsed = duration;
  errorsInput.value = '';
  text(clock, '1:00');
  passageBody.replaceChildren();
  byId('passage-source').hidden = true;
  announce('');
  setPhase('ready');
}

function loadPassage() {
  passage = passages[level];
  wordCount = passage.paragraphs.reduce((sum, paragraph) => sum + wordsIn(paragraph).length, 0);
  levelButtons.forEach((button, index) => toggle(button, index === level));
  for (const button of modeButtons) toggle(button, button.dataset.mode === mode);
  text(byId('passage-subject'), `${passage.subject} · Niveau ${level + 1} sur ${passages.length}`);
  text(byId('passage-title'), passage.title);
  byId('timer-panel').hidden = mode !== 'fluence';
  byId('quiz-panel').hidden = mode !== 'comprehension';
  resetFluence();
  if (mode === 'comprehension') {
    showText();
    showSource();
    buildQuiz();
  }
}

function showSource() {
  if (!passage.source) return;
  const [name, url] = passage.source;
  const link = byId('source-link');
  link.href = url;
  text(link, name);
  byId('passage-source').hidden = false;
}

function prepareSound() {
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    audioContext ??= new Audio();
    audioContext.resume().catch(() => {});
  } catch {
    // The timer also signals the end visually and through the status message.
  }
}

function chime() {
  if (audioContext?.state !== 'running') return;
  const tone = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const now = audioContext.currentTime;
  tone.frequency.value = 660;
  gain.gain.setValueAtTime(.14, now);
  gain.gain.exponentialRampToValueAtTime(.001, now + .3);
  tone.connect(gain).connect(audioContext.destination);
  tone.start(now);
  tone.stop(now + .31);
}

function moveToWord(position, preventScroll = false) {
  const button = wordButtons[position - 1];
  if (!button) return;
  const previous = passageBody.querySelector('button[tabindex="0"]');
  if (previous) previous.tabIndex = -1;
  button.tabIndex = 0;
  button.focus({ preventScroll });
}

function markLastWord() {
  window.clearInterval(countdown);
  elapsed = duration;
  text(clock, '0:00');
  setPhase('mark');
  showText({ chooseWord: true });
  chime();
  announce('Une minute écoulée. Choisis le dernier mot lu.');
  const timerBottom = timer.getBoundingClientRect().bottom;
  const visibleWord = wordButtons.find(button => button.getBoundingClientRect().top >= timerBottom);
  moveToWord(Number(visibleWord?.dataset.position || 1), true);
}

function tick() {
  const seconds = Math.max(0, Math.ceil((duration - (performance.now() - startedAt)) / 1000));
  if (seconds === 0) {
    markLastWord();
    return;
  }
  text(clock, `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`);
}

function startReading() {
  prepareSound();
  startedAt = performance.now();
  setPhase('reading');
  showText();
  byId('passage-title').focus({ preventScroll: true });
  countdown = window.setInterval(tick, 100);
}

function finishEarly() {
  elapsed = performance.now() - startedAt;
  if (elapsed >= duration) {
    markLastWord();
    return;
  }
  window.clearInterval(countdown);
  selectWord(wordCount);
}

function updateFluenceScore() {
  const hasErrors = errorsInput.value !== '';
  const errors = Math.min(lastWord, Math.max(0, Math.trunc(errorsInput.valueAsNumber || 0)));
  const score = wordsPerMinute(lastWord, elapsed, errors);
  const label = hasErrors ? 'correctement ' : '';
  text(byId('fluence-score'), `${score} mot${score === 1 ? '' : 's'} ${label}lu${score === 1 ? '' : 's'} par minute`);
  const errorSummary = hasErrors ? ` · ${errors} erreur${errors === 1 ? '' : 's'}` : '';
  const time = Math.max(1, Math.round(elapsed / 1000));
  text(byId('fluence-details'), `${lastWord} mot${lastWord === 1 ? '' : 's'} parcouru${lastWord === 1 ? '' : 's'} en ${time} s${errorSummary}.`);
}

function selectWord(position) {
  lastWord = position;
  errorsInput.max = position;
  if (errorsInput.value !== '' && errorsInput.valueAsNumber > position) errorsInput.value = position;
  byId('change-word').hidden = elapsed < duration;
  setPhase('result');
  showText({ highlight: position });
  showSource();
  updateFluenceScore();
  byId('fluence-score').focus();
}

function buildQuiz() {
  byId('quiz-result').hidden = true;
  byId('quiz-submit').hidden = false;
  const questions = passage.questions.map(({ prompt, choices }, questionIndex) => {
    const field = element('fieldset');
    field.append(element('legend', '', `${questionIndex + 1}. ${prompt}`));
    choices.forEach((choice, index) => {
      const label = element('label', 'quiz-option');
      const radio = element('input');
      Object.assign(radio, { type: 'radio', name: `question-${questionIndex}`, value: index, required: true });
      label.append(radio, element('span', '', choice));
      field.append(label);
    });
    return field;
  });
  byId('questions').replaceChildren(...questions);
}

quizForm.addEventListener('submit', event => {
  event.preventDefault();
  const responses = new FormData(quizForm);
  if (passage.questions.some((_, index) => !responses.has(`question-${index}`))) return;
  let score = 0;
  [...byId('questions').children].forEach((field, questionIndex) => {
    const { answer, feedback } = passage.questions[questionIndex];
    const selected = Number(responses.get(`question-${questionIndex}`));
    const correct = selected === answer;
    if (correct) score += 1;
    [...field.querySelectorAll('label')].forEach((label, answerIndex) => {
      if (answerIndex === answer) label.dataset.answer = 'correct';
      else if (answerIndex === selected) label.dataset.answer = 'wrong';
    });
    field.disabled = true;
    field.append(element('p', 'quiz-feedback', `${correct ? 'Bonne réponse.' : 'À revoir.'} ${feedback}`));
  });
  text(byId('quiz-score'), `Score de compréhension : ${score} sur ${passage.questions.length}`);
  byId('quiz-submit').hidden = true;
  byId('quiz-result').hidden = false;
  byId('quiz-score').focus();
});

function replayFluence() {
  resetFluence();
  byId('start').focus();
}

byId('start').addEventListener('click', startReading);
byId('finished').addEventListener('click', finishEarly);
byId('no-word').addEventListener('click', () => selectWord(0));
byId('retry').addEventListener('click', replayFluence);
byId('retry-result').addEventListener('click', replayFluence);
byId('change-word').addEventListener('click', () => {
  byId('passage-source').hidden = true;
  setPhase('mark');
  showText({ chooseWord: true });
  moveToWord(lastWord || 1);
});
errorsInput.addEventListener('input', updateFluenceScore);
errorsInput.addEventListener('change', () => {
  if (errorsInput.value !== '') {
    errorsInput.value = Math.min(lastWord, Math.max(0, Math.trunc(errorsInput.valueAsNumber || 0)));
    updateFluenceScore();
  }
});
passageBody.addEventListener('click', event => {
  const button = event.target.closest('button[data-position]');
  if (button && phase === 'mark') selectWord(Number(button.dataset.position));
});
passageBody.addEventListener('keydown', event => {
  const position = Number(event.target.dataset.position);
  if (!position || phase !== 'mark') return;
  const next = { ArrowRight: position + 1, ArrowLeft: position - 1, Home: 1, End: wordCount }[event.key];
  if (!next) return;
  event.preventDefault();
  moveToWord(next);
});
byId('quiz-retry').addEventListener('click', () => {
  buildQuiz();
  quizForm.querySelector('input').focus();
});
for (const button of modeButtons) {
  button.addEventListener('click', () => {
    if (mode === button.dataset.mode) return;
    mode = button.dataset.mode;
    loadPassage();
  });
}
loadPassage();
