export function shuffled(items, random = Math.random) {
  const result = items.slice();
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

export function newRound(round, random = Math.random) {
  const choices = round.items || round.answers || [];
  const ids = choices.map((_, index) => index);
  let display = shuffled(ids, random);
  if (round.type === 'order' && ids.every((id, index) => display[index] === id)) {
    display = [...display.slice(1), display[0]];
  }
  return { display, selected: null, route: [], order: [], mistakes: new Set(), attempts: 0, outcome: null, hinted: false, inspected: false, moon: null, audition: null };
}

function answer(state, mode, correct) {
  state.attempts += 1;
  state.outcome = correct ? 'correct' : mode === 'practice' ? null : 'review';
  return state.outcome || 'retry';
}

export function submitChoice(state, round, mode, value) {
  if (state.outcome !== null || state.mistakes.has(value) || !round.answers[value]) return null;
  state.selected = value;
  const correct = value === round.correct;
  if (!correct) state.mistakes.add(value);
  return answer(state, mode, correct);
}

export function submitMap(state, round, mode, value) {
  if (state.outcome !== null || state.route.includes(value) || state.mistakes.has(value)) return null;
  const correct = Array.isArray(round.correct) ? round.correct : [round.correct];
  if (value !== correct[state.route.length]) {
    state.mistakes.add(value);
    return answer(state, mode, false);
  }
  state.route.push(value);
  state.mistakes.delete(value);
  if (state.route.length === correct.length) return answer(state, mode, true);
  state.mistakes.clear();
  return 'progress';
}

export function toggleOrderItem(state, value) {
  if (state.order.includes(value)) state.order = state.order.filter(item => item !== value);
  else state.order.push(value);
}

export function submitOrder(state, round, mode) {
  if (state.outcome !== null || state.order.length !== round.items.length) return null;
  return answer(state, mode, state.order.every((value, index) => value === index));
}

export function earnedPoint(state) {
  return state.outcome === 'correct' && state.attempts === 1 && !state.hinted;
}

export function evaluatePlan(plan, model) {
  const selected = [...plan].map(id => model.options[id]);
  if (!selected.length || selected.some(item => !item)) return false;
  if (model.count && selected.length !== model.count) return false;
  const cost = selected.reduce((total, item) => total + item.cost, 0);
  return cost <= model.budget && model.metrics.every((metric, i) =>
    selected.reduce((total, item) => total + item.values[i], 0) >= metric.min);
}

export function submitPlan(state, model, mode) {
  if (state.outcome || !state.plan?.size) return null;
  return answer(state, mode, evaluatePlan(state.plan, model));
}
