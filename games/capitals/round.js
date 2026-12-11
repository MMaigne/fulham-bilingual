export const tileCount = 24;

export function shuffled(items, random) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}

export function createGame(cities, random = Math.random) {
  let deck = [];
  let previous;
  let round;
  let streak = 0;

  function next() {
    if (!deck.length) {
      deck = shuffled(cities, random);
      if (deck[0] === previous) [deck[0], deck[1]] = [deck[1], deck[0]];
    }
    const city = deck.shift();
    previous = city;
    const neighbours = shuffled(cities.filter(item => item !== city && item.area === city.area), random);
    const others = shuffled(cities.filter(item => item.area !== city.area), random);
    const choices = shuffled([city, ...neighbours.slice(0, 2), others[0]], random);
    round = { city, choices, opened: new Set(), result: null };
    return round;
  }

  return {
    next,
    get streak() { return streak; },
    reveal(index) {
      if (!round || round.result || !Number.isInteger(index) || index < 0 || index >= tileCount ||
          round.opened.has(index)) return false;
      round.opened.add(index);
      return true;
    },
    guess(id) {
      if (!round || round.result || !round.opened.size || !round.choices.some(item => item.id === id)) return null;
      round.result = id === round.city.id ? 'correct' : 'wrong';
      streak = round.result === 'correct' ? streak + 1 : 0;
      return round.result;
    },
  };
}
