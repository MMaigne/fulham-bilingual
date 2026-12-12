import { createCompetition } from '../../lib/competition.js';
import { byId, element, showLanguage, text, toggle } from '../../lib/ui.js';
import { getLanguage, getRecord, isFavourite, saveRecord, setLanguage, toggleFavourite } from '../../lib/preferences.js';
import { bilingual as b } from './content.js';
import { collection, gameUrl } from './catalogue.js';
import { history } from './history.js';
import { geography } from './geography.js';
import { science } from './science.js';
import { maps as discoveryMaps, mapView } from './maps.js';
import { media as discoveryMedia } from './media.js';
import { labView } from './labs.js';
import { earnedPoint, newRound, submitChoice, submitMap, submitOrder, submitPlan, toggleOrderItem } from './session.js';

const strings = {
  heading: b('Histoire, géographie et sciences', 'History, geography and science'),
  summary: b('Choisis un jeu de Reception à Year 5.', 'Choose a game from Reception to Year 5.'),
  site: b('Tous les jeux', 'All games'), favourite: b('Favori', 'Favourite'),
  learn: b('Découverte', 'Discover'), practice: b('Entraînement', 'Practise'), challenge: b('Défi', 'Challenge'), modes: b('Modes de jeu', 'Game modes'),
  listen: b('Écouter la consigne', 'Listen to the instructions'), audioUnavailable: b('Lecture audio indisponible sur cet appareil.', 'Spoken instructions are unavailable on this device.'),
  mission: b('Mission', 'Mission'), hint: b('Voir un indice', 'Show a hint'), hintTitle: b('Indice', 'Hint'), next: b('Mission suivante', 'Next mission'), results: b('Voir le bilan', 'See results'),
  correct: b('Bien joué', 'Well done'), retry: b('Essaie encore', 'Try again'), review: b('À retenir', 'Remember'), progress: b('Continue ton trajet.', 'Continue your route.'),
  retryBody: b('Observe à nouveau les indices, puis fais un autre essai.', 'Look at the clues again, then try another answer.'),
  orderEmpty: b('Touche les cartes dans l’ordre.', 'Tap the cards in order.'), verify: b('Vérifier l’ordre', 'Check the order'), erase: b('Effacer mon choix', 'Clear my selection'),
  sourceImage: b('Source de l’image', 'Image source'), enlarge: b('Agrandir', 'Enlarge'), close: b('Fermer', 'Close'), docs: b('Sources et documents', 'Sources and evidence'),
  trial: b('Essai', 'Sample'), replay: b('Rejouer', 'Play again'), done: b('Parcours terminé', 'Course complete'),
  scoreLabel: b('réussites au premier essai, sans indice', 'correct on the first attempt without a hint'),
  reviewList: b('À revoir', 'To revisit'), record: b('Meilleur défi sur cet appareil', 'Best challenge on this device'),
  routeHint: b('Repères à suivre', 'Landmarks to follow'), correctOrder: b('Ordre attendu', 'Correct order'),
  history: b('Histoire', 'History'), geo: b('Géographie', 'Geography'), science: b('Sciences', 'Science'),
};
const labels = { history: '⌛', geo: '◎', science: '⚗' };
const params = new URLSearchParams(location.search);
const themed = document.body.hasAttribute('data-themes') ? await import('../themes/index.js?v=1') : null;
const sectionTitles = {
  all: b('Mini-jeux CM2 / Year 6', 'Year 6 mini-games'),
  history: b('Histoire', 'History'),
  geo: b('Géographie', 'Geography'),
  'fr-uk': b('France vs UK', 'France vs UK'),
};
const section = Object.hasOwn(sectionTitles, params.get('section')) ? params.get('section') : 'all';
const programs = themed?.programs ?? { ...history, ...geography, ...science };
const maps = themed ? { ...discoveryMaps, ...themed.atlas } : discoveryMaps;
const media = themed ? { ...discoveryMedia, ...themed.photos } : discoveryMedia;
const game = (themed?.collection ?? collection).find(entry => entry.id === params.get('jeu'));
const modes = ['learn', 'practice', 'challenge'];
const content = byId('discovery-content');
let language = getLanguage();
let mode = modes.includes(params.get('mode')) ? params.get('mode') : themed ? 'practice' : 'learn';
let missionIndex = 0;
let missions = [];
let results = [];
let state;
let round;
let flash;
let startedAt;
const l = key => strings[key][language];
const tr = value => value[language];

