import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createAdaptiveSession } from '../lib/adaptive-session.js';
import { createIntelligentMaths, skillHint } from '../games/mental/intelligent.js';

const division = 'divide-power-ten';

function questionKey(question) {
  return question.prompt.en + '\n' + question.display.en;
}

function playRound(session, respond, seen = new Set()) {
  const attempts = [];
  while (session.current) {
    const current = session.current;
    const key = questionKey(current.question);
    assert.ok(!seen.has(key), `Question repeated: ${key}`);
    seen.add(key);
    const { value, helped } = respond(current);
    attempts.push(session.answer(value, helped));
    assert.equal(session.answer(value, helped), null);
    session.next();
  }
  return attempts;
}

function skill(session, id) {
  return session.summary().find(item => item.id === id);
}

for (const track of ['fr', 'en']) {
  test(`a specific error triggers a fresh, targeted learning loop (${track})`, () => {
    const session = createIntelligentMaths(track);
    const seen = new Set();
    assert.equal(session.total, track === 'fr' ? 15 : 18);
    assert.equal(session.nextRound(), false);
    const diagnostic = playRound(session, ({ skillId, question }) => ({
      value: skillId === division ? question.reverse : question.answer,
    }), seen);
    const divideAttempts = diagnostic.filter(attempt => attempt.skillId === division);
    assert.deepEqual(divideAttempts.map(attempt => attempt.difficulty), [2, 1, 1]);
    assert.ok(divideAttempts.every(attempt => attempt.misconception === 'reversed-operation'));
    assert.deepEqual(diagnostic.filter(attempt => attempt.skillId === 'add-decimals').map(attempt => attempt.difficulty), [2, 2, 3]);
    assert.equal(skill(session, division).lastError, 'reversed-operation');
    assert.equal(skill(session, division).status, 'needs-work');
    assert.equal(skill(session, 'multiply-power-ten').status, 'consolidated');
    assert.equal(session.nextPhase(), 'support');
    assert.ok(session.nextRound());
    assert.equal(session.phase, 'support');
    const support = playRound(session, ({ skillId, question }) => {
      assert.equal(skillId, division);
      assert.ok(skillHint(skillId, track));
      return { value: question.answer, helped: true };
    }, seen);
    assert.ok(support.every(attempt => attempt.correct && attempt.helped));
    assert.deepEqual(skill(session, division).baseline, { correct: 0, total: 1 });
    assert.ok(session.nextRound());
    assert.equal(session.phase, 'check');
    playRound(session, ({ skillId, difficulty, question }) => {
      assert.equal(skillId, division);
      assert.equal(difficulty, 2);
      return { value: question.reverse };
    }, seen);
    assert.equal(skill(session, division).status, 'needs-work');
    assert.deepEqual(skill(session, division).latest, { correct: 0, total: 3 });
    assert.equal(skill(session, 'multiply-power-ten').verified, false);
    assert.ok(session.nextRound());
    playRound(session, ({ question }) => ({ value: question.answer }), seen);
    assert.ok(session.nextRound());
    const verified = playRound(session, ({ question }) => ({ value: question.answer, helped: true }), seen);
    assert.ok(verified.every(attempt => !attempt.helped));
    assert.deepEqual(skill(session, division).latest, { correct: 3, total: 3 });
    assert.equal(skill(session, division).status, 'consolidated');
    assert.equal(session.nextPhase(), null);
  });
}

test('an exhausted question pool does not recycle prompts or displace other skills', () => {
  let number = 0;
  const session = createAdaptiveSession({
    skillIds: ['limited', 'other'],
    generate: id => id === 'limited' ? { id: 'fixed' } : { id: String(++number) },
    assess: () => ({ correct: true }),
    signature: question => question.id,
  });
  const drawn = [];
  while (session.current) {
    drawn.push(session.current.question.id);
    session.answer(1);
    session.next();
  }
  assert.deepEqual(drawn, ['fixed', '1', '2', '3']);
  assert.equal(session.total, 4);
  assert.equal(session.exhausted, true);
  assert.equal(skill(session, 'limited').status, 'insufficient');
  assert.equal(skill(session, 'other').status, 'consolidated');
});

test('skipping a skill leaves it to check instead of recording a misconception', () => {
  const session = createIntelligentMaths('fr');
  playRound(session, ({ question, skillId }) => ({ value: skillId === division ? null : question.answer }));
  assert.equal(skill(session, division).status, 'insufficient');
  assert.equal(skill(session, division).lastError, undefined);
  assert.equal(session.nextPhase(), 'support');
});

function numeric(text) {
  return Number(text.replaceAll(',', ''));
}

function decimal(text) {
  if (!text.includes('/')) return numeric(text);
  const [top, bottom] = text.split('/').map(Number);
  return top / bottom;
}

function recompute({ display, template }) {
  if (template === 'decimalFraction') return decimal(display.en);
  if (template === 'percent') return decimal(display.en.split(' = ')[0]) * 100;
  const [a, op, b] = display.en.split(' ');
  const [x, y] = [a, b].map(numeric);
  return op === '×' ? x * y : op === '÷' ? x / y : x + y;
}

test('generated bilingual variants have the expected answers over repeated rounds', () => {
  for (const track of ['fr', 'en']) {
    for (let sample = 0; sample < 50; sample++) {
      const session = createIntelligentMaths(track);
      const seen = new Set();
      const miss = ({ question }) => {
        assert.ok(question.prompt.fr && question.prompt.en && question.explanation.fr && question.explanation.en);
        assert.ok(Math.abs(recompute(question) - question.answer) < 1e-9, question.display.en);
        return { value: null };
      };
      for (let round = 0; round < 5; round++) {
        assert.equal(playRound(session, miss, seen).length, session.total);
        assert.equal(session.exhausted, false);
        assert.equal(session.nextRound(), true);
      }
    }
  }
});
