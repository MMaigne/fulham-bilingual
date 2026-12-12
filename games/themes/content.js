import { bilingual as b, choice, locate, order, source } from '../discovery/content.js';

export function pair(value) {
  if (typeof value !== 'string') return value;
  const [fr, en = fr] = value.split('|');
  return b(fr, en);
}
export const note = (title, text) => ({ title: pair(title), text: pair(text) });

export function qa(prompt, correct, alternatives, feedback, options = {}) {
  return choice(pair(prompt), [correct, ...alternatives].map(pair), 0, pair(feedback), options);
}
export function sequence(prompt, items, feedback, options = {}) {
  return order(pair(prompt), items.map(pair), pair(feedback), options);
}
export function pin(prompt, map, correct, feedback, options = {}) {
  return locate(pair(prompt), map, correct, pair(feedback), options);
}

export const theme = (id, title, description, rounds, sources = []) =>
  ({ id, title: pair(title), description: pair(description), rounds, sources });
export { source };

export function plan(prompt, budget, metrics, options, feedback, count) {
  return {
    type: 'plan', prompt: pair(prompt), feedback: pair(feedback),
    model: {
      budget, count,
      metrics: metrics.map(([label, min]) => ({ label: pair(label), min })),
      options: options.map(([label, cost, ...values]) => ({ label: pair(label), cost, values })),
    },
  };
}
