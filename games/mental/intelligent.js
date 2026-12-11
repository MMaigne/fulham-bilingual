import { createAdaptiveSession } from '../../lib/adaptive-session.js';
import { labelFor, makeQuestion, pair } from './questions.js?v=3';

// Year 6 / CM2, Autumn 2. IDs identify a skill independently of language and difficulty.
const skills = {
  'fraction-decimal': {
    title: labelFor('decimalFraction'),
    templates: ['decimalFraction:10:1-49', 'decimalFraction:10,100:11-499', 'decimalFraction:100:101-1299'],
    hint: pair('Dix dixièmes ou cent centièmes font une unité. Commence par repérer les unités entières.',
      'Ten tenths or one hundred hundredths make one whole. Start by finding the whole units.'),
  },
  'multiply-power-ten': {
    title: pair('Multiplier un décimal par 10, 100 ou 1 000', 'Multiply a decimal by 10, 100 or 1,000'),
    templates: ['decimalShift:1:1:multiply:1', 'decimalShift:1:2:multiply:2', 'decimalShift:2:3:multiply:3'],
    hint: pair('Chaque chiffre prend une valeur dix fois plus grande pour chaque facteur 10.',
      'Each digit is worth ten times as much for each factor of 10.'),
    reversal: pair('Ta réponse correspond à une division. Pour une multiplication, chaque chiffre prend une valeur plus grande.',
      'Your answer matches a division. When multiplying, each digit moves to a place with a greater value.'),
  },
  'divide-power-ten': {
    title: pair('Diviser un décimal par 10, 100 ou 1 000', 'Divide a decimal by 10, 100 or 1,000'),
    templates: ['decimalShift:1:1:divide:2', 'decimalShift:1:2:divide:2', 'decimalShift:2:3:divide:3'],
    hint: pair('Chaque chiffre prend une valeur dix fois plus petite pour chaque division par 10.',
      'Each digit is worth one tenth as much for each division by 10.'),
    reversal: pair('Ta réponse correspond à une multiplication. Pour une division, chaque chiffre prend une valeur plus petite.',
      'Your answer matches a multiplication. When dividing, each digit moves to a place with a smaller value.'),
  },
  'add-decimals': {
    title: pair('Additionner deux décimaux au dixième', 'Add two decimals with tenths'),
    templates: ['decimalPair:1:sum:1:39', 'decimalPair:1:sum:1:99', 'decimalPair:1:sum:60:99'],
    hint: pair('Additionne les dixièmes et les unités séparément. Échange dix dixièmes contre une unité si nécessaire.',
      'Add the tenths and ones separately. Exchange ten tenths for one whole if needed.'),
  },
  'distributivity': {
    title: labelFor('distribute'),
    templates: ['distribute:19', 'distribute:29:21', 'distribute:49:31'],
    hint: pair('Sépare le premier nombre en dizaines et unités. Multiplie chaque partie, puis additionne les deux produits.',
      'Split the first number into tens and ones. Multiply each part, then add the two products.'),
  },
  'percentage-equivalent': {
    title: labelFor('percent'),
    templates: ['percent:equivalent:10,25,50:1-5', 'percent:equivalent:10,20,25,50,75:1-14', 'percent:equivalent:10,20,25,50,75:10-30'],
    hint: pair('Un pourcentage exprime une quantité sur 100. Cherche l’écriture sur 100 ou multiplie l’écriture décimale par 100.',
      'A percentage is an amount out of 100. Find an equivalent fraction with 100 as the denominator or multiply the decimal by 100.'),
    only: 'en',
  },
};

export function skillTitle(id, language) {
  return skills[id].title[language];
}

export function skillHint(id, language, misconception) {
  const skill = skills[id];
  return (misconception === 'reversed-operation' ? skill.reversal : skill.hint)[language];
}

export function createIntelligentMaths(track) {
  const skillIds = Object.keys(skills).filter(id => !skills[id].only || skills[id].only === track);
  return createAdaptiveSession({
    skillIds,
    generate: (id, difficulty) => makeQuestion(skills[id].templates[difficulty - 1]),
    assess(question, value) {
      const correct = value === question.answer;
      const misconception = !correct && value !== null && value === question.reverse ? 'reversed-operation' : undefined;
      return { correct, misconception };
    },
    signature: question => JSON.stringify([question.prompt.en, question.display?.en]),
  });
}
