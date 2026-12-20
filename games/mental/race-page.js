import { getLanguage, setLanguage } from '../../lib/preferences.js';
import { byId, element, showLanguage, text } from '../../lib/ui.js';
import { format, pair } from './questions.js?v=3';
import { formattedAnswer, matchesAnswer, raceQuestions } from './races.js';

const mode = new URLSearchParams(location.search).get('mode') === 'plus' ? 'plus' : 'race';
const plus = mode === 'plus';
const secondsAllowed = 7 * 60;
const copy = {
  title: plus ? pair('Défis mentaux 11+', '11+ Mental Maths Challenges') : pair('Course aux nombres · CM2', 'Number Race · Year 6'),
  intro: plus
    ? pair('12 défis de raisonnement à faire de tête, sans chronomètre. Cherche un raccourci et compare ta méthode au corrigé.',
      '12 reasoning challenges to solve mentally, at your own pace. Look for a shortcut and compare your method with the worked answers.')
    : pair('30 questions en 7 minutes, sans calculatrice. Tu peux laisser une réponse vide et y revenir avant la fin.',
      '30 questions in 7 minutes, without a calculator. You can skip questions and return to them before time is up.'),
  start: pair('Commencer', 'Start'),
  replay: pair('Nouvelle série', 'New round'),
  home: pair('Tous les jeux', 'All games'),
  practice: pair('Entraînement CM2', 'Year 6 practice'),
  finish: pair('Terminer la série', 'Finish the round'),
  remaining: pair('Temps restant', 'Time left'),
  results: pair('Ton résultat', 'Your result'),
  expired: pair('Temps écoulé.', 'Time is up.'),
  corrections: pair('Corrigé', 'Worked answers'),
  answer: pair('Réponse', 'Answer'),
  yourAnswer: pair('Ta réponse', 'Your answer'),
  empty: pair('Sans réponse', 'No answer'),
  fraction: pair('Par exemple 1/2', 'For example 1/2'),
  time: pair('Par exemple 9:05', 'For example 9:05'),
  number: pair('Saisis le nombre seul.', 'Enter just the number.'),
};
const screen = byId('screen');
let language = getLanguage();
let state;
let interval;
const t = key => copy[key][language];

function button(label, type = 'button') {
  const node = element('button', 'button button-primary', t(label));
  node.type = type;
  return node;
}

function heading(label) {
  const node = element('h2', 'section-title', t(label));
  node.tabIndex = -1;
  return node;
}

function questionContent(question) {
  const prompt = element('span', 'race-prompt', question.prompt[language]);
  if (question.display) prompt.append(element('strong', 'race-equation', question.display[language]));
  if (question.fraction) {
    const { shaded, total } = question.fraction;
    const strip = element('span', 'race-fraction');
    strip.setAttribute('role', 'img');
    strip.setAttribute('aria-label', language === 'fr'
      ? `${shaded} cases grisées sur ${total} cases égales` : `${shaded} shaded squares out of ${total} equal squares`);
    for (let i = 0; i < total; i++) strip.append(element('span', i < shaded ? 'shaded' : ''));
    prompt.append(strip);
  }
  if (question.numberLine) {
    const { first, last, intervals, marker } = question.numberLine;
    const line = element('span', 'race-line');
    line.setAttribute('role', 'img');
    line.setAttribute('aria-label', language === 'fr'
      ? `De ${format(first, language)} à ${format(last, language)}, ${intervals} intervalles égaux. A est à ${marker} intervalles du départ.`
      : `From ${format(first, language)} to ${format(last, language)}, ${intervals} equal intervals. A is ${marker} intervals from the start.`);
    const labels = element('span', 'race-ticks');
    labels.append(...Array.from({ length: intervals + 1 }, (_, index) =>
      element('span', '', index === 0 ? format(first, language)
        : index === intervals ? format(last, language) : index === marker ? 'A' : '')));
    line.append(labels);
    prompt.append(line);
  }
  return prompt;
}

function start() {
  const questions = raceQuestions(mode);
  state = { questions, entries: Array(questions.length).fill(''), entryLanguages: [], deadline: plus ? null : Date.now() + secondsAllowed * 1000 };
  render(true);
}

function finish(expired) {
  if (state.results) return;
  state.expired = expired;
  state.results = state.questions.map((question, index) => matchesAnswer(question, state.entries[index], state.entryLanguages[index] ?? language));
  render(true);
}

