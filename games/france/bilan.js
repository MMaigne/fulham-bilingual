import { getLanguage, setLanguage } from '../../lib/preferences.js';
import { byId, element, showLanguage, text, toggle } from '../../lib/ui.js';
import { assessmentEndpoint } from './bilan-config.js?v=2';
import { rounds } from './data.js?v=2';
import { drawInset, drawMap } from './map.js?v=2';

const copy = {
  fr: {
    title: 'Bilan de géographie', game: 'Explore la France', ready: 'Prêt pour le bilan ?',
    instructions: total => total + ' questions sur les régions, les villes, les DROM et les mers. Une réponse par question, sans indice.',
    noLink: 'Ouvre le lien de bilan donné par ton enseignant.', name: 'Prénom et nom',
    private: 'Ton prénom, ton nom et tes résultats seront transmis à ton enseignant quand tu cliqueras sur Envoyer.',
    start: 'Commencer', next: 'Valider la réponse', numbers: 'Répondre par numéro', place: 'Repère ',
    progress: 'Progression', choose: 'Sélectionne un repère, puis valide ta réponse.',
    questionCount: (index, total) => 'Question ' + index + ' sur ' + total,
    end: 'Bilan terminé', send: 'Envoyer mon bilan',
    receiptTab: 'La confirmation s’ouvre dans un nouvel onglet.',
    invalidName: 'Vérifie ton prénom et ton nom.',
  },
  en: {
    title: 'Geography assessment', game: 'Explore France', ready: 'Ready for the assessment?',
    instructions: total => total + ' questions on regions, cities, overseas territories and seas. One answer per question, without hints.',
    noLink: 'Open the assessment link your teacher gave you.', name: 'First name and surname',
    private: 'Your name and results will be sent to your teacher when you click Submit.',
    start: 'Start', next: 'Confirm answer', numbers: 'Answer by number', place: 'Marker ',
    progress: 'Progress', choose: 'Select a marker, then confirm your answer.',
    questionCount: (index, total) => 'Question ' + index + ' of ' + total,
    end: 'Assessment complete', send: 'Submit my assessment',
    receiptTab: 'The confirmation opens in a new tab.',
    invalidName: 'Check your first name and surname.',
  },
};

const roundIds = Object.keys(rounds);
const accessCode = new URLSearchParams(location.hash.slice(1)).get('bilan') ?? '';
const ready = Boolean(assessmentEndpoint) && /^[A-Za-z0-9_-]{16,80}$/.test(accessCode);
const total = Object.values(rounds).reduce((sum, round) => sum + round.places.length, 0);
const startForm = byId('assessment-start');
const startPanel = startForm.closest('section');
const nameInput = byId('student-name');
const board = byId('assessment-board');
const confirm = byId('confirm-answer');
const results = byId('assessment-results');
const question = byId('question');
const submit = byId('assessment-submit');
let language = getLanguage();
let attempt;
let targets;

