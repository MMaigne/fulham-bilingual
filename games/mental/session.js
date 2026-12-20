import { objectivesFor } from './curriculum.js?v=4';
import { labelFor, makeOptions, makeQuestion, shuffle } from './questions.js?v=3';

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
  if (mode === 'challenge') return [buckets(current), []];
  if (mode === 'review') return [buckets(current), buckets(earlier)];
  return [buckets(current, skill), []];
}

function sameQuestion(a, b) {
  if (a.prompt.en !== b.prompt.en || a.display?.en !== b.display?.en) return false;
  if (String(a.visual?.groups) !== String(b.visual?.groups)) return false;
  if (a.numberLine && b.numberLine && (a.numberLine.first !== b.numberLine.first ||
    a.numberLine.last !== b.numberLine.last || a.numberLine.intervals !== b.numberLine.intervals ||
    a.numberLine.marker !== b.numberLine.marker)) return false;
  return a.answer === b.answer;
}

export function buildSession(level, period, track, mode, skill, length) {
  const [current, earlier] = plannedQuestions(level, period, track, mode, skill);
  const available = current.length ? current : buckets(objectivesFor(level, period, track));
  const historyCount = earlier.length ? Math.min(Math.floor(length / 3), Math.max(0, length - available.length)) : 0;
  const work = [];
  while (work.length < length - historyCount) work.push(...shuffle(available));
  const queue = shuffle([...work.slice(0, length - historyCount), ...shuffle(earlier).slice(0, historyCount)]);
  if (level === 6 && mode === 'challenge') {
    // Start with a short fact and a number question, then mix the remaining domains.
    for (const [position, category] of [[0, 1], [1, 2]]) {
      const index = queue.findIndex((objective, i) => i >= position && objective.category === category);
      if (index >= 0) [queue[position], queue[index]] = [queue[index], queue[position]];
    }
  }
  const questions = [];
  for (const objective of queue) {
    const unused = level === 6
      ? objective.templates.filter(spec => !questions.some(question => question.template === nameOf(spec)))
      : [];
    const templates = unused.length ? unused : objective.templates;
    let question;
    for (let attempt = 0; attempt < 12; attempt++) {
      question = makeQuestion(shuffle(templates)[0]);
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
