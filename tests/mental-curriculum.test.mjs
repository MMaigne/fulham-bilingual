import assert from 'node:assert/strict';
import { test } from 'node:test';
import { objectivesFor } from '../games/mental/curriculum.js';
import { makeQuestion, parseNumber } from '../games/mental/questions.js';
import { buildSession, skillsFor } from '../games/mental/session.js';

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

test('every Year 6 period mixes the five domains in each general game mode', () => {
  for (const track of ['fr', 'en']) {
    for (let period = 1; period <= 6; period++) {
      for (const mode of ['practice', 'challenge', 'review']) {
        const questions = buildSession(6, period, track, mode, '', 10);
        assert.equal(questions.length, 10);
        assert.deepEqual([...new Set(questions.map(q => q.category))].sort(), [1, 2, 3, 4, 5]);
        assert.equal(questions.some(q => Number(q.code[1]) < period), mode === 'review' && period > 1);
        if (mode === 'challenge') {
          assert.equal(questions[0].category, 1);
          assert.equal(questions[1].category, 2);
        }
      }
      for (const skill of skillsFor(6, period, track).keys()) {
        const questions = buildSession(6, period, track, 'practice', skill, 10);
        assert.ok(questions.every(q => q.template === skill && q.label.fr && q.label.en));
      }
      assert.equal(skillsFor(6, period, track).has('percent'), track === 'en' && [2, 4, 5, 6].includes(period));
    }
  }
});


test('Reception through Year 5 challenge rounds cover each active curriculum domain', () => {
  for (let level = 0; level < 6; level++) {
    for (let period = 1; period <= 6; period++) {
      for (const track of ['fr', 'en']) {
        const length = level === 0 ? 6 : level === 1 ? 8 : 10;
        const questions = buildSession(level, period, track, 'challenge', '', length);
        const categories = new Set(objectivesFor(level, period, track).map(objective => objective.category));
        assert.equal(questions.length, length);
        assert.deepEqual(new Set(questions.map(question => question.category)), categories);
        assert.ok(questions.every(question => question.prompt.fr && question.prompt.en &&
          (Number.isFinite(question.answer) || typeof question.answer === 'string')));
      }
    }
  }
});

test('Year 6 number lines, durations, fractions and remainder problems have computable answers', () => {
  for (let i = 0; i < 80; i++) {
    const line = makeQuestion('decimalLine:1,2,3');
    const { first, last, intervals, marker } = line.numberLine;
    assert.ok(first < last && marker > 0 && marker < intervals);
    assert.ok(Math.abs(line.answer - (first + (last - first) / intervals * marker)) < 1e-10);

    for (const kind of ['within', 'cross', 'long']) {
      const duration = makeQuestion('elapsed:' + kind);
      const [, startH, startM, endH, endM] = duration.prompt.en.match(/(\d+):(\d+) and (\d+):(\d+)/).map(Number);
      assert.equal(duration.answer, (endH - startH) * 60 + endM - startM);
    }

    const division = makeQuestion('divisionRemainder:one,two');
    const [dividend, divisor] = division.display.en.split(' ÷ ').map(Number);
    assert.equal(division.answer, dividend % divisor);

    const fraction = makeQuestion('fractionSum:equivalent');
    const [, a, b, c, d, denom] = fraction.display.en.match(/(\d+)\/(\d+) \+ (\d+)\/(\d+) = \?\/(\d+)/).map(Number);
    assert.equal(fraction.answer, a * (denom / b) + c * (denom / d));

    const problem = makeQuestion('proportional:combine');
    const [grams, group, target] = problem.prompt.en.match(/\d+/g).map(Number);
    assert.equal(problem.answer, grams * target / group);
  }
  assert.equal(parseNumber('1,025', 'fr'), 1.025);
  assert.equal(parseNumber('1.025', 'en'), 1.025);
});
