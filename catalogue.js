import { gameLevels, games as europeGames, gameUrl, roundSize } from './games/europe/config.js';
import { rounds } from './games/france/data.js?v=2';

export const years = [
  { id: 'Reception', fr: 'Reception', en: 'Reception' },
  ...Array.from({ length: 6 }, (_, index) => {
    const year = 'Year ' + (index + 1);
    // Bilingual programme year groups use the UK school names in both languages.
    return { id: year, fr: year, en: year };
  }),
];

export const subjects = [
  { id: 'fr', icon: 'Aa', fr: 'Français', en: 'French' },
  { id: 'math', icon: '∑', fr: 'Maths', en: 'Maths' },
  { id: 'history', icon: '⌛', fr: 'Histoire', en: 'History' },
  { id: 'geo', icon: '◎', fr: 'Géographie', en: 'Geography' },
  { id: 'science', icon: '⚗', fr: 'Sciences', en: 'Science' },
  { id: 'en', icon: 'Ab', fr: 'Anglais', en: 'English' },
  { id: 'world', icon: '✦', fr: 'Découverte du monde', en: 'Exploring the world' },
];

export const games = [
  {
    id: 'france',
    years: ['Year 6'],
    subject: 'geo',
    url: 'france.html',
    randomUrl: 'france.html?random=1',
    image: 'assets/france-cover.svg',
    title: { fr: 'Explore la France', en: 'Explore France' },
    description: {
      fr: 'Localise les régions, les grandes villes, les DROM et les mers qui bordent la France.',
      en: 'Locate regions, major cities, overseas departments and the seas around France.',
    },
    records: Object.entries(rounds).map(([id, round]) => ({
      id: round.recordId ?? id,
      total: round.places.length,
      previousRecord: round.previousRecord,
    })),
  },
  ...Object.entries(europeGames).map(([mode, game]) => ({
    ...game,
    subject: 'geo',
    url: gameUrl(mode),
    randomUrl: gameUrl(mode, true),
    image: 'assets/europe-' + mode + '.webp',
    records: gameLevels(mode).map(id => ({ id, total: roundSize })),
  })),
];
