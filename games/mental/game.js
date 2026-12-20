import { createCompetition } from '../../lib/competition.js';
import { getLanguage, getRecord, isFavourite, saveRecord, setLanguage, starsFor, toggleFavourite } from '../../lib/preferences.js';
import { byId, element, showLanguage, showStars, text, toggle } from '../../lib/ui.js';
import { levels, periods, recordId, title, tracks } from './config.js';
import { copy } from './copy.js?v=4';
import { format, optionLabel, parseNumber } from './questions.js?v=3';
import { buildSession, skillsFor } from './session.js?v=4';
import { createIntelligentMaths, skillHint, skillTitle } from './intelligent.js?v=3';

const params = new URLSearchParams(location.search);
const level = levels.find(item => item.slug === params.get('level')) ?? levels[0];
const initialPeriod = Number(params.get('period'));
const hasIntelligentMode = level.index === 6;
const intelligentPeriod = 2;
const modes = hasIntelligentMode ? ['practice', 'intelligent', 'challenge', 'review'] : ['practice', 'challenge', 'review'];
const modeIcons = { practice: '✎', challenge: '⚡', review: '✓', intelligent: '◎' };
const screen = byId('screen');
let language = getLanguage();
let track = tracks.includes(params.get('track')) ? params.get('track') : language;
let trackChosen = params.has('track');
let period = initialPeriod >= 1 && initialPeriod <= 6 && Number.isInteger(initialPeriod) ? initialPeriod : 1;
const requestedMode = params.get('mode');
let mode = modes.includes(requestedMode) ? requestedMode : 'practice';
if (mode === 'intelligent') period = intelligentPeriod;
let skill = '';
let timed = level.index >= 2;
let session = null;
let interval;

const strings = () => copy[language];
const t = key => strings()[key];
document.body.dataset.stage = level.index <= 1 ? 'early' : level.index <= 4 ? 'middle' : 'upper';

const competition = createCompetition(byId('competition'), {
  language: () => language, board: () => ['mental', level.index, period, track].join('/'),
  start: () => { mode = 'challenge'; startSession(); },
  quit: returnToMenu,
});

function button(label, className, action) {
  const node = element('button', className, label);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}

function section(titleText, id) {
  const node = element('section', 'mission-panel');
  const heading = element('h2', 'section-title', titleText);
  heading.id = id;
  node.setAttribute('aria-labelledby', id);
  node.append(heading);
  return node;
}

function labelGroup(name) {
  const node = element('div');
  node.setAttribute('role', 'group');
  node.setAttribute('aria-label', name);
  return node;
}

function updateHeader() {
  showLanguage(language);
  document.title = title[language] + ' · ' + level.year + ' | Fulham Bilingual';
  text(byId('title'), title[language]);
  text(byId('level'), level.year + ' / ' + level.french);
  text(byId('home-link'), t('home'));
  const favourite = byId('favourite');
  favourite.setAttribute('aria-label', t('favourite'));
  toggle(favourite, isFavourite(level.gameId));
  text(favourite, isFavourite(level.gameId) ? '♥' : '♡');
}

