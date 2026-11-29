const STANDARD = 2;
const QUESTIONS_PER_SKILL = { diagnostic: 3, support: 2, check: 3 };

function count(attempts) {
  return { correct: attempts.filter(attempt => attempt.correct).length, total: attempts.length };
}

function atStandard(round, skillId) {
  return round.attempts.filter(attempt => attempt.skillId === skillId &&
    attempt.difficulty === STANDARD && !attempt.helped);
}

function isConsolidated(attempts) {
  const recent = attempts.slice(-2);
  return recent.length === 2 && recent.every(attempt => attempt.correct);
}

// The adapter supplies questions, scoring and feedback for its subject.
export function createAdaptiveSession({ skillIds, generate, assess, signature }) {
  const seen = new Set();
  const states = new Map(skillIds.map(id => [id, { difficulty: STANDARD, streak: 0 }]));
  const evidence = new Map(skillIds.map(id => [id, { baseline: [], latest: [], verified: false, struggle: false }]));
  let round;

  function selectQuestion() {
    while (round.queue.length) {
      const skillId = round.queue[0];
      const difficulty = round.phase === 'check' ? STANDARD : states.get(skillId).difficulty;
      for (let attempt = 0; attempt < 80; attempt++) {
        const question = generate(skillId, difficulty);
        const key = signature(question);
        if (seen.has(key)) continue;
        seen.add(key);
        round.current = { question, skillId, difficulty };
        return;
      }
      round.exhausted.add(skillId);
      round.queue = round.queue.filter(id => id !== skillId);
      round.total = round.attempts.length + round.queue.length;
    }
    round.current = null;
  }

  function start(phase, targets) {
    const queue = Array.from({ length: QUESTIONS_PER_SKILL[phase] }, () => targets).flat();
    round = { phase, queue, total: queue.length, targets, attempts: [], exhausted: new Set(), current: null };
    selectQuestion();
  }

  function answer(value, helped = false) {
    if (!round.current) return null;
    const { question, skillId, difficulty } = round.current;
    const result = assess(question, value);
    const attempt = { ...result, skillId, difficulty, value, helped: helped && round.phase === 'support' };
    round.attempts.push(attempt);
    if (round.phase !== 'check') {
      const state = states.get(skillId);
      if (!result.correct || attempt.helped) {
        state.streak = 0;
        if (!result.correct) state.difficulty = Math.max(1, difficulty - 1);
      } else if (++state.streak === 2) {
        state.difficulty = Math.min(3, difficulty + 1);
        state.streak = 0;
      }
    }
    round.current = null;
    return attempt;
  }

  function next() {
    if (round.current || round.done) return;
    round.queue.shift();
    selectQuestion();
    if (round.current) return;
    round.done = true;
    if (round.phase === 'support') return;
    for (const id of round.targets) {
      const attempts = atStandard(round, id);
      const record = evidence.get(id);
      if (round.phase === 'diagnostic') record.baseline = attempts;
      else record.verified = true;
      record.latest = attempts;
      record.struggle = round.attempts.filter(attempt => attempt.skillId === id &&
        attempt.value !== null && !attempt.correct).length >= 2;
    }
  }

  function summary() {
    return Array.from(evidence, ([id, { baseline, latest, verified, struggle }]) => {
      const lastError = latest.findLast(attempt => !attempt.correct)?.misconception;
      let status = 'insufficient';
      if (isConsolidated(latest)) status = 'consolidated';
      else if (struggle || latest.length >= 2 && latest.some(attempt => !attempt.correct && attempt.value !== null)) status = 'needs-work';
      return {
        id,
        baseline: count(baseline),
        latest: count(latest),
        verified,
        status,
        lastError,
      };
    });
  }

  function nextPhase() {
    if (!round.done || round.exhausted.size) return null;
    if (round.phase === 'support') return 'check';
    return summary().some(skill => skill.status !== 'consolidated') ? 'support' : null;
  }

  function nextRound() {
    const phase = nextPhase();
    if (!phase) return false;
    const targets = phase === 'check' ? round.targets
      : summary().filter(skill => skill.status !== 'consolidated').map(skill => skill.id);
    start(phase, targets);
    return true;
  }

  start('diagnostic', skillIds);
  return {
    get current() { return round.current; },
    get total() { return round.total; },
    get phase() { return round.phase; },
    get exhausted() { return round.exhausted.size > 0; },
    answer, next, nextPhase, nextRound, summary,
  };
}
