import { levels, roundSize } from './config.js';
import { countries, similarFlags } from './data.js';
import { bounds, dimensions } from './geometry.js';

export function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

export function mapPoint({ lon, lat }) {
  const [west, south, east, north] = bounds;
  const [width, height] = dimensions;
  return [(lon - west) * width / (east - west), (north - lat) * height / (north - south)];
}

function mapOptions(country, pool) {
  const options = [country];
  for (const other of shuffle(pool)) {
    const [x, y] = mapPoint(other);
    const apart = options.every(candidate => {
      const [a, b] = mapPoint(candidate);
      return Math.hypot(x - a, y - b) >= 75;
    });
    if (apart) options.push(other);
    if (options.length === 4) break;
  }
  return shuffle(options);
}

function choiceOptions(country, pool, count, similar = false) {
  const pair = similar && shuffle(similarFlags).find(flag => flag.ids.includes(country.id));
  const twin = pair && pool.find(other => other.id !== country.id && pair.ids.includes(other.id));
  const options = twin ? [country, twin] : [country];
  const distractors = shuffle(pool.filter(other => !options.includes(other)));
  return shuffle([...options, ...distractors.slice(0, count - options.length)]);
}

export function createQuestions(mode, level) {
  const rank = levels.indexOf(level) + 1;
  const pool = countries.filter(country => country.level <= rank);
  const comparable = new Set(similarFlags.flatMap(pair => pair.ids));
  const pick = (group, size) => {
    const options = shuffle(group);
    if (mode !== 'flags' || rank !== 3) return options.slice(0, size);
    const pairs = options.filter(country => comparable.has(country.id)).slice(0, 2);
    return [...pairs, ...options.filter(country => !pairs.includes(country)).slice(0, size - pairs.length)];
  };
  const newer = pool.filter(country => country.level === rank);
  const earlier = pool.filter(country => country.level < rank);
  const selected = rank === 1 ? pick(newer, roundSize) :
    shuffle([...pick(newer, 6), ...pick(earlier, 4)]);
  return selected.map((country, index) => {
    let types;
    if (mode === 'mixed') {
      types = ['flag-country', 'capital-location'];
    } else if (mode === 'capitals') {
      types = rank === 1 ? ['country-capital'] : rank === 3 ? ['type-capital'] :
        index % 2 ? ['capital-country'] : ['capital-location'];
    } else {
      types = [rank === 1 || index % 2 === 0 ? 'flag-country' : 'country-flag'];
    }
    return {
      country,
      steps: types.map(type => ({
        type,
        options: type === 'capital-location' ? mapOptions(country, pool) :
          type === 'type-capital' ? [] : choiceOptions(country, pool, rank === 1 ? 3 : 4, rank === 3),
      })),
    };
  });
}

function normalise(value) {
  return value.toLowerCase().normalize('NFD')
    .replace(/\p{Diacritic}/gu, '').replace(/ø/g, 'o')
    .replace(/œ/g, 'oe').replace(/[^a-z0-9]/g, '');
}

export function matchesCapital(value, country) {
  return [country.capital.fr, country.capital.en, ...country.aliases]
    .some(answer => normalise(answer) === normalise(value));
}

export function comparisonFor(question, choice) {
  if (!choice || !question.country) return undefined;
  return similarFlags.find(pair => pair.ids.includes(choice.id) && pair.ids.includes(question.country.id));
}

export function createRound(questions, review = false) {
  return {
    questions,
    review,
    index: 0,
    scored: 0,
    score: 0,
    step: 0,
    current: { question: questions[0], retry: false },
    deferred: [],
    mistakes: [],
    attemptCorrect: true,
    answer: null,
    finished: false,
  };
}

export function submitAnswer(round, value) {
  if (round.finished || round.answer) return;
  const { question } = round.current;
  const { type } = question.steps[round.step];
  const correct = type === 'type-capital' ? matchesCapital(value, question.country) : value === question.country;
  round.answer = { correct, choice: type === 'type-capital' ? null : value };
  round.attemptCorrect &&= correct;
}

export function nextStep(round) {
  if (!round.answer) return;
  round.answer = null;
  const { question, retry } = round.current;
  round.step++;
  if (round.step < question.steps.length) return;
  if (!retry) {
    round.scored++;
    if (round.attemptCorrect) {
      round.score++;
    } else {
      round.mistakes.push(question);
      if (!round.review) round.deferred.push({ question, after: round.scored + 2 });
    }
  }
  const due = round.deferred[0];
  if (due && (due.after <= round.scored || round.index + 1 >= round.questions.length)) {
    round.current = { question: round.deferred.shift().question, retry: true };
  } else if (round.index + 1 < round.questions.length) {
    round.index++;
    round.current = { question: round.questions[round.index], retry: false };
  } else {
    round.finished = true;
  }
  round.step = 0;
  round.attemptCorrect = true;
}
