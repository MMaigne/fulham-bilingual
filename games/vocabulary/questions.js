import { classExercises } from './exercises.js';
import { repeatedWords, wordLists } from './words.js';

export const roundLength = 12;

const entries = Object.entries(wordLists).flatMap(([period, rows]) =>
  rows.map(([word, category, topic, definition, sentence]) => ({
    word, category, topic, definition, sentence, period,
  })),
);

const closeMeanings = [
  ['orbite', 'trajectoire'],
  ['convention', 'traité', 'protocole', 'constitution', 'norme', 'réglementation'],
  ['coopérer', 'coordonner'],
  ['coopération', 'solidarité'],
  ['adaptation', 'résilience'],
  ['commémorer', 'commémoration'],
  ['source', 'source historique'],
  ['restauration', 'conservation'],
  ['antibactérien', 'antimicrobien'],
];

export function shuffle(items, random = Math.random) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

function wordOptions(entry) {
  if (entry.category === 'loc') {
    return [entry.word, 'à l’insu de', 'en dépit de', 'à l’abri de'];
  }

  const related = closeMeanings.find(group => group.includes(entry.word)) ?? [entry.word];
  const relevance = candidate => Number(candidate.topic === entry.topic) * 2
    + Number(candidate.period === entry.period);
  const distractors = entries
    .filter(candidate => candidate.category === entry.category && !related.includes(candidate.word))
    .sort((left, right) => relevance(right) - relevance(left))
    .slice(0, 3);

  return [entry.word, ...distractors.map(candidate => candidate.word)];
}

const wordQuestions = entries.map(entry => ({
  id: entry.word,
  period: entry.period,
  label: entry.sentence ? 'Phrase à compléter' : 'Mot à retrouver',
  prompt: entry.sentence ?? entry.definition,
  answers: wordOptions(entry),
  detail: entry.sentence ? entry.definition : '',
}));

const exercises = classExercises.map((question, index) => ({
  ...question,
  id: 'exercice-' + (index + 1),
  period: 'classwork',
}));

export const questionBank = [...wordQuestions, ...exercises];

export function questionsFor(period) {
  if (period === 'all') return questionBank;
  const repeated = repeatedWords[period] ?? [];
  return questionBank.filter(question => question.period === period || repeated.includes(question.id));
}