function showMenu(focus) {
  competition.setEntryVisible(true);
  const panel = section(t('choosePeriod'), 'period-title');
  const trackGroup = labelGroup(t('track'));
  trackGroup.className = 'track';
  trackGroup.append(element('span', 'track-label', t('track')));
  for (const item of tracks) {
    const pick = button(strings().tracks[item], 'track-button', () => {
      track = item;
      trackChosen = true;
      skill = '';
      showMenu('track-' + item);
    });
    pick.id = 'track-' + item;
    toggle(pick, item === track);
    trackGroup.append(pick);
  }
  panel.append(trackGroup);

  const periodGroup = labelGroup(t('period'));
  periodGroup.className = 'period-grid';
  periods.forEach((item, index) => {
    const number = index + 1;
    const current = button('', 'period-button', () => {
      period = number;
      skill = '';
      if (mode === 'intelligent' && period !== intelligentPeriod) mode = 'practice';
      showMenu('period-' + number);
    });
    current.id = 'period-' + number;
    toggle(current, number === period);
    const step = element('span', 'period-number', number);
    step.setAttribute('aria-hidden', 'true');
    current.append(step, element('span', 'period-name', item[language]));
    const best = getRecord(level.gameId, recordId(number, track), level.length);
    if (best.score) {
      const stars = element('span', 'period-stars');
      stars.setAttribute('role', 'img');
      showStars(stars, starsFor(best.score, level.length), language);
      current.append(stars);
    }
    periodGroup.append(current);
  });
  panel.append(periodGroup);

  const play = section(t('mode'), 'mode-title');
  const choices = labelGroup(t('mode'));
  choices.className = 'mode-grid';
  for (const item of modes) {
    const pick = button('', 'mode-button', () => {
      mode = item;
      if (mode === 'intelligent') period = intelligentPeriod;
      showMenu('mode-' + item);
    });
    pick.id = 'mode-' + item;
    toggle(pick, item === mode);
    const icon = element('span', 'mode-icon', modeIcons[item]);
    icon.setAttribute('aria-hidden', 'true');
    const label = element('span', 'mode-content');
    const caption = item === 'challenge' && hasIntelligentMode ? t('yearSixChallengeCopy') : t(item + 'Copy');
    label.append(element('strong', '', t(item)), element('span', 'mode-caption', caption));
    pick.append(icon, label);
    choices.append(pick);
  }
  play.append(choices);

  const actions = element('div', 'start-row');
  if (mode === 'practice') {
    const label = element('label', 'skill-field', t('skill'));
    const select = element('select');
    select.id = 'skill';
    const choices = [['', { [language]: t('allSkills') }], ...skillsFor(level.index, period, track)];
    for (const [value, title] of choices) {
      const option = element('option', '', title[language]);
      option.value = value;
      select.append(option);
    }
    select.value = skill;
    select.addEventListener('change', () => { skill = select.value; });
    label.append(select);
    actions.append(label);
  }
  if (mode === 'challenge' && level.index >= 2) {
    const label = element('label', 'timer-field');
    const checkbox = element('input');
    checkbox.type = 'checkbox';
    checkbox.checked = timed;
    checkbox.addEventListener('change', () => { timed = checkbox.checked; });
    label.append(checkbox, document.createTextNode(t('time')));
    actions.append(label);
  }
  const start = button(t('start'), 'button button-primary play-button', startSession);
  start.id = 'start';
  actions.append(start);
  play.append(actions);
  if (hasIntelligentMode) {
    const specials = section(language === 'fr' ? 'Courses et défis CM2' : 'Year 6 races and challenges', 'special-title');
    const links = element('div', 'card-actions');
    const race = element('a', 'button button-primary', language === 'fr' ? 'Course aux nombres · 7 min' : 'Number Race · 7 min');
    race.href = 'mental-cm2.html';
    const plus = element('a', 'button', language === 'fr' ? 'Défis mentaux 11+' : '11+ Mental Maths Challenges');
    plus.href = 'mental-cm2.html?mode=plus';
    links.append(race, plus);
    specials.append(links);
    screen.replaceChildren(specials, panel, play);
  } else {
    screen.replaceChildren(panel, play);
  }
  if (focus) byId(focus)?.focus();
}

function stopClock() {
  clearInterval(interval);
  interval = undefined;
}

function startSession() {
  competition.setEntryVisible(competition.active);
  stopClock();
  if (mode === 'intelligent') {
    startAdaptiveRound(createIntelligentMaths(track));
    return;
  }
  session = {
    questions: buildSession(level.index, period, track, mode, skill, level.length),
    responses: [],
    length: level.length,
    index: 0,
    selected: undefined,
    draft: '',
    started: performance.now(),
    timed: !competition.active && timed && mode === 'challenge' && level.index >= 2,
    done: false,
  };
  showQuestion(true);
}