const competition = game && !themed ? createCompetition(byId('competition'), {
  language: () => language, board: () => 'discovery/' + game.id,
  start: () => startMode('challenge', true), quit: () => startMode('learn', true),
}) : null;
competition?.setEntryVisible(true);

function action(mark, title, handler, className = 'button button-primary') {
  const button = element('button', className, title);
  button.type = 'button';
  if (mark) button.dataset.action = mark;
  button.addEventListener('click', handler);
  return button;
}

function external(label, url) {
  const link = element('a', '', label);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
  return link;
}

function announce(value) {
  text(byId('game-announcement'), value);
}

function speak(button) {
  if (button.getAttribute('aria-disabled') === 'true') return;
  try {
    const speech = new SpeechSynthesisUtterance(tr(round.prompt));
    speech.lang = language === 'fr' ? 'fr-FR' : 'en-GB';
    speech.rate = .88;
    speech.onerror = () => announce(l('audioUnavailable'));
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
  } catch {
    announce(l('audioUnavailable'));
  }
}

function setMeta() {
  showLanguage(language);
  document.title = `${game ? tr(game.title) : l('heading')} | Fulham Bilingual`;
  text(byId('game-title'), game ? tr(game.title) : l('heading'));
  text(byId('game-description'), game ? tr(game.description) : l('summary'));
  text(byId('back-to-site'), l('site'));
  if (themed) {
    const current = game?.section ?? section;
    const back = byId('back-to-collection');
    back.href = 'themes.html' + (current === 'all' ? '' : '?section=' + current);
    text(back, tr(sectionTitles[current]));
    if (!game) {
      text(byId('game-title'), tr(sectionTitles[section]));
      text(byId('game-description'), language === 'fr'
        ? 'Choisis un mini-jeu pour t’entraîner en CM2 / Year 6.'
        : 'Choose a Year 6 mini-game to practise.');
      document.title = tr(sectionTitles[section]) + ' | Fulham Bilingual';
    }
  } else text(byId('back-to-collection'), l('heading'));
  if (!game) return;
  text(byId('game-meta'), `${game.year} · ${l(game.subject)}`);
  if (!themed) {
    const favourite = byId('discovery-favourite');
    const active = isFavourite(game.id);
    favourite.hidden = false;
    favourite.setAttribute('aria-label', l('favourite'));
    text(favourite, active ? '♥' : '♡');
    toggle(favourite, active);
  }
  byId('back-to-collection').hidden = false;
  byId('game-modes').hidden = false;
  byId('game-modes').setAttribute('aria-label', l('modes'));
  document.querySelector('.discovery').dataset.subject = game.subject;
  for (const button of byId('game-modes').querySelectorAll('button[data-mode]')) {
    text(button, l(button.dataset.mode));
    toggle(button, mode === button.dataset.mode);
  }
}

function renderThemedCollection() {
  const tabs = element('nav', 'theme-tabs');
  tabs.setAttribute('aria-label', language === 'fr' ? 'Sections des jeux' : 'Game sections');
  for (const [id, label] of Object.entries(sectionTitles)) {
    const link = element('a', '', id === 'all' ? (language === 'fr' ? 'Tous les thèmes' : 'All topics') : tr(label));
    link.href = id === 'all' ? 'themes.html' : 'themes.html?section=' + id;
    if (section === id) link.setAttribute('aria-current', 'page');
    tabs.append(link);
  }
  const groups = themed.themeGroups.filter(group => section === 'all' || group.section === section);
  const blocks = groups.map(group => {
    const block = element('section', 'theme-group');
    const list = element('ul', 'theme-list');
    for (const item of group.games) {
      const row = element('li');
      const link = element('a');
      link.href = themed.gameUrl(item.id);
      link.append(element('strong', '', tr(item.title)), element('span', '', tr(item.description)));
      row.append(link);
      list.append(row);
    }
    block.append(element('h2', '', tr(group.name)), list);
    return block;
  });
  content.replaceChildren(tabs, ...blocks);
}

