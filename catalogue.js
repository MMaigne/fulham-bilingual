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
    records: [
      { id: 'regions', total: 13 },
      { id: 'cities', total: 10 },
      { id: 'drom', total: 5 },
      { id: 'seas', total: 4 },
    ],
  },
];
