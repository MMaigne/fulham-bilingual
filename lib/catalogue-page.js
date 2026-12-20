import { games, subjects, years } from '../catalogue.js?v=10';
import { getLanguage, getRecord, isFavourite, setLanguage, starsFor, toggleFavourite } from './preferences.js';
import { byId, element, showLanguage, starsLabel, text, toggle } from './ui.js';

const copy = {
  fr: {
    title: 'Fulham Bilingual | Jeux pédagogiques',
    'hero-title': 'À toi de jouer !',
    'hero-copy': 'Des jeux bilingues de Reception à Year 6.',
    'surprise-text': 'Jeu au hasard',
    'filter-title': 'Filtres',
    'year-heading': 'Niveau',
    'subject-heading': 'Matière',
    'reset-filters': 'Effacer',
    'catalogue-title': 'Les jeux',
    'themes-link': 'Mini-jeux CM2', 'fr-uk-link': 'France vs UK',
    'discovery-link': 'Histoire, géographie et sciences',
    'footer-text': 'Jeux en libre accès · Sans compte',
    all: 'Tous',
    fav: '♡ Favoris',
    empty: 'Aucun jeu pour ces filtres. Essaie un autre niveau ou une autre matière.',
    emptyFavourites: 'Tes jeux favoris s’afficheront ici quand tu auras choisi un cœur.',
    play: 'Jouer',
    favourites: 'Favori',
    gameCount: count => count + (count === 1 ? ' jeu' : ' jeux'),
  },
  en: {
    title: 'Fulham Bilingual | Learning games',
    'hero-title': 'Ready to play?',
    'hero-copy': 'Bilingual games from Reception to Year 6.',
    'surprise-text': 'Random game',
    'filter-title': 'Filters',
    'year-heading': 'Year group',
    'subject-heading': 'Subject',
    'reset-filters': 'Clear',
    'catalogue-title': 'Games',
    'themes-link': 'Year 6 mini-games', 'fr-uk-link': 'France vs UK',
    'discovery-link': 'History, geography and science',
    'footer-text': 'Free to play · No account needed',
    all: 'All',
    fav: '♡ Favourites',
    empty: 'No games match these filters. Try a different year group or subject.',
    emptyFavourites: 'Tap the heart on a game to add it to your favourites.',
    play: 'Play',
    favourites: 'Favourite',
    gameCount: count => count + (count === 1 ? ' game' : ' games'),
  },
};

const labels = [
  'hero-title', 'hero-copy', 'surprise-text', 'filter-title', 'year-heading', 'subject-heading',
  'reset-filters', 'catalogue-title', 'themes-link', 'fr-uk-link', 'discovery-link', 'footer-text', 'all', 'fav',
];
let language = getLanguage();
let year = '';
let subject = '';
let favouritesOnly = false;

function eligibleGames() {
  return games.filter(game => (!year || game.years.includes(year)) &&
    (!subject || game.subject === subject) && (!favouritesOnly || isFavourite(game.id)));
}

function createFilterButtons(container, options, current, onSelect) {
  for (const entry of options) {
    const button = element('button');
    button.type = 'button';
    if (entry.icon) {
      const icon = element('span', 'subject-icon', entry.icon);
      icon.setAttribute('aria-hidden', 'true');
      icon.dataset.subject = entry.id;
      button.append(icon);
    }
    const label = element('span');
    button.append(label);
    button.addEventListener('click', () => {
      onSelect(current() === entry.id ? '' : entry.id);
      render();
    });
    container.append(button);
    filterUpdates.push(() => {
      text(label, entry[language]);
      toggle(button, entry.id === current());
    });
  }
}

function favouriteButton(game) {
  const button = element('button', 'favourite-button');
  button.type = 'button';
  button.setAttribute('aria-label', copy[language].favourites + ' · ' + game.title[language]);
  function update(selected) {
    text(button, selected ? '♥' : '♡');
    toggle(button, selected);
  }
  update(isFavourite(game.id));
  button.addEventListener('click', () => {
    const selected = toggleFavourite(game.id);
    if (favouritesOnly && !selected) {
      render();
      byId('fav').focus();
    } else {
      update(selected);
    }
  });
  return button;
}

function roundStars(gameId, { id, total, previousRecord }) {
  const earned = starsFor(getRecord(gameId, id, total).score, total);
  if (!previousRecord) return earned;
  const previous = getRecord(gameId, previousRecord.id, previousRecord.total);
  return Math.max(earned, starsFor(previous.score, previousRecord.total));
}

function card(game) {
  const article = element('article', 'game-card');
  if (game.image) {
    const cover = element('img', 'game-cover');
    cover.src = game.image;
    cover.alt = '';
    cover.loading = 'lazy';
    article.append(cover);
  }
  const content = element('div', 'card-content');
  const gameSubject = subjects.find(entry => entry.id === game.subject);
  const details = game.years.map(id => years.find(entry => entry.id === id)[language]).join(', ');
  const info = element('p', 'card-subject', details + ' · ' + gameSubject[language]);
  const actions = element('div', 'card-actions');
  const play = element('a', 'button button-primary', copy[language].play);
  play.href = game.url;
  actions.append(play, favouriteButton(game));
  const stars = (game.records || []).reduce((sum, round) =>
    sum + roundStars(game.id, round), 0);
  if (stars) {
    const earned = element('span', 'card-stars', '★ ' + stars);
    earned.setAttribute('role', 'img');
    earned.setAttribute('aria-label', starsLabel(stars, language));
    actions.append(earned);
  }
  content.append(info, element('h3', '', game.title[language]), element('p', 'card-copy', game.description[language]), actions);
  article.append(content);
  return article;
}

function render() {
  const strings = copy[language];
  showLanguage(language);
  document.title = strings.title;
  labels.forEach(id => text(byId(id), strings[id]));
  filterUpdates.forEach(update => update());
  toggle(byId('all'), !favouritesOnly);
  toggle(byId('fav'), favouritesOnly);
  byId('reset-filters').hidden = !year && !subject;
  const available = eligibleGames();
  byId('surprise').disabled = !available.length;
  text(byId('catalogue-announcement'), strings.gameCount(available.length));
  const empty = favouritesOnly && !year && !subject ? strings.emptyFavourites : strings.empty;
  byId('games').replaceChildren(...(available.length ? available.map(card) : [element('p', 'empty', empty)]));
}

const filterUpdates = [];
createFilterButtons(byId('years'), years, () => year, selected => { year = selected; });
createFilterButtons(byId('subjects'), subjects, () => subject, selected => { subject = selected; });
for (const button of document.querySelectorAll('[data-language]')) {
  button.addEventListener('click', () => {
    language = button.dataset.language;
    setLanguage(language);
    render();
  });
}
byId('all').addEventListener('click', () => { favouritesOnly = false; render(); });
byId('fav').addEventListener('click', () => { favouritesOnly = true; render(); });
byId('reset-filters').addEventListener('click', () => {
  year = subject = '';
  render();
  byId('years').querySelector('button').focus();
});
byId('surprise').addEventListener('click', () => {
  const list = eligibleGames();
  if (!list.length) return;
  const game = list[Math.floor(Math.random() * list.length)];
  location.href = game.randomUrl || game.url;
});
render();
