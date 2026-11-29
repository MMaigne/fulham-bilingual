import { objectivesFor } from './curriculum.js?v=2';
import { labelFor, makeOptions, makeQuestion, shuffle } from './questions.js?v=2';

const nameOf = spec => spec.split(':')[0];

export function skillsFor(level, period, track) {
  const skills = new Map();
  for (const objective of objectivesFor(level, period, track)) {
    for (const spec of objective.templates) {
      const name = nameOf(spec);
      skills.set(name, labelFor(spec));
    }
  }
  return skills;
}

function buckets(objectives, skill) {
  return objectives.map(objective => {
    const templates = skill ? objective.templates.filter(spec => nameOf(spec) === skill) : objective.templates;
    return { ...objective, templates };
  }).filter(objective => objective.templates.length);
}

function plannedQuestions(level, period, track, mode, skill) {
  const current = objectivesFor(level, period, track);
  const earlier = Array.from({ length: period - 1 }, (_, index) => objectivesFor(level, index + 1, track)).flat();
  if (mode === 'challenge') return [buckets(current.filter(objective => objective.category === 1)), []];
  if (mode === 'review') return [buckets(current), buckets(earlier)];
  return [buckets(current, skill), []];
}

function sameQuestion(a, b) {
  if (a.prompt.en !== b.prompt.en || a.display?.en !== b.display?.en) return false;
  if (String(a.visual?.groups) !== String(b.visual?.groups)) return false;
  return a.answer === b.answer;
}

export function buildSession(level, period, track, mode, skill, length) {
  const [current, earlier] = plannedQuestions(level, period, track, mode, skill);
  const historyCount = earlier.length ? Math.min(Math.floor(length / 3), length - current.length) : 0;
  const work = [];
  while (work.length < length - historyCount) work.push(...shuffle(current));
  const queue = shuffle([...work.slice(0, length - historyCount), ...shuffle(earlier).slice(0, historyCount)]);
  const questions = [];
  for (const objective of queue) {
    let question;
    for (let attempt = 0; attempt < 12; attempt++) {
      question = makeQuestion(shuffle(objective.templates)[0]);
      if (!questions.some(item => sameQuestion(item, question))) break;
    }
    const touch = level <= 1 || (level <= 4 && questions.length % 3 !== 2);
    question.choices = touch || question.options || question.visual
      ? makeOptions(question, level <= 1 ? 3 : 4)
      : null;
    question.category = objective.category;
    question.code = objective.code;
    questions.push(question);
  }
  return questions;
}