function updateTimer(timer) {
  const seconds = Math.max(0, Math.ceil((state.deadline - Date.now()) / 1000));
  if (!seconds) {
    finish(true);
    return;
  }
  text(timer, t('remaining') + ' ' + Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0'));
}

function round() {
  const form = element('form', 'mission-panel race-round');
  const top = element('div', 'race-toolbar');
  const progress = element('output', 'race-progress');
  const updateProgress = () => {
    const answered = state.entries.filter(value => value.trim()).length;
    text(progress, language === 'fr' ? `${answered} / ${state.questions.length} réponses` : `${answered} / ${state.questions.length} answered`);
  };
  progress.setAttribute('aria-live', 'off');
  updateProgress();
  top.append(progress);
  if (state.deadline) {
    const timer = element('span', 'timer');
    timer.setAttribute('role', 'timer');
    text(timer, t('remaining') + ' 7:00');
    interval = setInterval(() => updateTimer(timer), 250);
    top.append(timer);
  }
  const questions = element('ol', 'race-questions');
  state.questions.forEach((question, index) => {
    const row = element('li');
    const label = element('label', 'race-field');
    const answer = element('span', 'race-answer');
    const input = element('input', 'numeric-answer');
    input.type = 'text';
    input.inputMode = question.fraction || question.time ? 'text' : 'decimal';
    input.autocomplete = 'off';
    input.value = state.entries[index];
    const hint = element('small', '', t(question.fraction ? 'fraction' : question.time ? 'time' : 'number'));
    input.setAttribute('aria-describedby', 'answer-hint-' + index);
    hint.id = 'answer-hint-' + index;
    input.addEventListener('input', () => {
      if (state.deadline && Date.now() >= state.deadline) return finish(true);
      state.entries[index] = input.value;
      state.entryLanguages[index] = language;
      updateProgress();
    });
    input.addEventListener('keydown', event => {
      if (event.key === 'Enter' && !event.isComposing) {
        event.preventDefault();
        (form.querySelectorAll('input')[index + 1] ?? form.querySelector('button')).focus();
      }
    });
    answer.append(input, hint);
    label.append(questionContent(question), answer);
    row.append(label);
    questions.append(row);
  });
  form.append(top, questions, button('finish', 'submit'));
  form.addEventListener('submit', event => {
    event.preventDefault();
    finish(Boolean(state.deadline && Date.now() >= state.deadline));
  });
  return form;
}

function results() {
  const panel = element('section', 'mission-panel');
  const title = heading('results');
  title.append(' · ' + state.results.filter(Boolean).length + ' / ' + state.questions.length);
  panel.append(title);
  if (state.expired) panel.append(element('p', '', t('expired')));
  const replay = button('replay');
  replay.addEventListener('click', start);
  panel.append(replay, element('h3', 'section-title', t('corrections')));
  const list = element('ol', 'race-questions');
  state.questions.forEach((question, index) => {
    const row = element('li');
    const verdict = state.results[index] ? 'Correct' : (language === 'fr' ? 'À revoir' : 'Review');
    row.append(questionContent(question),
      element('p', 'race-verdict', verdict + ' · ' + t('yourAnswer') + ' · ' + (state.entries[index].trim() || t('empty'))),
      element('strong', '', t('answer') + ' · ' + formattedAnswer(question, language)),
      element('p', '', question.explanation[language]));
    list.append(row);
  });
  panel.append(list);
  return panel;
}

function render(focus = false) {
  clearInterval(interval);
  if (state && !state.results && state.deadline && Date.now() >= state.deadline) {
    finish(true);
    return;
  }
  showLanguage(language);
  document.title = t('title') + ' | Fulham Bilingual';
  text(byId('title'), t('title'));
  text(byId('home-link'), t('home'));
  text(byId('practice-link'), t('practice'));
  const panel = element('section', 'mission-panel');
  if (state) {
    screen.replaceChildren(state.results ? results() : round());
  } else {
    const play = button('start');
    play.addEventListener('click', start);
    panel.append(element('p', '', t('intro')), play);
    screen.replaceChildren(panel);
  }
  if (focus) screen.querySelector('h2, input, button')?.focus();
}

document.querySelectorAll('[data-language]').forEach(control => {
  control.addEventListener('click', () => {
    language = control.dataset.language;
    setLanguage(language);
    render();
  });
});

render();
