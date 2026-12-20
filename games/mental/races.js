import { format, makeQuestion, pair, parseNumber, shuffle } from './questions.js?v=3';

const random = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const pick = values => values[random(0, values.length - 1)];
const bilingual = render => pair(render('fr'), render('en'));
const same = value => pair(value, value);
const equation = (...values) => bilingual(language => values.map(value => format(value, language)).join(' '));
const item = (prompt, answer, explanation, extra = {}) => ({ prompt, answer, explanation, ...extra });
const calc = (display, answer, explanation = equation(...display, '=', answer)) =>
  item(pair('Calcule.', 'Calculate.'), answer, explanation, { display: equation(...display) });

function placeValue(exponent) {
  const number = random(2107, 9876);
  const decimal = exponent === -1;
  const answer = Math.floor(number / (decimal ? 100 : 10)) % 10;
  const display = decimal ? number / 1000 : number;
  return item(decimal ? pair('Quel est le chiffre des dixièmes ?', 'What is the tenths digit?')
    : pair('Quel est le chiffre des dizaines ?', 'What is the tens digit?'),
  answer, equation(answer, '×', 10 ** exponent, '=', answer * 10 ** exponent), { display: equation(display) });
}

function fractionStrip() {
  const total = pick([6, 8, 10, 12]);
  const shaded = random(2, total - 2);
  return item(pair('Quelle fraction de la bande est grisée ?', 'What fraction of the strip is shaded?'),
    shaded / total, same(shaded + '/' + total), { fraction: { shaded, total } });
}

function finishTime() {
  const hour = random(8, 15);
  const minute = random(45, 59);
  const duration = random(22, 46);
  const after = duration - (60 - minute);
  const answer = (hour + 1) * 60 + after;
  return item(pair(
    `Un atelier démarre à ${hour} h ${minute} et dure ${duration} min. À quelle heure se termine-t-il ?`,
    `A workshop starts at ${hour}:${minute} and lasts ${duration} min. What time does it finish?`),
  answer, same(`${duration} − ${60 - minute} = ${after} min`), { time: true });
}

