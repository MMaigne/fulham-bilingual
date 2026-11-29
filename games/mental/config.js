export const title = { fr: 'Mission Calcul mental', en: 'Mental Maths Mission' };

export const periods = [
  { fr: 'Automne 1', en: 'Autumn 1' },
  { fr: 'Automne 2', en: 'Autumn 2' },
  { fr: 'Printemps 1', en: 'Spring 1' },
  { fr: 'Printemps 2', en: 'Spring 2' },
  { fr: 'Été 1', en: 'Summer 1' },
  { fr: 'Été 2', en: 'Summer 2' },
];

export const tracks = ['fr', 'en'];

export const levels = ['MS', 'GS', 'CP', 'CE1', 'CE2', 'CM1', 'CM2'].map((french, index) => {
  const slug = index ? 'year-' + index : 'reception';
  return {
    index,
    french,
    slug,
    year: index ? 'Year ' + index : 'Reception',
    gameId: 'mental-' + slug,
    length: index === 0 ? 6 : index === 1 ? 8 : 10,
  };
});

export const recordId = (period, track) => track + '-p' + period;