function startAdaptiveRound(adaptive) {
  session = {
    adaptive,
    questions: adaptive.current ? [adaptive.current.question] : [],
    responses: [], length: adaptive.total, index: 0, draft: '', done: false, hintUsed: false,
  };
  if (adaptive.current) showQuestion(true);
  else finishAdaptiveRound();
}

function returnToMenu() {
  competition.leave();
  stopClock();
  session = null;
  showMenu('start');
}

function seconds() {
  return Math.floor((performance.now() - session.started) / 1000);
}

function clock(value) {
  return Math.floor(value / 60) + ':' + String(value % 60).padStart(2, '0');
}

function renderVisual(visual) {
  const box = element('div', 'math-visual');
  const { groups, style, total } = visual;
  box.dataset.layout = style;
  box.setAttribute('role', 'img');
  const description = visual.style === 'crossed'
    ? strings().dots(total) + ' − ' + strings().dots(groups[1])
    : groups.map(strings().dots).join(' + ');
  box.setAttribute('aria-label', t('colourGroups') + ' · ' + (total ? strings().slots(total) + ' · ' : '') + description);
  if (style === 'frame') {
    box.style.setProperty('--columns', total > 5 ? 5 : total);
    for (let i = 0; i < total; i++) box.append(element('span', i < groups[0] ? 'dot cell filled' : 'dot cell'));
    return box;
  }
  groups.forEach((amount, index) => {
    const group = element('div', 'dot-group');
    group.dataset.amount = amount;
    group.classList.toggle('second', index === 1);
    for (let i = 0; i < amount; i++) group.append(element('span', 'dot filled'));
    box.append(group);
  });
  return box;
}

function renderNumberLine({ first, last, intervals, marker }) {
  const start = format(first, language);
  const end = format(last, language);
  const line = element('div', 'number-line');
  line.setAttribute('role', 'img');
  line.setAttribute('aria-label', strings().numberLine(start, end, intervals, marker));
  const axis = element('div', 'number-line-axis');
  axis.setAttribute('aria-hidden', 'true');
  for (let i = 0; i <= intervals; i++) {
    const tick = element('span', 'number-line-tick');
    if (i === marker) tick.append(element('strong', 'number-line-point', 'A'));
    if (i === 0 || i === intervals) tick.append(element('span', 'number-line-label', i === 0 ? start : end));
    axis.append(tick);
  }
  line.append(axis);
  return line;
}

function listenTo(question) {
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(question.prompt[language] + ' ' + (question.display?.[language] || ''));
  utterance.lang = language === 'fr' ? 'fr-FR' : 'en-GB';
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}

function updateChoiceButtons(container, buttons, question, giveFeedback) {
  const feedback = session.responses[session.index];
  for (const option of buttons) {
    toggle(option.node, session.selected === option.value);
    if (feedback) {
      option.node.disabled = true;
      option.node.classList.toggle('correct-choice', option.value === question.answer && giveFeedback);
      option.node.classList.toggle('wrong-choice', option.value === feedback.value && !feedback.correct && giveFeedback);
    }
  }
  container.classList.toggle('answered', Boolean(feedback));
}