function cm2() {
  const a = random(6, 9);
  const b = random(3, 9);
  const n = random(8, 14);
  const p = pick([5, 6, 7, 8, 9]);
  const complement = random(151, 199);
  const target = 10 * random(22, 29);
  const tenths = random(2, 8) / 10;
  const integer = random(11, 24);
  const product = 2 * random(11, 24);
  const width = random(4, 9);
  const length = width + random(2, 6);
  const divisor = pick([8, 9, 12]);
  const quotient = random(11, 15);
  const remainder = random(1, divisor - 1);
  const total = divisor * quotient + remainder;
  const percentTotal = 4 * random(12, 24);
  const source = random(3, 7);
  const unitPrice = pick([1.25, 1.5, 2.25]);
  const cost = source * unitPrice;
  const quantity = source + 4;
  const tens = 10 * random(3, 8);
  const smallAdd = random(6, 9);
  const hundreds = random(4, 9) * 100 + 73;
  const add = random(33, 69);
  const boxes = random(6, 9);
  const subset = random(7, 13);
  const inventory = 12 * boxes;
  const multipleBase = p * random(13, 19);
  const flow = random(3, 5);
  const rate = flow + random(3, 6);
  const minutes = random(7, 13);
  const left = random(7, 14);
  const right = random(8, 16);
  return [
    calc([a, '+', b], a + b),
    calc([n + 10, '−', b], n + 10 - b),
    calc([n, '×', 2], 2 * n),
    calc([p, '×', n], p * n),
    calc([p * a, '÷', p], a),
    calc([tens + 7, '+', smallAdd], tens + 7 + smallAdd,
      equation(tens + 7, '+', 3, '+', smallAdd - 3, '=', tens + 7 + smallAdd)),
    placeValue(1),
    calc([hundreds, '+', add], hundreds + add),
    item(pair('Trouve le nombre manquant.', 'Find the missing number.'), target - complement,
      equation(target, '−', complement, '=', target - complement), { display: equation(complement, '+', '□', '=', target) }),
    calc([integer, '−', tenths], Number((integer - tenths).toFixed(1)),
      equation(integer - 1, '+', Number((1 - tenths).toFixed(1)), '=', Number((integer - tenths).toFixed(1)))),
    fractionStrip(),
    placeValue(-1),
    makeQuestion('fractionOf:3,4,5,6,8'),
    makeQuestion('decimalPair:2:sum:24:459'),
    makeQuestion('decimalSequence:1,2'),
    makeQuestion('convertUnit:length,mass,volume:decimal'),
    makeQuestion('decimalLine:1,2'),
    finishTime(),
    makeQuestion('rectangle:perimeter'),
    item(bilingual(lang => lang === 'fr'
      ? `${source} cahiers coûtent ${format(cost, lang)} £. Combien coûtent ${quantity} cahiers (en livres) ?`
      : `${source} notebooks cost £${format(cost, lang)}. How much do ${quantity} notebooks cost (in pounds)?`),
    quantity * unitPrice, equation(cost, '÷', source, '=', unitPrice, '·', unitPrice, '×', quantity, '=', quantity * unitPrice)),
    item(pair('Trouve le facteur manquant.', 'Find the missing factor.'), product / 2,
      equation(10 * product, '÷', 20, '=', product / 2), { display: equation(20, '×', '□', '=', 10, '×', product) }),
    calc([99, '×', p, '+', p], 100 * p, equation('(99 + 1)', '×', p, '=', 100 * p)),
    item(pair(`Un rectangle a un périmètre de ${2 * (width + length)} cm et une longueur de ${length} cm. Quelle est sa largeur (en cm) ?`,
      `A rectangle has a perimeter of ${2 * (width + length)} cm and is ${length} cm long. How wide is it (in cm)?`),
    width, equation(2 * (width + length), '÷', 2, '−', length, '=', width)),
    item(pair(`On répartit ${total} objets entre ${divisor} élèves. Combien chacun reçoit-il au maximum si tous en reçoivent autant ?`,
      `${total} objects are shared equally among ${divisor} pupils. What is the greatest number each can get?`),
    quotient, equation(total, '=', divisor, '×', quotient, '+', remainder)),
    item(pair(`Quel est le plus petit multiple de ${p} strictement supérieur à ${multipleBase} ?`,
      `What is the smallest multiple of ${p} strictly greater than ${multipleBase}?`), multipleBase + p,
    equation(multipleBase, '+', p, '=', multipleBase + p)),
    item(pair(`Une cuve reçoit ${rate} L par minute et perd ${flow} L par minute. De combien de litres le volume augmente-t-il en ${minutes} min ?`,
      `A tank gains ${rate} litres a minute and loses ${flow} litres a minute. How many litres are added overall in ${minutes} minutes?`),
    (rate - flow) * minutes, equation('(', rate, '−', flow, ')', '×', minutes, '=', (rate - flow) * minutes)),
    item(pair(`Sur ${percentTotal} cubes, 25 % sont verts. Combien sont d’une autre couleur ?`,
      `25% of ${percentTotal} cubes are green. How many are a different colour?`), percentTotal * 3 / 4,
    equation(percentTotal, '−', percentTotal / 4, '=', percentTotal * 3 / 4)),
    item(pair(`Une machine ajoute ${b} à un nombre, puis multiplie le résultat par ${p}. Elle affiche ${(n + b) * p}. Quel nombre est entré ?`,
      `A machine adds ${b} to a number, then multiplies the result by ${p}. It shows ${(n + b) * p}. What number went in?`),
    n, equation((n + b) * p, '÷', p, '−', b, '=', n)),
    item(pair(`Il y a ${boxes} boîtes de 12 objets. On donne le quart du total, puis ${subset} objets. Combien en reste-t-il ?`,
      `There are ${boxes} boxes of 12 objects. One quarter of the total is given away, then another ${subset} objects. How many remain?`),
    inventory * 3 / 4 - subset, equation(inventory, '−', inventory / 4, '−', subset, '=', inventory * 3 / 4 - subset)),
    item(pair(`Combien valent en livres ${left} pièces de 20 p et ${right} pièces de 10 p ?`,
      `What are ${left} twenty-pence coins and ${right} ten-pence coins worth altogether in pounds?`),
    (left * 20 + right * 10) / 100, equation(left, '×', 20, '+', right, '×', 10, '=', left * 20 + right * 10, 'p')),
  ];
}

