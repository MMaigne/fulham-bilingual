export const bilingual = (fr, en) => ({ fr, en });

export function choice(prompt, answers, correct, feedback, options = {}) {
  return { type: 'choice', prompt, answers, correct, feedback, ...options };
}

export function order(prompt, items, feedback, options = {}) {
  return { type: 'order', prompt, items, feedback, ...options };
}

export function locate(prompt, map, correct, feedback, options = {}) {
  return { type: 'map', prompt, map, correct, feedback, ...options };
}

export function lab(prompt, answers, correct, feedback, model, options = {}) {
  return { type: 'lab', prompt, answers, correct, feedback, model, ...options };
}

export const source = (label, url) => ({ label, url });
