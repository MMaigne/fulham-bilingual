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
    id: 'course-aux-nombres', years: ['Year 6'], subject: 'math', url: 'mental-cm2.html',
    image: 'assets/mental-cover.png',
    title: { fr: 'Course aux nombres · CM2', en: 'Number Race · Year 6' },
    description: { fr: '30 questions en 7 minutes, avec le corrigé à la fin.', en: '30 questions in 7 minutes, with worked answers at the end.' },
  },
  {
    id: 'defis-mentaux-11-plus', years: ['Year 6'], subject: 'math', url: 'mental-cm2.html?mode=plus',
    title: { fr: 'Défis mentaux 11+', en: '11+ Mental Maths Challenges' },
    description: { fr: '12 défis de raisonnement, sans chrono, avec des méthodes de calcul.', en: '12 untimed reasoning challenges with mental shortcuts explained.' },
  },
  {
    id: 'themes-history', years: ['Year 6'], subject: 'history', url: 'themes.html?section=history',
    title: { fr: 'Histoire · Mini-jeux CM2', en: 'History · Year 6 mini-games' },
    description: { fr: 'Frises, archives et enquêtes de la Révolution à nos jours.', en: 'Timelines, archives and enquiries from the Revolution to the present.' },
    image: 'games/themes/photos/sacre.webp',
  },
  {
    id: 'themes-geo', years: ['Year 6'], subject: 'geo', url: 'themes.html?section=geo',
    title: { fr: 'Géographie · Mini-jeux CM2', en: 'Geography · Year 6 mini-games' },
    description: { fr: 'Explore des cartes, organise un trajet, partage l’eau ou aménage Fulham.', en: 'Explore maps, plan a journey, share water or redesign Fulham.' },
    image: 'games/themes/photos/bordeaux.webp',
  },
  {
    id: 'fr-uk', years: ['Year 6'], subject: 'geo', url: 'themes.html?section=fr-uk',
    title: { fr: 'France vs UK', en: 'France vs UK' },
    description: { fr: 'Compare les deux pays à travers leurs paysages, leur histoire et la vie quotidienne.', en: 'Compare landscapes, history and everyday life on both sides of the Channel.' },
    image: 'games/themes/photos/tower.webp',
  },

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
    id: 'drapeaux', years: ['Year 5', 'Year 6'], subject: 'geo', url: 'drapeaux.html',
    title: { fr: 'Drapeaux d’Europe et du monde', en: 'Flags of Europe and the world' },
    description: { fr: 'Observe le drapeau entier et retrouve le pays. Entraîne-toi par continent ou relève un défi de dix drapeaux.', en: 'Match whole flags to their countries. Practise by continent or try a ten-flag challenge.' },
  },
  {
    id: 'ponts-paris', years: ['Year 5', 'Year 6'], subject: 'geo', url: 'ponts-paris.html',
    title: { fr: 'Ponts de Paris', en: 'Bridges of Paris' },
    description: { fr: 'Associe chaque photo au bon pont de la Seine. Quatre cases à ouvrir au maximum.', en: 'Match each photo to the correct bridge over the Seine. Open up to four tiles.' },
    image: 'games/paris/photos/p-alexandre.webp',
  },
  {
    id: 'monuments-paris', years: ['Year 5', 'Year 6'], subject: 'geo', url: 'monuments-paris.html',
    title: { fr: 'Monuments de Paris', en: 'Landmarks of Paris' },
    description: { fr: 'Retrouve dix monuments parisiens en ouvrant le moins de cases possible.', en: 'Recognise ten Paris landmarks by uncovering the fewest tiles possible.' },
    image: 'games/paris/photos/m-eiffel.webp',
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