const challengeBank = [
  item(pair('Un article coûte 84 £ après une réduction de 30 %. Quel était son prix (en livres) ?',
    'An item costs £84 after a 30% reduction. What was its original price (in pounds)?'), 120,
  pair('70 % vaut 84. Donc 10 % vaut 12 et 100 % vaut 120.',
    '70% is 84. So 10% is 12 and 100% is 120.')),
  item(pair('On utilise les 2/5 d’un ruban, puis le tiers de ce qui reste. Il reste 24 cm. Quelle était sa longueur (en cm) ?',
    'Two fifths of a ribbon are used, then a third of what is left. 24 cm remain. What was its original length (in cm)?'), 60,
  pair('Il reste 2/3 de 3/5, soit 2/5 du total. Un cinquième vaut 12 cm.',
    'Two thirds of three fifths is two fifths of the whole. One fifth is 12 cm.')),
  item(pair('Les billes rouges et bleues sont dans le rapport 3 : 5. On ajoute 12 rouges et les deux couleurs deviennent aussi nombreuses. Combien de billes y avait-il au départ ?',
    'Red and blue marbles are in the ratio 3 : 5. After adding 12 red marbles, the colours have equal totals. How many marbles were there at first?'), 48,
  pair('Deux parts valent 12. Il y avait huit parts de 6 billes.', 'Two parts are 12. There were eight parts of 6 marbles.')),
  item(pair('Quel est le plus petit entier strictement supérieur à 100 qui laisse un reste de 2 quand on le divise par 5 ou par 6 ?',
    'What is the smallest whole number greater than 100 that leaves a remainder of 2 when divided by either 5 or 6?'), 122,
  pair('Enlève 2 pour obtenir un multiple de 30. Le premier qui convient est 120.',
    'Subtract 2 to get a multiple of 30. The first that works is 120.')),
  calc([48, '×', 125], 6000, same('48 ÷ 8 × 1 000 = 6 000')),
  item(pair('Un train parcourt 18 km en 12 min à vitesse constante. Combien de kilomètres parcourt-il en 50 min ?',
    'A train travels 18 km in 12 min at a steady speed. How many kilometres does it travel in 50 min?'), 75,
  pair('En 2 min, le train parcourt 3 km. En 50 min, c’est 25 fois cette distance.', 'It covers 3 km in 2 minutes. In 50 minutes it travels 25 times as far.')),
  item(pair('La moyenne de quatre nombres est 36. La moyenne de trois d’entre eux est 30. Quel est le quatrième nombre ?',
    'The mean of four numbers is 36. The mean of three of them is 30. What is the fourth number?'), 54, same('4 × 36 − 3 × 30 = 54')),
  item(pair('Un prix de 150 £ augmente de 20 %, puis baisse de 20 %. Quel est le prix final (en livres) ?',
    'A price of £150 rises by 20%, then falls by 20%. What is the final price (in pounds)?'), 144,
  pair('La hausse vaut 30 £. La baisse vaut 20 % de 180 £, soit 36 £.', 'The increase is £30. The decrease is 20% of £180, which is £36.')),
  item(pair('Un rectangle de 54 cm de périmètre est deux fois plus long que large. Quelle est son aire (en cm²) ?',
    'A rectangle has a perimeter of 54 cm. Its length is twice its width. What is its area (in cm²)?'), 162,
  pair('Le demi-périmètre de 27 cm fait trois largeurs. Les côtés mesurent 9 cm et 18 cm.',
    'The half-perimeter of 27 cm is three widths. The sides measure 9 cm and 18 cm.')),
  item(pair('Deux entiers consécutifs ont une somme de 41. Quel est leur produit ?',
    'Two consecutive whole numbers add to 41. What is their product?'), 420, same('20 + 21 = 41 · 20 × 21 = 420')),
  item(pair('Entre 1 et 60 inclus, combien de nombres sont multiples de 4 ou de 6 (ou des deux) ?',
    'From 1 to 60 inclusive, how many numbers are multiples of 4 or 6 (or both)?'), 20,
  pair('Il y en a 15 pour 4 et 10 pour 6. Les cinq multiples de 12 sont comptés deux fois.', 'There are 15 for 4 and 10 for 6. The five multiples of 12 are counted twice.')),
  item(pair('3 stylos et 2 carnets coûtent 14 £. 3 stylos et 5 carnets coûtent 26 £. Quel est le prix de 2 stylos (en livres) ?',
    '3 pens and 2 notebooks cost £14. 3 pens and 5 notebooks cost £26. What is the price of 2 pens (in pounds)?'), 4,
  pair('Les trois carnets en plus coûtent 12 £, soit 4 £ chacun. Trois stylos coûtent donc 6 £.',
    'Three extra notebooks cost £12, or £4 each. Three pens therefore cost £6.')),
  item(pair('Une boîte est remplie aux 3/8. Il faut encore 35 cubes pour la remplir. Combien contient-elle pleine ?',
    'A box is three eighths full. It needs another 35 cubes to fill it. How many cubes does it hold?'), 56,
  pair('Les cinq huitièmes manquants valent 35, donc un huitième vaut 7.',
    'The missing five eighths are 35, so one eighth is 7.')),
  calc([1.25, '×', 3.2], 4, equation(3.2, '÷', 4, '×', 5, '=', 4)),
  item(pair('Le premier bus part à 8 h 00. Il en part un toutes les 12 min et un tram toutes les 18 min, dès 8 h 00 aussi. À quelle heure partent-ils ensemble pour la première fois après 8 h 00 ?',
    'A bus leaves every 12 minutes and a tram every 18 minutes, both starting at 8:00. When do they first leave together after 8:00?'), 516,
  pair('Le premier multiple commun positif de 12 et 18 est 36.', 'The first positive common multiple of 12 and 18 is 36.'), { time: true }),
  item(pair('Un nombre est augmenté de sa moitié, puis de son quart. On obtient 84. Quel était ce nombre ?',
    'A number is increased by half of itself, then by a quarter of the original number. The result is 84. What was the number?'), 48,
  pair('Sept quarts du nombre valent 84. Un quart vaut 12.', 'Seven quarters of the number make 84. One quarter is 12.')),
];