function showQuestion(focusPrompt = false) {
  stopClock();
  const question = session.questions[session.index];
  const response = session.responses[session.index];
  const phase = session.adaptive?.phase;
  const giveFeedback = phase ? phase === 'support' : mode !== 'review';
  const panel = element('section', 'question-panel mission-panel');
  const header = element('div', 'question-top');
  const details = element('div', 'progress-info');
  const progress = strings().progress(session.index + 1, session.length);
  const context = element('p', 'question-context', periods[period - 1][language] + ' · ' +
    (phase ? t('adaptive')[phase] : t(mode)));
  const progressBar = element('progress');
  progressBar.max = session.length;
  progressBar.value = session.index + (response ? 1 : 0);
  progressBar.setAttribute('aria-label', progress);
  details.append(context, element('span', 'question-count', progress), progressBar);
  header.append(details);
  if (session.timed) {
    const timer = element('span', 'timer', clock(session.finished ?? seconds()));
    timer.setAttribute('aria-label', t('totalTime'));
    header.append(timer);
    if (session.finished === undefined) interval = setInterval(() => text(timer, clock(seconds())), 250);
  }
  header.append(button(t('change'), 'plain-button leave', returnToMenu));
  panel.append(header);

  const puzzle = element('div', 'puzzle');
  const heading = element('h2', 'prompt', question.prompt[language]);
  heading.tabIndex = -1;
  puzzle.append(heading);
  if (question.visual) puzzle.append(renderVisual(question.visual));
  if (question.numberLine) puzzle.append(renderNumberLine(question.numberLine));
  if (question.display) puzzle.append(element('p', 'math-display', question.display[language]));
  if (level.index <= 1 && window.speechSynthesis) {
    const speak = button('🔊', 'listen', () => listenTo(question));
    speak.setAttribute('aria-label', t('listen'));
    puzzle.append(speak);
  }
  panel.append(puzzle);

  const form = element('form', 'answer-form');
  const buttons = [];
  let optionBox;
  let input;
  if (question.choices) {
    optionBox = labelGroup(t('answer'));
    optionBox.className = 'answers';
    for (const option of question.choices) {
      const name = optionLabel(question, option.value, language);
      const choice = button(name, 'answer-choice', () => {
        session.selected = option.value;
        if (level.index <= 1) {
          submitAnswer(option.value);
        } else {
          updateChoiceButtons(optionBox, buttons, question, giveFeedback);
          submit.disabled = false;
        }
      });
      if (name.length > 14) choice.classList.add('word-choice');
      buttons.push({ node: choice, value: option.value });
      optionBox.append(choice);
    }
    updateChoiceButtons(optionBox, buttons, question, giveFeedback);
    form.append(optionBox);
  } else {
    const label = element('label', 'input-label', t('answer'));
    input = element('input', 'numeric-answer');
    input.type = 'text';
    input.inputMode = 'decimal';
    input.autocomplete = 'off';
    input.value = session.draft;
    input.disabled = Boolean(response);
    input.addEventListener('input', () => { session.draft = input.value; });
    label.append(input);
    form.append(label);
  }

  const feedback = element('div', 'feedback');
  feedback.setAttribute('role', 'status');
  const controls = element('div', 'answer-controls');
  const submit = element('button', 'button button-primary', t('check'));
  submit.type = 'submit';
  submit.disabled = Boolean(question.choices) && session.selected === undefined;
  if (response) {
    const label = response.correct ? t('correct')
      : response.value === null ? t('missed')
        : t('incorrect') + ' ' + optionLabel(question, question.answer, language) + '.';
    text(feedback, giveFeedback ? label : t('answered'));
    if (giveFeedback) {
      feedback.classList.add(response.correct ? 'good' : 'revise');
      if (mode === 'practice' || phase === 'support') {
        if (response.misconception) feedback.append(element('p', 'tip', skillHint(response.skillId, language, response.misconception)));
        feedback.append(element('p', 'tip', question.explanation[language]));
      }
    }
    const more = button(session.index + 1 === session.length ? t('finish') : t('next'),
      'button button-primary', advance);
    more.id = 'next';
    controls.append(more);
  } else {
    if (!question.choices || level.index > 1) controls.append(submit);
    controls.append(button(t('skip'), 'plain-button skip', () => submitAnswer(null)));
    if (phase === 'support') {
      const hint = element('p', 'adaptive-hint');
      hint.setAttribute('role', 'status');
      const showHint = button(t('adaptive').hint, 'plain-button', () => {
        session.hintUsed = true;
        text(hint, skillHint(session.adaptive.current.skillId, language));
        input?.focus();
      });
      if (session.hintUsed) text(hint, skillHint(session.adaptive.current.skillId, language));
      form.append(hint);
      controls.append(showHint);
    }
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (response) return;
    const value = input ? parseNumber(input.value, language) : session.selected;
    if (value === null || value === undefined) {
      text(feedback, t('retry'));
      input?.focus();
      return;
    }
    submitAnswer(value);
  });
  form.append(feedback, controls);
  panel.append(form);
  screen.replaceChildren(panel);
  if (response) byId('next').focus();
  else if (focusPrompt) heading.focus();
}

