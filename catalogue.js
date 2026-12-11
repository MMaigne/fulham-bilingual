import { collection, gameUrl } from './games/discovery/catalogue.js';
import { rounds } from './games/france/data.js?v=2';
import { levels, periods, tracks, title as mentalTitle, recordId } from './games/mental/config.js';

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
    id: 'vocabulaire-cm2',
    years: ['Year 6'],
    subject: 'fr',
    url: 'vocabulaire-cm2.html',
    randomUrl: 'vocabulaire-cm2.html?random=1',
    title: { fr: 'Les mots de la rentrée', en: 'French vocabulary review' },
    description: {
      fr: 'Révise les mots des journaux de septembre à décembre et des exercices de classe.',
      en: 'Review French vocabulary from the September to December class newspapers and exercises.',
    },
  },
  {
    id: 'lecture-cm2',
    years: ['Year 6'],
    subject: 'fr',
    url: 'lecture-cm2.html',
    randomUrl: 'lecture-cm2.html?random=1',
    title: { fr: 'Fluence et compréhension', en: 'French reading fluency and comprehension' },
    description: {
      fr: 'Lis à voix haute pendant une minute et teste ta compréhension sur dix textes documentaires.',
      en: 'Read aloud for one minute and answer questions on ten French non-fiction texts.',
    },
  },
  {
    id: 'capitales-europe',
    years: ['Year 6'],
    subject: 'geo',
    url: 'capitales-europe.html',
    title: { fr: 'Capitales à découvrir', en: 'Hidden European capitals' },
    description: {
      fr: 'Dévoile une vraie photo case par case et reconnais la capitale en ouvrant le moins de cases possible.',
      en: 'Uncover a real photo tile by tile and recognise the capital in as few moves as possible.',
    },
  },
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
  ...collection.map(game => ({
    id: game.id,
    years: [game.year],
    subject: game.subject,
    url: gameUrl(game.id),
    randomUrl: `${gameUrl(game.id)}&mode=practice`,
    title: game.title,
    description: game.description,
    image: game.cover ? `assets/discovery/${game.cover}.webp` : undefined,
  })),
  ...levels.map(level => ({
    id: level.gameId,
    years: [level.year],
    subject: 'math',
    url: 'mental.html?level=' + level.slug,
    randomUrl: 'mental.html?level=' + level.slug + '&random=1',
    image: 'assets/mental-cover.png',
    title: mentalTitle,
    description: level.index <= 1 ? {
      fr: 'Observe, compte et complète les quantités dans six périodes de jeu.',
      en: 'Look, count and find missing amounts in six terms of play.',
    } : {
      fr: 'Entraîne-toi, relève des défis et fais le bilan de chaque période.',
      en: 'Practise your skills, take on challenges and review each term.',
    },
    records: tracks.flatMap(track => periods.map((_, index) => ({
      id: recordId(index + 1, track),
      total: level.length,
    }))),
  })),
];