function reasoningVariants() {
  const part = random(9, 18);
  const a = random(4, 8);
  const b = random(2, 5);
  const count = random(11, 24);
  const originalPrice = 20 * random(5, 11);
  const afterDiscount = originalPrice * 0.8;
  const multiple = 6 * random(15, 23);
  const quotient = random(8, 15);
  return [
    item(pair(`Après une réduction de 20 %, un article coûte ${afterDiscount} £. Quel était son prix (en livres) ?`,
      `After a 20% discount, an item costs £${afterDiscount}. What was its original price (in pounds)?`),
    originalPrice, equation(afterDiscount, '÷', 4, '×', 5, '=', originalPrice)),
    item(pair(`Les autocollants bleus et verts sont dans le rapport 4 : 7. Il y a ${3 * part} verts de plus que de bleus. Combien y en a-t-il au total ?`,
      `Blue and green stickers are in the ratio 4 : 7. There are ${3 * part} more green than blue. How many are there altogether?`),
    11 * part, equation(3 * part, '÷', 3, '×', 11, '=', 11 * part)),
    calc([count * 4, '×', 25, '−', count * 2, '×', 50], 0,
      equation(count, '×', 100, '−', count, '×', 100, '=', 0)),
    item(pair(`Un nombre donne ${a * b * quotient} après avoir été multiplié par ${a}, puis par ${b}. Quel résultat donne-t-il si on le multiplie seulement par ${a + b} ?`,
      `A number gives ${a * b * quotient} after being multiplied by ${a} and then by ${b}. What is the result if you multiply it by ${a + b} instead?`),
    quotient * (a + b), equation(a * b * quotient, '÷', a * b, '=', quotient, '·', quotient, '×', a + b, '=', quotient * (a + b))),
    item(pair(`Sur une première liste, on compte les multiples de 2 de 1 à ${multiple}. Sur une deuxième, les multiples de 3 sur le même intervalle. Combien de nombres figurent une seule fois ?`,
      `One list contains the multiples of 2 from 1 to ${multiple}. Another contains the multiples of 3 in the same range. How many numbers appear exactly once?`),
    multiple / 2, equation(multiple / 2, '+', multiple / 3, '−', 2, '×', multiple / 6, '=', multiple / 2)),
    calc([a + 96, '×', b, '−', a - 4, '×', b], 100 * b,
      equation('(', a + 96, '−', a - 4, ')', '×', b, '=', 100 * b)),
  ];
}

export function raceQuestions(mode) {
  return mode === 'plus'
    ? shuffle([...shuffle(challengeBank).slice(0, 8), ...shuffle(reasoningVariants()).slice(0, 4)])
    : cm2();
}

export function formattedAnswer(question, language) {
  if (question.time) {
    const hour = Math.floor(question.answer / 60);
    const minute = String(question.answer % 60).padStart(2, '0');
    return hour + (language === 'fr' ? ' h ' : ':') + minute;
  }
  if (question.fraction) return question.fraction.shaded + '/' + question.fraction.total;
  return format(question.answer, language);
}

export function matchesAnswer(question, entry, language) {
  const input = entry.trim();
  if (question.time) {
    const match = input.match(/^(\d{1,2})\s*[:h]\s*([0-5]\d)$/i);
    return Boolean(match && Number(match[1]) * 60 + Number(match[2]) === question.answer);
  }
  if (question.fraction) {
    const match = input.match(/^(\d+)\s*\/\s*(\d+)$/);
    return Boolean(match && Number(match[2]) > 0 &&
      Number(match[1]) * question.fraction.total === Number(match[2]) * question.fraction.shaded);
  }
  // Accept either decimal separator. A comma in English means thousands only when grouped.
  const value = /^[+-]?\d+,\d{1,2}$/.test(input) ? Number(input.replace(',', '.')) : parseNumber(input, language);
  return value !== null && Math.abs(value - question.answer) < 1e-8;
}