function submitAnswer(value) {
  if (session.responses[session.index]) return;
  const current = session.questions[session.index];
  const response = session.adaptive ? session.adaptive.answer(value, session.hintUsed)
    : { value, correct: value === current.answer };
  session.responses.push(response);
  if (!session.adaptive && session.index + 1 === session.length) session.finished = seconds();
  showQuestion();
}

function advance() {
  if (session.adaptive) {
    session.adaptive.next();
    if (!session.adaptive.current) {
      finishAdaptiveRound();
      return;
    }
    session.questions.push(session.adaptive.current.question);
    session.length = session.adaptive.total;
  } else if (session.index + 1 === session.length) {
    stopClock();
    session.done = true;
    session.score = session.responses.filter(response => response.correct).length;
    competition.complete({ score: session.score });
    if (mode === 'challenge') {
      const id = recordId(period, track);
      const best = getRecord(level.gameId, id, level.length);
      if (session.score > best.score ||
          (session.score > 0 && session.score === best.score && session.timed &&
            (best.seconds === null || session.finished < best.seconds))) {
        session.record = saveRecord(level.gameId, id, level.length, session.score, session.timed ? session.finished : null);
      }
    }
    showResults();
    return;
  }
  session.index++;
  session.selected = undefined;
  session.draft = '';
  session.hintUsed = false;
  showQuestion(true);
}

function finishAdaptiveRound() {
  session.done = true;
  showAdaptiveResults();
}

function showAdaptiveResults() {
  const adaptive = session.adaptive;
  const words = t('adaptive');
  const phase = adaptive.phase;
  const next = adaptive.nextPhase();
  const panel = section(words[phase + 'Result'], 'result-title');
  panel.classList.add('result-panel');
  panel.append(element('p', '', words[phase + 'Intro']));
  if (phase !== 'support') {
    const skills = element('ul', 'adaptive-skills');
    for (const { id, baseline, latest, verified, status, lastError } of adaptive.summary()) {
      const entry = element('li', 'adaptive-skill');
      const row = element('div', 'adaptive-skill-heading');
      const badge = element('span', 'adaptive-status', words[status]);
      badge.dataset.status = status;
      row.append(element('h3', '', skillTitle(id, language)), badge);
      const start = baseline.total ? strings().score(baseline.correct, baseline.total) : words.noEvidence;
      const last = latest.total ? strings().score(latest.correct, latest.total) : words.noEvidence;
      const scores = element('p', 'adaptive-scores');
      scores.append(element('span', '', words.baseline + ' · ' + start));
      if (verified) {
        scores.append(element('span', '', words.latest + ' · ' + last));
        if (baseline.total && latest.total && latest.correct * baseline.total > baseline.correct * latest.total) {
          scores.append(element('strong', 'adaptive-progress', words.progress));
        }
      }
      entry.append(row, scores);
      if (lastError && status !== 'consolidated') entry.append(element('p', 'adaptive-note', skillHint(id, language, lastError)));
      skills.append(entry);
    }
    panel.append(skills);
  }
  if (adaptive.exhausted) panel.append(element('p', 'adaptive-note', words.exhausted));
  else if (!next) panel.append(element('p', 'adaptive-progress', words.allConsolidated));
  if (session.responses.length) appendCorrections(panel);
  const actions = element('div', 'result-actions');
  if (next) {
    const continueButton = button(next === 'support' ? words.startSupport : words.startCheck, 'button button-primary', () => {
      if (adaptive.nextRound()) startAdaptiveRound(adaptive);
    });
    actions.append(continueButton);
  }
  actions.append(button(t('change'), 'plain-button', returnToMenu));
  panel.append(actions);
  showResultPanel(panel);
}

