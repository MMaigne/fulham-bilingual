import { byId, element, text } from '../../lib/ui.js';
import { questionsFor, roundLength, shuffle } from './questions.js';

const setup = byId('setup');
const quiz = byId('quiz');
const result = byId('result');
const period = byId('period');
const length = byId('length');
const questionHeading = byId('question');
const options = byId('options');
const feedback = byId('feedback');
const next = byId('next');
const retry = byId('retry');
const nextRound = byId('next-round');

let remaining = [];
let round = [];
let index = 0;
let correctCount = 0;
let mistakes = [];
let answered = false;

function show(panel, heading) {
  for (const section of [setup, quiz, result]) section.hidden = section !== panel;
  heading.focus();
}

function updateBankSize() {
  const count = questionsFor(period.value).length;
  text(byId('bank-size'), count + ' questions dans cette sélection.');
  text(length.options[1], 'Série complète · ' + count + ' questions');
}

function displayPrompt(question) {
  return question.prompt.replace('___', '______');
}

function showQuestion() {
  const question = round[index];
  answered = false;
  feedback.hidden = true;
  feedback.textContent = '';
  next.hidden = true;

  const progress = byId('progress');
  progress.max = round.length;
  progress.value = index;
  text(byId('position'), 'Question ' + (index + 1) + ' sur ' + round.length);
  text(byId('question-kind'), question.label);
  text(questionHeading, displayPrompt(question));
  options.replaceChildren(...shuffle(question.answers).map(answer => {
    const button = element('button', 'vocab-option', answer);
    button.type = 'button';
    button.addEventListener('click', () => answerQuestion(question, answer));
    return button;
  }));
  show(quiz, questionHeading);
}

function answerQuestion(question, answer) {
  if (answered) return;
  answered = true;
  const expected = question.answers[0];
  const correct = answer === expected;

  if (correct) correctCount++;
  else mistakes.push({ question, answer });

  for (const option of options.children) {
    option.disabled = true;
    if (option.textContent === expected) option.dataset.result = 'correct';
    else if (option.textContent === answer) option.dataset.result = 'wrong';
  }

  const message = correct ? 'Bonne réponse !' : 'Réponse attendue : ' + expected + '.';
  feedback.dataset.result = correct ? 'correct' : 'wrong';
  feedback.hidden = false;
  text(feedback, [message, question.detail].filter(Boolean).join(' '));
  byId('progress').value = index + 1;
  text(next, index === round.length - 1 ? 'Voir mon score' : 'Question suivante');
  next.hidden = false;
  next.focus();
}

function showResult() {
  const score = byId('score');
  const mistakesPanel = byId('mistakes-panel');
  text(score, 'Ton score · ' + correctCount + ' / ' + round.length);
  text(byId('result-message'), mistakes.length
    ? 'Tu peux relire les corrections et refaire les questions que tu as manquées.'
    : 'Tu as trouvé toutes les réponses.');
  mistakesPanel.hidden = mistakes.length === 0;
  mistakesPanel.open = false;
  byId('mistakes').replaceChildren(...mistakes.map(({ question, answer }) => {
    const item = element('li');
    item.append(
      element('strong', '', displayPrompt(question)),
      element('p', '', 'Ta réponse : ' + answer + ' · Réponse attendue : ' + question.answers[0]),
    );
    if (question.detail) item.append(element('p', '', question.detail));
    return item;
  }));
  retry.hidden = mistakes.length === 0;
  nextRound.hidden = remaining.length === 0;
  show(result, score);
}

function startRound(questions) {
  round = questions;
  index = 0;
  correctCount = 0;
  mistakes = [];
  showQuestion();
}

function startNextRound() {
  const count = length.value === 'full' ? remaining.length : roundLength;
  startRound(remaining.splice(0, count));
}

function startSelection() {
  remaining = shuffle(questionsFor(period.value));
  startNextRound();
}

byId('setup-form').addEventListener('submit', event => {
  event.preventDefault();
  startSelection();
});
period.addEventListener('change', updateBankSize);
next.addEventListener('click', () => {
  index++;
  if (index === round.length) showResult();
  else showQuestion();
});
retry.addEventListener('click', () => startRound(shuffle(mistakes.map(item => item.question))));
nextRound.addEventListener('click', startNextRound);
for (const id of ['back-from-quiz', 'back-from-result']) {
  byId(id).addEventListener('click', () => show(setup, byId('setup-title')));
}

updateBankSize();
if (new URLSearchParams(location.search).has('random')) startSelection();