function renderCollection() {
  if (themed) { renderThemedCollection(); return; }
  const list = element('div', 'discovery-list');
  for (const year of new Set(collection.map(entry => entry.year))) {
    const group = element('section', 'discovery-year');
    const items = element('ul');
    for (const entry of collection.filter(entry => entry.year === year)) {
      const item = element('li');
      const link = element('a');
      link.href = gameUrl(entry.id);
      const icon = element('span', 'subject-icon', labels[entry.subject]);
      icon.dataset.subject = entry.subject;
      icon.setAttribute('aria-hidden', 'true');
      link.append(icon, element('span', '', tr(entry.title)));
      item.append(link);
      items.append(item);
    }
    group.append(element('h2', '', year), items);
    list.append(group);
  }
  content.replaceChildren(list);
}

function startMode(nextMode, focus) {
  mode = nextMode;
  missions = programs[game.id].rounds;
  results = [];
  missionIndex = 0;
  startedAt = performance.now();
  setMeta();
  loadRound(focus);
}

function loadRound(focus = false) {
  round = missions[missionIndex];
  state = newRound(round);
  flash = null;
  announce('');
  render(focus ? '#mission-title' : undefined);
}

function nextRound() {
  results.push({ round, earned: earnedPoint(state) });
  missionIndex += 1;
  if (missionIndex < missions.length) {
    loadRound(true);
    return;
  }
  if (mode === 'challenge') {
    const earned = results.filter(result => result.earned).length;
    competition?.complete({ score: earned });
    saveRecord(game.id, 'challenge', missions.length, earned, (performance.now() - startedAt) / 1000);
  }
  render('#mission-title');
}

function response(outcome, focus) {
  if (!outcome) return;
  flash = outcome;
  announce(l(outcome));
  render(state.outcome ? '#feedback-title' : focus);
}

function choiceFeedback(button, id) {
  if (state.outcome !== null && id === round.correct) button.dataset.state = 'success';
  else if (state.mistakes.has(id)) button.dataset.state = 'error';
  button.disabled = state.outcome !== null || state.mistakes.has(id);
  if (round.model?.type === 'moon' && state.moon !== round.model.target) button.disabled = true;
}

function renderChoices() {
  const options = element('div', 'mission-options');
  for (const index of state.display) {
    const name = round.model?.type === 'wave' ? `${String.fromCharCode(65 + index)} · ${tr(round.answers[index])}` : tr(round.answers[index]);
    const button = action(`choice-${index}`, name,
      () => response(submitChoice(state, round, mode, index), '#feedback-title'), 'mission-option');
    choiceFeedback(button, index);
    if (round.reveal && !state.tiles?.size) button.disabled = true;
    addIcon(button, round.icons?.[index]);
    options.append(button);
  }
  return options;
}

function addIcon(target, icon) {
  if (!icon) return;
  const badge = element('span', 'symbol', icon);
  badge.setAttribute('aria-hidden', 'true');
  target.prepend(badge);
}

function renderOrder(mission) {
  const tray = element('div', 'order-tray');
  const options = element('div', 'mission-options');
  const check = () => response(submitOrder(state, round, mode), '#feedback-title');
  for (const [position, id] of state.order.entries()) {
    const item = action(`tray-${id}`, tr(round.items[id]), () => {
      toggleOrderItem(state, id);
      flash = null;
      render(`[data-action="order-${id}"]`);
    }, 'order-chip');
    const number = element('span', 'order-number', position + 1);
    number.setAttribute('aria-hidden', 'true');
    item.prepend(number);
    addIcon(item, round.icons?.[id]);
    if (state.outcome) item.disabled = true;
    tray.append(item);
  }
  if (!state.order.length) tray.append(element('span', '', l('orderEmpty')));
  for (const id of state.display) {
    if (state.order.includes(id)) continue;
    const item = action(`order-${id}`, tr(round.items[id]), () => {
      toggleOrderItem(state, id);
      flash = null;
      render(`[data-action="tray-${id}"]`);
    }, 'mission-option');
    addIcon(item, round.icons?.[id]);
    options.append(item);
  }
  const controls = element('div', 'mission-feedback-buttons');
  if (!state.outcome) {
    const validate = action('verify', l('verify'), check);
    validate.disabled = state.order.length !== round.items.length;
    const clear = action(null, l('erase'), () => {
      state.order = [];
      flash = null;
      render('[data-action^="order-"]');
    }, 'plain-button');
    clear.disabled = !state.order.length;
    controls.append(validate, clear);
  }
  mission.append(tray, options);
  if (controls.childElementCount) mission.append(controls);
}

