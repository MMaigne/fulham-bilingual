export const roundSize = 10;
export const levels = ['discover', 'explore', 'challenge'];
export const games = {
  capitals: {
    id: 'europe-capitals',
    title: { fr: 'Capitales d’Europe', en: 'European Capitals' },
    years: ['Year 5', 'Year 6'],
    description: {
      fr: 'Associe les capitales à leur pays, puis retrouve-les sur la carte.',
      en: 'Match capitals to their countries, then find them on the map.',
    },
  },
  flags: {
    id: 'europe-flags',
    title: { fr: 'Drapeaux d’Europe', en: 'European Flags' },
    years: ['Year 5', 'Year 6'],
    description: {
      fr: 'Reconnais les drapeaux et apprends à distinguer ceux qui se ressemblent.',
      en: 'Recognise flags and learn to tell similar ones apart.',
    },
  },
  mixed: {
    id: 'europe-mixed',
    title: { fr: 'Défi Europe', en: 'Europe Challenge' },
    years: ['Year 6'],
    description: {
      fr: 'Reconnais le drapeau, puis place la capitale sur la carte.',
      en: 'Identify the flag, then locate the capital on the map.',
    },
  },
};

export function gameUrl(mode, random = false) {
  return 'europe.html?game=' + mode + (random ? '&random=1' : '');
}

export function gameLevels(mode) {
  return mode === 'mixed' ? ['challenge'] : levels;
}