function shuffle(places) {
  const shuffled = [...places];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function current() {
  return attempt.questions[attempt.index];
}

function updateLanguage() {
  const strings = copy[language];
  showLanguage(language);
  document.title = strings.title + ' | Fulham Bilingual';
  for (const [id, key] of Object.entries({
    'assessment-title': 'title', 'back-to-game': 'game', 'start-title': 'ready',
    'name-label': 'name', 'assessment-privacy': 'private', 'start-button': 'start',
    'confirm-answer': 'next', 'number-label': 'numbers', 'assessment-instruction': 'choose',
    'assessment-result-title': 'end', 'submit-button': 'send', 'receipt-tab': 'receiptTab',
  })) text(byId(id), strings[key]);
  text(byId('start-info'), ready ? strings.instructions(total) : strings.noLink);
  byId('assessment-progress').setAttribute('aria-label', strings.progress);
  if (attempt && attempt.index < total) showQuestion(true);
}

function choose(place, keyboard) {
  attempt.selected = place.id;
  for (const [id, nodes] of targets) {
    for (const node of nodes) {
      const active = id === place.id;
      node.classList.toggle('is-selected', active);
      if (node.matches('button, [role="button"]')) toggle(node, active);
    }
  }
  confirm.disabled = false;
  if (keyboard) confirm.focus();
}

function drawChoices(topic) {
  targets = drawMap(byId('map'), topic, language, false, choose);
  const insets = byId('insets');
  const numbers = byId('answer-numbers');
  insets.hidden = topic !== 'drom';
  insets.replaceChildren();
  numbers.replaceChildren();
  rounds[topic].places.forEach((place, index) => {
    const number = index + 1;
    const label = copy[language].place + number;
    const marker = element('button', 'answer-number', number);
    marker.type = 'button';
    marker.setAttribute('aria-label', label);
    marker.addEventListener('click', event => choose(place, event.detail === 0));
    numbers.append(marker);
    targets.get(place.id).push(marker);
    if (topic === 'drom') {
      const inset = element('button', 'map-inset');
      inset.type = 'button';
      inset.setAttribute('aria-label', label);
      inset.append(drawInset(place), element('span', 'inset-number', number));
      inset.addEventListener('click', event => choose(place, event.detail === 0));
      insets.append(inset);
      targets.get(place.id).push(inset);
    }
  });
  text(byId('map-caption'), rounds[topic][language]);
}

function showQuestion(redraw) {
  const { topic, place } = current();
  if (redraw) drawChoices(topic);
  for (const nodes of targets.values()) {
    for (const node of nodes) {
      node.classList.remove('is-selected');
      if (node.matches('button, [role="button"]')) toggle(node, false);
    }
  }
  if (attempt.selected) {
    choose(rounds[topic].places.find(item => item.id === attempt.selected), false);
  } else {
    confirm.disabled = true;
  }
  text(byId('question-count'), copy[language].questionCount(attempt.index + 1, total) + ' · ' + rounds[topic][language]);
  text(question, place[language]);
  const progress = byId('assessment-progress');
  progress.max = total;
  progress.value = attempt.index;
}

startForm.hidden = !ready;
submit.action = assessmentEndpoint;
startForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!ready || attempt) return;
  attempt = {
    id: crypto.randomUUID(), index: 0, selected: null,
    questions: roundIds.flatMap(topic => shuffle(rounds[topic].places).map(place => ({ topic, place }))),
    answers: Object.fromEntries(roundIds.map(topic => [topic, {}])),
  };
  startPanel.hidden = true;
  board.hidden = false;
  showQuestion(true);
  question.focus();
});

nameInput.addEventListener('input', () => nameInput.setCustomValidity(''));

confirm.addEventListener('click', () => {
  if (!attempt?.selected) return;
  const { topic, place } = current();
  attempt.answers[topic][place.id] = attempt.selected;
  attempt.selected = null;
  attempt.index++;
  if (attempt.index === total) {
    board.hidden = true;
    results.hidden = false;
    byId('assessment-result-title').focus();
  } else {
    showQuestion(topic !== current().topic);
    question.focus();
  }
});

submit.addEventListener('submit', event => {
  if (!ready || attempt?.index !== total) {
    event.preventDefault();
    return;
  }
  const name = nameInput.value.trim().normalize('NFC');
  if (!/^\p{L}[\p{L}\p{M} .’'-]{0,79}$/u.test(name)) {
    event.preventDefault();
    nameInput.setCustomValidity(copy[language].invalidName);
    nameInput.reportValidity();
    return;
  }
  byId('assessment-payload').value = JSON.stringify({
    version: 1, id: attempt.id, code: accessCode,
    name, answers: attempt.answers, language,
  });
});

for (const button of document.querySelectorAll('[data-language]')) {
  button.addEventListener('click', () => {
    language = button.dataset.language;
    setLanguage(language);
    nameInput.setCustomValidity('');
    updateLanguage();
  });
}
updateLanguage();