function makeMedia(key) {
  const item = media[key];
  if (!item) return null;
  const figure = element('figure', 'documents-media');
  const image = element('img');
  image.src = item.file;
  image.alt = tr(item.caption);
  const caption = element('figcaption', '', tr(item.caption));
  caption.append(document.createElement('br'), external(item.creator || l('sourceImage'), item.url));
  if (item.license && item.licenseUrl) caption.append(' · ', external(item.license, item.licenseUrl));
  else if (item.license) caption.append(` · ${item.license}`);
  const dialog = element('dialog', 'image-viewer');
  dialog.setAttribute('aria-label', tr(item.caption));
  const close = action(null, l('close'), () => dialog.close(), 'button lab-audio');
  close.autofocus = true;
  dialog.append(close, image.cloneNode());
  const enlarge = action('enlarge', l('enlarge'), () => dialog.showModal(), 'plain-button image-enlarge');
  caption.append(enlarge);
  figure.append(image, caption, dialog);
  return figure;
}

function renderMedia(mission) {
  const keys = Array.isArray(round.media) ? round.media : [round.media];
  if (round.reveal && !state.outcome && media[keys[0]]) {
    const board = element('div', 'theme-reveal');
    const picture = element('img');
    picture.src = media[keys[0]].file;
    picture.alt = language === 'fr' ? 'Image à reconnaître' : 'Picture to identify';
    const grid = element('div', 'theme-reveal-grid');
    state.tiles ??= new Set();
    for (let i = 1; i <= 4; i++) {
      const tile = action('tile-' + i, String(i), () => {
        state.tiles.add(i);
        render(state.tiles.size < 4
          ? '[data-action^="tile-"]:not([disabled])' : '[data-action^="choice-"]:enabled');
      }, '');
      tile.setAttribute('aria-label', (language === 'fr' ? 'Ouvrir la case ' : 'Reveal tile ') + i);
      tile.disabled = state.tiles.has(i);
      if (tile.disabled) tile.classList.add('revealed');
      grid.append(tile);
    }
    board.append(picture, grid);
    mission.append(board, element('p', 'theme-counter', language === 'fr'
      ? 'Cases ouvertes · ' + state.tiles.size + ' / 4'
      : 'Tiles opened · ' + state.tiles.size + ' / 4'));
    return;
  }
  const figures = keys.map(makeMedia).filter(Boolean);
  if (figures.length === 1) mission.append(figures[0]);
  if (figures.length > 1) {
    const pair = element('div', 'theme-media-pair');
    pair.append(...figures);
    mission.append(pair);
  }
}

function renderPlan(mission) {
  state.plan ??= new Set();
  const { model } = round;
  const selected = [...state.plan].map(i => model.options[i]);
  const cost = selected.reduce((total, item) => total + item.cost, 0);
  const labels = element('ul', 'theme-scenario-list');
  labels.append(element('li', '', (language === 'fr' ? 'Budget utilisé' : 'Budget used') + ' · ' + cost + ' / ' + model.budget));
  for (const [i, metric] of model.metrics.entries()) {
    const achieved = selected.reduce((total, item) => total + item.values[i], 0);
    labels.append(element('li', '', tr(metric.label) + ' · ' + achieved + ' / ' + metric.min));
  }
  if (model.count) labels.append(element('li', '', (language === 'fr' ? 'Choix' : 'Choices') + ' · ' + selected.length + ' / ' + model.count));
  const options = element('div', 'mission-options');
  for (const [i, item] of model.options.entries()) {
    const details = [item.cost + (language === 'fr' ? ' unités' : ' units'), ...item.values.map((value, j) => tr(model.metrics[j].label) + ' +' + value)];
    const pick = action('plan-' + i, tr(item.label) + ' · ' + details.join(' · '), () => {
      if (state.plan.has(i)) state.plan.delete(i);
      else state.plan.add(i);
      flash = null;
      render('[data-action="plan-' + i + '"]');
    }, 'mission-option');
    toggle(pick, state.plan.has(i));
    if (state.plan.has(i)) pick.dataset.state = 'success';
    pick.disabled = Boolean(state.outcome);
    options.append(pick);
  }
  const panel = element('div', 'theme-scenario');
  panel.append(labels, options);
  if (!state.outcome) {
    const check = action('verify-plan', language === 'fr' ? 'Vérifier mes choix' : 'Check my choices',
      () => response(submitPlan(state, model, mode), '#feedback-title'));
    check.disabled = !state.plan.size;
    panel.append(check);
  }
  mission.append(panel);
}

