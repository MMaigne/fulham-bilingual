import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formattedAnswer, matchesAnswer, raceQuestions } from '../games/mental/races.js';

test('both CM2 formats produce complete bilingual rounds with gradable answers', () => {
  for (const [mode, length] of [['race', 30], ['plus', 12]]) {
    for (let i = 0; i < 50; i++) {
      const questions = raceQuestions(mode);
      assert.equal(questions.length, length);
      for (const question of questions) {
        assert.ok(Number.isFinite(question.answer));
        for (const language of ['fr', 'en']) {
          assert.ok(question.prompt[language] && question.explanation[language]);
          assert.ok(matchesAnswer(question, formattedAnswer(question, language), language));
          assert.ok(!matchesAnswer(question, '', language));
        }
      }
    }
  }
});

test('accepts equivalent fractions, bilingual clock notation and decimal separators', () => {
  const race = raceQuestions('race');
  const strip = race.find(question => question.fraction);
  const { shaded, total } = strip.fraction;
  assert.ok(matchesAnswer(strip, `${shaded * 2} / ${total * 2}`, 'fr'));
  assert.ok(!matchesAnswer(strip, `${shaded}/0`, 'fr'));
  const time = { answer: 565, time: true };
  assert.ok(matchesAnswer(time, '09 h 25', 'fr'));
  assert.ok(matchesAnswer(time, '9:25', 'en'));
  assert.ok(!matchesAnswer(time, '08:85', 'en'));
  for (const language of ['fr', 'en']) {
    assert.ok(matchesAnswer({ answer: 14.5 }, '14.5', language));
    assert.ok(matchesAnswer({ answer: 14.5 }, '14,5', language));
  }
});
