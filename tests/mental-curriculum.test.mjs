import assert from 'node:assert/strict';
import { test } from 'node:test';
import { objectivesFor } from '../games/mental/curriculum.js';
import { makeQuestion } from '../games/mental/questions.js';

function withRandomSequence(sequence, run) {
  const random = Math.random;
  let index = 0;
  Math.random = () => sequence[index++ % sequence.length];
  try {
    return run();
  } finally {
    Math.random = random;
  }
}

test('Year 3 teaches adding 9, 19 and 29 and subtracting 9 by compensation', () => {
  for (const track of ['fr', 'en']) {
    for (const [period, code] of [[2, 'M23a'], [6, 'M63a']]) {
      const objective = objectivesFor(3, period, track).find(item => item.code === code);
      const specs = objective.templates.filter(template => template.startsWith('comp:'));
      for (const [position, addend] of [[0, 9], [0.4, 19], [0.9, 29]]) {
        const questions = withRandomSequence([position, 0.25], () => specs.map(makeQuestion));
        assert.ok(questions.some(question => question.display.en.endsWith(` + ${addend} = ?`)));
        assert.ok(questions.some(question => question.display.en.endsWith(' − 9 = ?')));
        assert.ok(questions.every(question => !/ − (19|29) = \?$/.test(question.display.en)));
      }
    }
  }
});

test('Year 6 strategy questions vary and the estimate certifies that the budget is sufficient', () => {
  const exact = withRandomSequence([0.1, 0.2, 0.4], () => makeQuestion('exactOrEstimate'));
  const otherExact = withRandomSequence([0.1, 0.8, 0.6], () => makeQuestion('exactOrEstimate'));
  assert.equal(exact.answer, 'exact');
  assert.notEqual(exact.prompt.en, otherExact.prompt.en);
  const [, total, pupils, share] = exact.explanation.en.match(/^(\d+) ÷ (\d+) = (\d+)$/);
  assert.equal(Number(total) / Number(pupils), Number(share));

  const estimate = withRandomSequence([0.9, 0.2, 0.8, 0.4, 0.6, 0.3], () => makeQuestion('exactOrEstimate'));
  const otherEstimate = withRandomSequence([0.9, 0.7, 0.3, 0.8, 0.3, 0.9], () => makeQuestion('exactOrEstimate'));
  assert.equal(estimate.answer, 'estimate');
  assert.notEqual(estimate.prompt.fr, otherEstimate.prompt.fr);
  const values = estimate.explanation.en.match(/\d+(?:\.\d+)?/g).map(Number);
  const [first, firstCeiling, second, secondCeiling, addFirst, addSecond, upperBound, budget] = values;
  assert.ok(first < firstCeiling && second < secondCeiling);
  assert.equal(firstCeiling, addFirst);
  assert.equal(secondCeiling, addSecond);
  assert.equal(upperBound, addFirst + addSecond);
  assert.ok(upperBound < budget);
});