function makeDocuments(documents) {
  const block = element('div', 'mission-supports');
  for (const item of documents) {
    const document = element('article');
    document.append(element('h3', '', tr(item.title)), element('p', '', tr(item.text)));
    block.append(document);
  }
  return block;
}

function mapSolution() {
  return Array.isArray(round.correct) ? round.correct : [round.correct];
}

function renderMap(mission) {
  const solution = mapSolution();
  const finished = state.outcome !== null;
  const chart = maps[round.map];
  const photo = makeMedia(round.media);
  const panel = element('div', `observation-grid${photo ? ' with-media' : ''}`);
  panel.append(mapView(chart, {
    language, showNames: mode === 'learn' || state.hinted || round.names,
    marks: state.route, success: new Set(finished ? solution : []), failed: state.mistakes, trail: finished ? solution : state.route,
    onSelect: finished ? null : id => response(submitMap(state, round, mode, id), `.map-marker[data-selection="${id}"]`),
  }));
  if (photo) panel.append(photo);
  mission.append(panel);
}

function renderLab(mission) {
  const { model } = round;
  if (model.type === 'wave' && state.outcome === null) {
    const previews = element('div', 'wave-previews');
    for (const index of state.display) {
      previews.append(action(`trial-${index}`, `${l('trial')} ${String.fromCharCode(65 + index)}`, () => {
        state.audition = index;
        render('.wave-card:last-child .lab-audio');
      }, 'button lab-audio'));
    }
    mission.append(previews);
  }
  mission.append(labView(model, {
    language, selected: state.selected,
    audition: state.audition, reveal: state.outcome !== null,
    observed: state.mistakes.size > 0,
    position: state.moon, learning: mode === 'learn', preview: state.inspected,
    onPosition: index => {
      state.moon = index;
      state.inspected = false;
      flash = null;
      render(`[data-moon="${index}"]`);
    },
    onPreview: () => { state.inspected = true; render('[data-moon][aria-pressed="true"]'); },
  }));
  mission.append(renderChoices());
}

function hintText() {
  if (round.type === 'map') return `${l('routeHint')} · ${mapSolution().map(id => tr(maps[round.map].places.find(place => place.id === id).name)).join(' → ')}`;
  if (round.type === 'order') return `${l('correctOrder')} · ${round.items.map(tr).join(' → ')}`;
  return tr(round.feedback);
}

function renderFeedback(mission) {
  if (!flash) return;
  const feedback = element('div', 'feedback');
  feedback.dataset.state = flash;
  const title = element('h3', '', l(flash === 'hint' ? 'hintTitle' : flash));
  title.id = 'feedback-title';
  title.tabIndex = -1;
  feedback.append(title);
  if (flash === 'hint') feedback.append(element('p', '', hintText()));
  if (flash === 'retry') feedback.append(element('p', '', l('retryBody')));
  if (state.outcome !== null) {
    feedback.append(element('p', '', tr(round.feedback)));
    if (round.type === 'order' && state.outcome === 'review') feedback.append(element('p', '', hintText()));
  }
  mission.append(feedback);
}

