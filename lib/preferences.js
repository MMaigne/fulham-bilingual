const sessionValues = new Map();
const storage = {
  read(key, defaultValue) {
    if (sessionValues.has(key)) return sessionValues.get(key);
    try {
      return JSON.parse(localStorage.getItem(key)) ?? defaultValue;
    } catch {
      return defaultValue;
    }
  },
  write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      sessionValues.set(key, value);
    }
  },
};

export function getLanguage() {
  return storage.read('fb-language', 'fr') === 'en' ? 'en' : 'fr';
}

export function setLanguage(language) {
  storage.write('fb-language', language);
}

export function isFavourite(game) {
  const favourites = storage.read('fb-fav', []);
  return Array.isArray(favourites) && favourites.includes(game);
}

export function toggleFavourite(game) {
  const previous = storage.read('fb-fav', []);
  const favourites = Array.isArray(previous) ? previous : [];
  const next = favourites.includes(game) ? favourites.filter(id => id !== game) : [...favourites, game];
  storage.write('fb-fav', next);
  return next.includes(game);
}

function recordKey(game, round) {
  return 'fb-v2-record-' + game + '-' + round;
}

export function getRecord(game, round, total) {
  const current = storage.read(recordKey(game, round), null);
  const legacy = game === 'france' ? storage.read('fb-record-' + round, 0) : 0;
  const score = Math.max(0, Math.min(total, Number.isInteger(legacy) ? legacy : 0));
  if (Number.isInteger(current?.score) && current.score >= score && current.score <= total) {
    return {
      score: current.score,
      seconds: Number.isFinite(current.seconds) && current.seconds >= 0 ? current.seconds : null,
    };
  }
  return { score, seconds: null };
}

export function saveRecord(game, round, total, score, seconds) {
  const previous = getRecord(game, round, total);
  const improved = score > previous.score ||
    (score === previous.score && (previous.seconds === null || seconds < previous.seconds));
  if (improved) storage.write(recordKey(game, round), { score, seconds });
  return improved;
}

export function starsFor(score, total) {
  if (score === total) return 3;
  if (score >= total * 0.75) return 2;
  return score >= total * 0.5 ? 1 : 0;
}