function showResults() {
  const panel = section(t('summary'), 'result-title');
  panel.classList.add('result-panel');
  panel.append(element('p', 'result-score', strings().score(session.score, level.length)));
  if (mode === 'challenge') {
    const stars = element('p', 'result-stars');
    stars.setAttribute('role', 'img');
    showStars(stars, starsFor(session.score, level.length), language);
    panel.append(stars);
    const best = getRecord(level.gameId, recordId(period, track), level.length);
    if (best.score) panel.append(element('p', 'personal-best', (session.record ? t('newRecord') : t('record')) +
      ' · ' + strings().score(best.score, level.length) + (best.seconds === null ? '' : ' · ' + clock(best.seconds))));
  }
  if (session.timed) panel.append(element('p', 'personal-best', t('totalTime') + ' · ' + clock(session.finished)));

  if (mode !== 'challenge') {
    const area = element('section', 'area-results');
    area.append(element('h3', '', t('byCategory')));
    const list = element('ul');
    strings().categories.forEach((name, index) => {
      const results = session.responses.filter((_, i) => session.questions[i].category === index + 1);
      if (results.length) {
        const correct = results.filter(result => result.correct).length;
        const row = element('li');
        row.append(element('span', '', name), element('strong', '', strings().score(correct, results.length)));
        list.append(row);
      }
    });
    area.append(list);
    panel.append(area);
  }

  appendCorrections(panel);
  const actions = element('div', 'result-actions');
  actions.append(button(t('replay'), 'button button-primary', startSession), button(t('change'), 'plain-button', returnToMenu));
  panel.append(actions);
  showResultPanel(panel);
}

function appendCorrections(panel) {
  const corrections = element('details', 'corrections');
  corrections.append(element('summary', '', t('corrections')));
  const list = element('ol');
  session.questions.forEach((question, index) => {
    const response = session.responses[index];
    const entry = element('li');
    entry.className = response.correct ? 'good' : 'revise';
    const questionText = question.display?.[language] ?? question.prompt[language];
    entry.append(element('strong', '', questionText));
    if (question.visual) entry.append(renderVisual(question.visual));
    if (question.numberLine) entry.append(renderNumberLine(question.numberLine));
    entry.append(element('p', '', (response.correct ? '✓ ' : '✗ ') + t('answer') + ' · ' +
      (response.value === null ? t('noAnswer') : optionLabel(question, response.value, language))));
    if (!response.correct) entry.append(element('p', '', t('correctAnswer') + ' · ' + optionLabel(question, question.answer, language)));
    entry.append(element('p', 'tip', question.explanation[language]));
    list.append(entry);
  });
  corrections.append(list);
  panel.append(corrections);
}

function showResultPanel(panel) {
  screen.replaceChildren(panel);
  const heading = byId('result-title');
  heading.tabIndex = -1;
  heading.focus();
}

for (const control of document.querySelectorAll('[data-language]')) {
  control.addEventListener('click', () => {
    language = control.dataset.language;
    setLanguage(language);
    competition.refresh();
    if (!session && !trackChosen) {
      track = language;
      skill = '';
    }
    updateHeader();
    if (!session) showMenu();
    else if (session.done) {
      if (session.adaptive) showAdaptiveResults();
      else showResults();
    }
    else showQuestion();
    control.focus();
  });
}

byId('favourite').addEventListener('click', () => {
  toggleFavourite(level.gameId);
  updateHeader();
});

updateHeader();
if (params.get('random') === '1') startSession();
else showMenu();