function appendSources() {
  const sources = programs[game.id].sources || [];
  if (!sources.length) return;
  const block = element('details', 'discovery-references');
  block.append(element('summary', '', l('docs')));
  for (const entry of sources) block.append(external(typeof entry.label === 'string' ? entry.label : tr(entry.label), entry.url));
  content.append(block);
}

function heading(value) {
  const heading = element('h2', '', value);
  heading.id = 'mission-title';
  heading.tabIndex = -1;
  return heading;
}

function renderFinish() {
  const summary = element('section', 'mission round-result');
  const score = results.filter(result => result.earned).length;
  summary.append(heading(l('done')));
  if (mode !== 'learn') {
    summary.append(element('p', 'mission-progress', `${score} / ${missions.length} · ${l('scoreLabel')}`));
    if (mode === 'challenge') {
      const best = getRecord(game.id, 'challenge', missions.length);
      summary.append(element('p', '', `${l('record')} · ${best.score} / ${missions.length}`));
    }
    const review = results.filter(result => !result.earned);
    if (review.length) {
      const list = element('ol');
      for (const item of review) {
        const line = element('li', '', tr(item.round.prompt));
        line.append(element('span', '', tr(item.round.feedback)));
        list.append(line);
      }
      summary.append(element('h3', '', l('reviewList')), list);
    }
  }
  const links = element('div', 'mission-feedback-buttons');
  links.append(action('replay', l('replay'), () => startMode(mode, true)));
  if (mode === 'learn') links.append(action(null, l('practice'), () => startMode('practice', true), 'button lab-audio'));
  if (mode === 'practice') links.append(action(null, l('challenge'), () => startMode('challenge', true), 'button lab-audio'));
  summary.append(links);
  return summary;
}

function render(focus) {
  if (missionIndex >= missions.length) {
    content.replaceChildren(renderFinish());
    appendSources();
    if (focus) content.querySelector(focus)?.focus();
    return;
  }
  const mission = element('section', 'mission');
  if (['Reception', 'Year 1'].includes(game.year)) mission.classList.add('game-age-early');
  const intro = element('div', 'mission-intro');
  intro.append(element('p', 'mission-progress', `${l('mission')} ${missionIndex + 1} / ${missions.length}`));
  const audio = action('listen', `▶ ${l('listen')}`, () => speak(audio), 'button mission-audio');
  if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
    audio.setAttribute('aria-disabled', 'true');
    audio.title = l('audioUnavailable');
  }
  intro.append(audio);
  mission.append(intro, heading(tr(round.prompt)));
  if (round.type !== 'map') renderMedia(mission);
  if (round.documents) mission.append(makeDocuments(round.documents));
  if (round.type === 'map') renderMap(mission);
  else if (round.type === 'lab') renderLab(mission);
  else if (round.type === 'order') renderOrder(mission);
  else if (round.type === 'plan') renderPlan(mission);
  else mission.append(renderChoices());
  renderFeedback(mission);
  const actions = element('div', 'mission-actions');
  if (state.outcome !== null) {
    actions.append(action('next', l(missionIndex < missions.length - 1 ? 'next' : 'results'), nextRound));
  } else if (mode !== 'challenge' && !state.hinted) {
    actions.append(action('hint', l('hint'), () => {
      state.hinted = true;
      flash = 'hint';
      render('#feedback-title');
    }, 'button lab-audio'));
  }
  if (actions.childElementCount) mission.append(actions);
  content.replaceChildren(mission);
  appendSources();
  if (focus) content.querySelector(focus)?.focus();
}

for (const button of document.querySelectorAll('[data-language]')) {
  button.addEventListener('click', () => {
    language = button.dataset.language;
    setLanguage(language);
    competition?.refresh();
    setMeta();
    if (game) render();
    else renderCollection();
  });
}
if (game) {
  for (const option of modes) {
    const button = action(null, l(option), () => {
      if (mode !== option || competition?.active) {
        competition?.leave();
        startMode(option, true);
      }
    }, '');
    button.dataset.mode = option;
    byId('game-modes').append(button);
  }
  byId('discovery-favourite').addEventListener('click', () => {
    toggleFavourite(game.id);
    setMeta();
  });
  startMode(mode);
} else {
  setMeta();
  renderCollection();
}
