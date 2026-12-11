const clean = value => Number(value.toFixed(8));
export const pair = (fr, en) => ({ fr, en });
const formatters = {
  fr: new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 8 }),
  en: new Intl.NumberFormat('en-GB', { maximumFractionDigits: 8 }),
};
export const format = (value, language) => typeof value === 'number' ? formatters[language].format(value) : value;
const both = render => pair(render('fr'), render('en'));
const show = value => both(language => format(value, language));
const equation = (...parts) => both(language => parts.map(value => format(value, language)).join(' '));
const rand = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const pick = values => values[rand(0, values.length - 1)];
const numbers = raw => raw.split(',').map(Number);
const from = raw => /^\d+-\d+$/.test(raw) ? rand(...raw.split('-').map(Number)) : pick(numbers(raw));
const sign = () => pick(['+', '−']);
const apply = (a, operator, b) => clean(operator === '+' ? a + b : a - b);

export function shuffle(values) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = rand(0, i);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const calculate = pair('Calcule de tête.', 'Work it out in your head.');
const missingNumber = pair('Trouve le nombre manquant.', 'Find the missing number.');
const chooseGroup = pair('Touche le bon nombre.', 'Tap the correct number.');
const estimatePrompt = pair('Quel est le meilleur ordre de grandeur ?', 'Which is the best estimate?');
const labels = {
  subitise: pair('Quantités au premier coup d’œil', 'Spot quantities at a glance'),
  count: pair('Compter les points', 'Count the dots'),
  numberWord: pair('Quantité et nombre', 'Quantity and number'),
  steps: pair('Suites numériques', 'Counting sequences'),
  upDown: pair('Un de plus ou de moins', 'One more or one less'),
  visualBond: pair('Compléments en images', 'Visual number bonds'),
  visualWhole: pair('Assembler les groupes', 'Put the groups together'),
  visualSwap: pair('Inverser les deux parties', 'Swap the parts'),
  visualTake: pair('Retirer des points', 'Take away dots'),
  visualDouble: pair('Les doubles en images', 'Visual doubles'),
  compareDots: pair('Comparer les quantités', 'Compare quantities'),
  share: pair('Partager équitablement', 'Share equally'),
  parity: pair('Pairs et impairs', 'Odd and even'),
  bonds: pair('Compléments', 'Number bonds'),
  facts: pair('Additions et soustractions', 'Addition and subtraction facts'),
  double: pair('Doubles', 'Doubles'),
  half: pair('Moitiés', 'Halves'),
  adjust: pair('Ajouter ou retirer des unités de numération', 'Add or subtract by place value'),
  nextTen: pair('Dizaine suivante', 'Next multiple of ten'),
  bridge: pair('Passage par la dizaine', 'Bridging through ten'),
  zero: pair('Ajouter ou retirer zéro', 'Add or subtract zero'),
  addLess: pair('Petites additions', 'Small additions'),
  subSmall: pair('Retirer un petit nombre', 'Subtract a small number'),
  comp: pair('Calcul par compensation', 'Compensation'),
  addPair: pair('Additionner deux nombres', 'Add two numbers'),
  subtractPair: pair('Soustraire deux nombres', 'Subtract two numbers'),
  tripleAdd: pair('Additionner trois nombres', 'Add three numbers'),
  tables: pair('Tables et divisions associées', 'Times tables and related divisions'),
  inverse: pair('Vérifier par l’opération inverse', 'Check with the inverse operation'),
  relatedAdd: pair('Faits additifs dérivés', 'Derived addition facts'),
  subtractTen: pair('Retirer en passant par dix', 'Subtract through ten'),
  missing: pair('Calculs à trou', 'Missing-number calculations'),
  nearDouble: pair('Doubles presque égaux', 'Near doubles'),
  scaledDouble: pair('Doubles successifs', 'Repeated doubling'),
  powers: pair('Entiers et puissances de dix', 'Whole numbers and powers of ten'),
  derived: pair('Produits et quotients dérivés', 'Derived products and quotients'),
  distribute: pair('Décomposer un produit', 'Split a product'),
  zeroProduct: pair('Multiplier ou diviser avec 0 et 1', 'Multiplication and division with 0 and 1'),
  scaledProduct: pair('Multiplier des dizaines, centaines ou milliers', 'Multiply tens, hundreds or thousands'),
  factors: pair('Couples de facteurs', 'Factor pairs'),
  multiple: pair('Multiples', 'Multiples'),
  regroup: pair('Regrouper les facteurs', 'Regroup factors'),
  decimalShift: pair('Décimaux et puissances de dix', 'Decimals and powers of ten'),
  place: pair('Calcul avec la valeur des chiffres', 'Calculate using place value'),
  estimate: pair('Ordres de grandeur', 'Estimation'),
  frac: pair('Fractions usuelles et décimaux', 'Familiar fractions and decimals'),
  bigAdjust: pair('Calculer avec de grands entiers', 'Work with large whole numbers'),
  timesFive: pair('Multiplier par 5 ou 50', 'Multiply by 5 or 50'),
  percent: pair('Pourcentages usuels', 'Familiar percentages'),
  prime: pair('Nombres premiers', 'Prime numbers'),
  squares: pair('Carrés et cubes', 'Squares and cubes'),
  strategy: pair('Choisir une stratégie', 'Choose a strategy'),
  decimalBond: pair('Compléments à 1', 'Bonds to 1'),
  decimalPair: pair('Additions et soustractions décimales', 'Decimal addition and subtraction'),
  oddHalf: pair('Moitiés des nombres impairs', 'Halves of odd numbers'),
  decimalInteger: pair('Combiner décimaux et entiers', 'Combine decimals and whole numbers'),
  decimalDouble: pair('Doubles et moitiés de décimaux', 'Double and halve decimals'),
  divide48: pair('Diviser par 4 ou 8', 'Divide by 4 or 8'),
  derivedDecimal: pair('Faits dérivés avec les décimaux', 'Derived facts with decimals'),
  mixed: pair('Opérations mélangées', 'Mixed operations'),
  numberBondStrategy: pair('Décomposer ou utiliser un fait connu', 'Partition or use a known fact'),
  exactOrEstimate: pair('Calcul exact ou estimation', 'Exact answer or estimate'),
  decimalFraction: pair('Fractions décimales', 'Decimal fractions'),
  decimalOrder: pair('Comparer des décimaux', 'Compare decimals'),
  decimalLine: pair('Droites graduées', 'Number lines'),
  decimalSequence: pair('Suites de décimaux', 'Decimal sequences'),
  largePlace: pair('Valeur des chiffres dans les grands nombres', 'Place value in large numbers'),
  timesTwentyFive: pair('Multiplier par 25', 'Multiply by 25'),
  divisionRemainder: pair('Reste d’une division', 'Remainders'),
  elapsed: pair('Calculer une durée', 'Find elapsed time'),
  convertUnit: pair('Convertir des mesures', 'Convert measurements'),
  rectangle: pair('Aire et périmètre', 'Area and perimeter'),
  moneyChange: pair('Calculer la monnaie à rendre', 'Calculate change'),
  proportional: pair('Proportionnalité', 'Proportional reasoning'),
  fractionOf: pair('Fractions d’une quantité', 'Fractions of quantities'),
  fractionSum: pair('Additionner des fractions', 'Add fractions'),
};
export const labelFor = spec => labels[spec.split(':')[0]];

function task(prompt, display, answer, explanation, extras = {}) {
  return { prompt, display, answer, explanation, ...extras };
}

function operation(a, op, b, answer, explanation, extras) {
  return task(calculate, equation(a, op, b, '=', '?'), answer,
    explanation || equation(a, op, b, '=', answer), extras);
}

function choice(value, label) {
  return { value, label };
}

function dots(groups, style = 'scatter', total = null) {
  return { groups, style, total };
}

function visual(question, groups, style, total) {
  return { ...question, visual: dots(groups, style, total) };
}

function addOrSubtract(a, b, op = sign()) {
  return operation(a, op, b, apply(a, op, b));
}

function decimals(places, min = 1, max = 99) {
  return clean(rand(min, max) / 10 ** places);
}

function fraction(denom, numerator = 1) {
  return numerator + '/' + denom;
}

const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
const composites = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28];
const even = choice('even', pair('Pair', 'Even'));
const odd = choice('odd', pair('Impair', 'Odd'));
const currencies = {
  fr: new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }),
  en: new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }),
};
const units = {
  length: [['m', 'cm', 100], ['km', 'm', 1000]],
  mass: [['kg', 'g', 1000]],
  volume: [['L', 'cL', 100], ['L', 'mL', 1000]],
};
const largePlaces = [
  pair('milliers', 'thousands'),
  pair('dizaines de milliers', 'ten thousands'),
  pair('centaines de milliers', 'hundred thousands'),
  pair('millions', 'millions'),
  pair('dizaines de millions', 'ten millions'),
  pair('centaines de millions', 'hundred millions'),
];

const templates = {
  subitise(max) {
    const n = rand(1, +max);
    return visual(task(pair('Combien de points vois-tu d’un coup ?', 'How many dots can you see at a glance?'),
      null, n, show(n)), [n], 'scatter');
  },
  count(max) {
    const n = rand(1, +max);
    return visual(task(pair('Combien y a-t-il de points ?', 'How many dots are there?'),
      null, n, show(n)), [n], 'scatter');
  },
  numberWord(max) {
    const n = rand(1, +max);
    const words = pair(['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six'],
      ['zero', 'one', 'two', 'three', 'four', 'five', 'six']);
    return visual(task(pair('Dis le nombre, puis touche son chiffre.', 'Say the number, then tap its numeral.'),
      null, n, pair(words.fr[n] + ' → ' + n, words.en[n] + ' → ' + n)), [n], 'scatter');
  },
  steps(max, sizes, floor = '1', alignment) {
    const step = from(sizes);
    const distance = Math.abs(step);
    const min = +floor;
    const upper = +max;
    const length = upper - min >= 2 * distance ? 3 : 2;
    const run = (length - 1) * distance;
    const lastStart = Math.max(min, upper - run);
    const aligned = alignment === 'from' || (min === 0 && [3, 5].includes(step));
    const start = alignment === 'oddEven'
      ? rand(1, 2)
      : aligned ? min + rand(0, Math.floor((lastStart - min) / distance)) * distance
        : rand(min, lastStart);
    const base = step > 0 ? start : start + run;
    const runValues = Array.from({ length }, (_, i) => base + i * step);
    const missing = length - 1;
    return task(pair('Dis la suite et trouve le nombre suivant.', 'Say the sequence and find the next number.'),
      equation(...runValues.slice(0, missing).flatMap(n => [n, '·']), '?'),
      runValues[missing], equation(...runValues.flatMap((n, i) => i ? ['·', n] : [n])));
  },
  upDown(max, deltas, min = '1') {
    const delta = from(deltas);
    const n = rand(+min, +max);
    const prompt = delta > 0 ? pair('Quel nombre vient juste après ?', 'Which number comes just after?')
      : pair('Quel nombre vient juste avant ?', 'Which number comes just before?');
    return task(prompt, show(n), n + delta, equation(n, delta > 0 ? '+' : '−', 1, '=', n + delta));
  },
  visualBond(targets) {
    const total = from(targets);
    const shown = rand(1, total - 1);
    const answer = total - shown;
    return visual(task(pair('Combien de points manquent ?', 'How many dots are missing?'),
      equation(shown, '+', '?', '=', total), answer, equation(shown, '+', answer, '=', total)),
    [shown], 'frame', total);
  },
  visualWhole(targets) {
    const total = from(targets);
    const a = rand(1, total - 1);
    return visual(task(pair('Combien de points en tout ?', 'How many dots altogether?'),
      null, total, equation(a, '+', total - a, '=', total)), [a, total - a], 'groups');
  },
  visualSwap(max) {
    const a = rand(1, +max - 1);
    const b = +max - a;
    return visual(task(pair('Inverse les groupes. Combien en tout ?', 'Swap the groups. How many altogether?'),
      equation(b, '+', a, '=', '?'), +max, equation(a, '+', b, '=', b, '+', a, '=', +max)), [a, b], 'groups');
  },
  visualTake(max) {
    const total = rand(2, +max);
    const removed = rand(1, total - 1);
    return visual(task(pair('Combien de points restent ?', 'How many dots are left?'),
      equation(total, '−', removed, '=', '?'), total - removed, equation(total, '−', removed, '=', total - removed)),
    [total - removed, removed], 'crossed', total);
  },
  visualDouble(max) {
    const n = rand(1, +max);
    return visual(task(pair('Combien de points dans les deux groupes ?', 'How many dots in both groups?'),
      null, n * 2, equation(n, '+', n, '=', n * 2)), [n, n], 'groups');
  },
  compareDots(max) {
    const a = rand(1, +max - 1);
    const b = rand(a + 1, +max);
    return visual(task(pair('Quel groupe a le plus de points ?', 'Which group has more dots?'),
      null, b, equation(b, '>', a), { options: [choice(a), choice(b)] }), shuffle([a, b]), 'groups');
  },
  share(max) {
    const part = rand(1, +max / 2);
    return visual(task(pair('Partage ces points entre deux personnes. Combien chacun ?', 'Share the dots between two people. How many each?'),
      null, part, equation(part, '+', part, '=', 2 * part)), [2 * part], 'scatter');
  },
  parity(max) {
    const n = rand(2, +max);
    const answer = n % 2 ? odd : even;
    return task(pair('Pair ou impair ?', 'Even or odd?'), show(n), answer.value, answer.label,
      { options: [even, odd], visual: +max <= 10 ? dots([n]) : null });
  },
  bonds(total) {
    const a = rand(1, +total - 1);
    return task(missingNumber, equation(a, '+', '?', '=', +total), +total - a,
      equation(+total, '−', a, '=', +total - a));
  },
  facts(limit) {
    const total = rand(2, +limit);
    const a = rand(Math.max(1, total - 10), Math.min(total - 1, 10));
    const b = total - a;
    return Math.random() < 0.5
      ? operation(a, '+', b, total)
      : operation(total, '−', a, b, equation(a, '+', b, '=', total));
  },
  double(range) {
    const n = from(range);
    return task(pair('Quel est le double ?', 'What is double?'), show(n), n * 2, equation(n, '+', n, '=', n * 2));
  },
  half(range) {
    const n = from(range);
    return task(pair('Quelle est la moitié ?', 'What is half?'), show(n * 2), n, equation(n, '+', n, '=', n * 2));
  },
  adjust(min, digits, amounts) {
    const delta = from(amounts);
    const n = rand(+min, 10 ** Number(digits) - 1);
    return addOrSubtract(n, delta, n < delta ? '+' : sign());
  },
  nextTen(max) {
    const n = rand(1, Math.floor(+max / 10)) * 10 + rand(1, 9);
    const next = Math.ceil(n / 10) * 10;
    return task(pair('Combien manque-t-il pour atteindre la dizaine suivante ?', 'How much more to reach the next multiple of ten?'),
      show(n), next - n, equation(n, '+', next - n, '=', next));
  },
  bridge(max) {
    const ones = rand(3, 9);
    const a = +max <= 20 ? ones : 10 * rand(0, 8) + ones;
    const gap = 10 - ones;
    const b = rand(gap + 1, 8);
    return operation(a, '+', b, a + b, equation(a, '+', gap, '+', b - gap, '=', a + b));
  },
  zero(max) {
    return addOrSubtract(rand(1, +max), 0);
  },
  addLess(max, limit) {
    const a = rand(1, +max - 1);
    const b = rand(1, Math.min(+limit - 1, +max - a));
    return addOrSubtract(a, b, '+');
  },
  subSmall(max, limit) {
    const a = rand(+max > 20 ? 10 : 2, +max);
    return addOrSubtract(a, rand(1, Math.min(+limit, a)), '−');
  },
  comp(max, amounts, direction = 'both') {
    const delta = from(amounts);
    const op = direction === 'plus' ? '+' : direction === 'minus' ? '−' : sign();
    const a = rand(Math.max(21, delta + 1), +max);
    const rounded = Math.ceil(delta / 10) * 10;
    return operation(a, op, delta, apply(a, op, delta),
      equation(a, op, rounded, op === '+' ? '−' : '+', rounded - delta, '=', apply(a, op, delta)));
  },
  addPair(max) {
    const n = +max > 99 ? 100 : 10;
    const a = rand(n, +max);
    const b = rand(10, +max > 99 ? 399 : 99);
    const unit = b % 10;
    return operation(a, '+', b, a + b, equation(a, '+', b - unit, '+', unit, '=', a + b));
  },
  subtractPair(max) {
    const a = rand(+max > 99 ? 100 : 20, +max);
    const b = rand(10, Math.min(a - 1, +max > 99 ? 399 : 99));
    const unit = b % 10;
    return operation(a, '−', b, a - b, equation(a, '−', b - unit, '−', unit, '=', a - b));
  },
  tripleAdd() {
    const a = rand(1, 9);
    const b = rand(1, 9);
    const answer = 10 + b;
    return task(calculate, equation(a, '+', b, '+', 10 - a, '=', '?'), answer, equation(10, '+', b, '=', answer));
  },
  tables(tables, to = '10') {
    const factor = from(tables);
    const other = rand(1, +to);
    return factor && Math.random() < 0.45
      ? operation(factor * other, '÷', factor, other, equation(factor, '×', other, '=', factor * other))
      : operation(...(Math.random() < 0.5 ? [factor, '×', other] : [other, '×', factor]), factor * other);
  },
  inverse(max) {
    const a = rand(1, +max - 1);
    const b = rand(1, Math.min(+max - a, +max > 99 ? 50 : 20));
    return task(pair('Complète pour vérifier la soustraction.', 'Fill the gap to check the subtraction.'),
      equation(a + b, '−', b, '=', a, '·', a, '+', '?', '=', a + b), b, equation(a, '+', b, '=', a + b));
  },
  relatedAdd(max) {
    const a = rand(1, Math.floor(+max / 10) - 1);
    const b = rand(1, Math.floor(+max / 10) - a);
    return task(pair('Utilise le premier calcul.', 'Use the first calculation.'),
      equation(a, '+', b, '=', a + b, '·', a * 10, '+', b * 10, '=', '?'),
      (a + b) * 10, equation('(', a, '+', b, ')', '×', 10, '=', (a + b) * 10));
  },
  subtractTen(max) {
    const target = rand(1, +max / 10) * 10;
    const n = rand(1, 9);
    return operation(target, '−', n, target - n, equation(target, '−', 10, '+', 10 - n, '=', target - n));
  },
  missing(max) {
    const total = rand(3, +max);
    const a = rand(1, total - 1);
    return task(missingNumber, equation('?', '+', a, '=', total), total - a,
      equation(total, '−', a, '=', total - a));
  },
  nearDouble(max) {
    const a = rand(1, +max);
    return operation(a, '+', a + 1, 2 * a + 1, equation(a, '+', a, '+', 1, '=', 2 * a + 1));
  },
  scaledDouble(raw) {
    const factor = from(raw);
    const a = rand(3, 20);
    const steps = [];
    for (let multiplier = 2; multiplier <= factor; multiplier *= 2) steps.push(a * multiplier);
    return operation(a, '×', factor, a * factor, equation(a, ...steps.flatMap(n => ['→', n])));
  },
  powers(range, direction) {
    const power = 10 ** from(range);
    const a = rand(2, 99);
    return direction === 'both' && Math.random() < 0.5
      ? operation(a * power, '÷', power, a)
      : operation(a, '×', power, a * power);
  },
  derived(min, max) {
    const a = rand(2, 9);
    const b = rand(2, 9);
    const scale = 10 ** rand(+min, +max);
    return Math.random() < 0.5
      ? task(pair('Utilise le produit connu.', 'Use the known product.'),
        equation(a, '×', b, '=', a * b, '·', a * scale, '×', b, '=', '?'),
        a * b * scale, equation(a * b, '×', scale, '=', a * b * scale))
      : task(pair('Utilise le quotient connu.', 'Use the known quotient.'),
        equation(a * b, '÷', b, '=', a, '·', a * b * scale, '÷', b, '=', '?'),
        a * scale, equation(a, '×', scale, '=', a * scale));
  },
  distribute(max, min = '11') {
    const a = rand(+min, +max);
    const b = rand(2, 9);
    const ones = a % 10;
    return operation(a, '×', b, a * b, equation('(', a - ones, '×', b, ')', '+', '(', ones, '×', b, ')', '=', a * b));
  },
  zeroProduct(max) {
    const a = rand(2, +max);
    const mode = rand(0, 2);
    if (mode === 0) return operation(a, '×', 0, 0);
    return operation(a, mode === 1 ? '×' : '÷', 1, a);
  },
  scaledProduct(raw, bothFactors) {
    const a = rand(2, 9) * (bothFactors ? 10 ** from(raw) : 1);
    const b = rand(2, 9) * 10 ** from(raw);
    return operation(a, '×', b, a * b);
  },
  factors(totals) {
    const total = from(totals);
    const valid = Array.from({ length: total - 1 }, (_, i) => i + 2).filter(n => total % n === 0 && n < total);
    const a = pick(valid);
    return task(pair('Complète le couple de facteurs.', 'Complete the factor pair.'),
      equation(a, '×', '?', '=', total), total / a, equation(total, '÷', a, '=', total / a));
  },
  multiple() {
    const factor = rand(3, 9);
    const other = rand(3, 10);
    const answer = factor * other;
    return task(pair('Touche un multiple de ce nombre.', 'Tap a multiple of this number.'), show(factor),
      answer, equation(factor, '×', other, '=', answer),
      { options: [choice(answer), choice(answer - 1), choice(answer + 1)] });
  },
  regroup() {
    const [a, b] = pick([[2, 5], [4, 25], [2, 50]]);
    const middle = rand(3, 12);
    return task(calculate, equation(a, '×', middle, '×', b, '=', '?'), a * b * middle,
      equation('(', a, '×', b, ')', '×', middle, '=', a * b * middle));
  },
  decimalShift(min, max, direction, precision = '3') {
    const exponent = rand(+min, +max);
    const multiply = direction === 'multiply' || (direction !== 'divide' && Math.random() < 0.5);
    const a = decimals(multiply ? rand(1, +precision) : rand(0, +precision - exponent), 11, 999);
    const power = 10 ** exponent;
    const answer = clean(multiply ? a * power : a / power);
    const reverse = clean(multiply ? a / power : a * power);
    return operation(a, multiply ? '×' : '÷', power, answer, undefined, { reverse });
  },
  place(places, exponents) {
    const index = from(exponents);
    const op = sign();
    const change = rand(1, 4);
    const decimalPlaces = Number(places);
    const right = 10 ** (index - decimalPlaces);
    const digit = op === '+' ? rand(0, 9 - change) : rand(change, 9);
    const n = clean(rand(1, 9) * 10 * right + digit * right + rand(0, 10 ** index - 1) / 10 ** decimalPlaces);
    return addOrSubtract(n, clean(change * right), op);
  },
  estimate(kind, limit) {
    const sum = kind === 'sum';
    const step = +limit < 100 ? 10 : +limit < 1000 ? 100 : 1000;
    const a = rand(step, +limit - step);
    const b = sum ? rand(step, +limit - step) : rand(2, 9);
    const first = Math.round(a / step) * step;
    const second = sum ? Math.round(b / step) * step : b;
    const answer = sum ? first + second : first * second;
    const difference = step * (sum ? 3 : b * 2);
    const far = Math.max(0, answer - difference);
    return task(estimatePrompt, equation(a, sum ? '+' : '×', b, '≈', '?'), answer,
      equation(first, sum ? '+' : '×', second, '=', answer),
      { options: [choice(answer), choice(far), choice(answer + difference)] });
  },
  frac(mode, denominators, scales = '1') {
    const denominator = mode === 'relations' ? pick([4, 8])
      : from(denominators ?? (mode === '8' ? '2,4,5,8,10' : '2,4,5,10'));
    const numerator = rand(1, denominator - 1);
    if (mode === 'relations') {
      return task(pair('Complète avec la fraction équivalente.', 'Choose the equivalent fraction.'),
        equation(fraction(denominator, numerator), '=', '?'), fraction(2 * denominator, 2 * numerator),
        equation(fraction(denominator, numerator), '=', fraction(2 * denominator, 2 * numerator)),
        { options: [choice(fraction(2 * denominator, 2 * numerator)), choice(fraction(2 * denominator, numerator)),
          choice(fraction(2 * denominator, 2 * numerator + 1))] });
    }
    const scale = from(scales);
    const written = fraction(denominator * scale, numerator * scale);
    const answer = clean(numerator / denominator);
    const steps = scale === 1 ? [written, '=', answer] : [written, '=', fraction(denominator, numerator), '=', answer];
    return task(pair('Écris cette fraction en décimal.', 'Write this fraction as a decimal.'),
      show(written), answer, equation(...steps));
  },
  bigAdjust(digits) {
    const a = rand(12, 89) * 10 ** (from(digits) - 2) + rand(11, 89);
    const change = rand(1, 8) * 10 ** rand(1, 4);
    return addOrSubtract(a, change, a < change ? '+' : sign());
  },
  timesFive(places, factors) {
    const a = +places ? decimals(+places, 12, 120) : rand(7, 99);
    const b = from(factors);
    const subtotal = clean(a * b * 2);
    return operation(a, '×', b, clean(a * b), equation(a, '×', b * 2, '=', subtotal, '·', subtotal, '÷', 2, '=', clean(a * b)));
  },
  percent(mode, selection = '10,20,25,50,75', scales = '1') {
    const eligible = numbers(selection);
    const [p, d, label] = pick([[10, 10, '1/10'], [20, 5, '1/5'], [25, 4, '1/4'], [50, 2, '1/2'], [75, 4, '3/4']]
      .filter(([percent]) => eligible.includes(percent)));
    const n = p === 75 ? 3 : 1;
    if (mode === 'equivalent') {
      const decimal = Math.random() < 0.5;
      const scale = from(scales);
      const value = decimal ? clean(p / 100) : fraction(d * scale, n * scale);
      return task(pair('Trouve le pourcentage équivalent. Saisis le nombre.', 'Find the equivalent percentage. Enter the number.'),
        equation(value, '=', '? %'), p, equation(label, '=', clean(p / 100), '=', p + ' %'));
    }
    const amount = d * rand(5, 30);
    return task(calculate, pair(p + ' % de ' + format(amount, 'fr'), p + '% of ' + format(amount, 'en')),
      amount / d * n, equation('(', amount, '÷', d, ')', '×', n, '=', amount / d * n));
  },
  prime(max) {
    const p = pick(primes.filter(n => n <= +max));
    return task(pair('Quel nombre est premier ?', 'Which number is prime?'), null, p,
      pair(p + ' a exactement deux diviseurs : 1 et lui-même.', p + ' has exactly two factors: 1 and itself.'),
      { options: [choice(p), ...shuffle(composites.filter(n => n <= +max)).slice(0, 2).map(n => choice(n))] });
  },
  squares() {
    const cube = Math.random() < 0.5;
    const a = rand(2, cube ? 5 : 12);
    const answer = a ** (cube ? 3 : 2);
    return task(calculate, equation(a + (cube ? '³' : '²'), '=', '?'), answer,
      cube ? equation(a, '×', a, '×', a, '=', answer) : equation(a, '×', a, '=', answer));
  },
  strategy(level) {
    const variant = rand(0, +level === 6 ? 3 : 2);
    const a = rand(18, 89);
    const cases = [
      [equation(a, '+', 19), equation(a, '+', 20, '−', 1), equation(a, '+', 20, '+', 1), equation(a, '+', 10, '−', 1)],
      [equation(a, '×', 8), equation(a, '×', 2, '×', 2, '×', 2), equation(a, '×', 4, '×', 4), equation(a, '×', 2, '×', 2)],
      [equation(a, '×', 5), equation(a, '×', 10, '÷', 2), equation(a, '×', 10, '×', 2), equation(a, '÷', 10, '×', 2)],
      [equation(a * 8, '÷', 8), equation(a * 8, '÷', 2, '÷', 2, '÷', 2), equation(a * 8, '÷', 2, '÷', 2), equation(a * 8, '÷', 4, '÷', 4)],
    ];
    const [display, answer, wrong1, wrong2] = cases[variant];
    return task(pair('Quelle stratégie donne le même résultat ?', 'Which strategy gives the same result?'),
      display, 'a', answer, { options: [choice('a', answer), choice('b', wrong1), choice('c', wrong2)] });
  },
  decimalBond() {
    const a = decimals(2, 10, 90);
    return task(missingNumber, equation(a, '+', '?', '=', 1), clean(1 - a), equation(1, '−', a, '=', clean(1 - a)));
  },
  decimalPair(places, sum, min = '11', max = '99') {
    const a = decimals(+places, +min, +max);
    const b = decimals(+places, +min, +max);
    return sum || Math.random() < 0.5 ? addOrSubtract(a, b, '+')
      : addOrSubtract(Math.max(a, b), Math.min(a, b), '−');
  },
  oddHalf() {
    const n = 2 * rand(0, 7) + 1;
    return task(pair('Quelle est la moitié ?', 'What is half?'), show(n), n / 2, equation(n, '÷', 2, '=', n / 2));
  },
  decimalInteger() {
    const b = rand(1, 9);
    const op = sign();
    const ones = op === '−' ? rand(b, 9) : rand(0, 9);
    const a = clean(10 * rand(1, 8) + ones + decimals(rand(1, 2), 1, 9));
    return addOrSubtract(a, b, op);
  },
  decimalDouble() {
    const a = decimals(rand(1, 2), 1, 99);
    return Math.random() < 0.5 ? operation(a, '×', 2, clean(a * 2)) : operation(clean(a * 2), '÷', 2, a);
  },
  divide48(raw) {
    const a = rand(5, 36);
    const factor = from(raw);
    const halving = factor === 8 ? [a * 8, '→', a * 4, '→', a * 2, '→', a] : [a * 4, '→', a * 2, '→', a];
    return operation(a * factor, '÷', factor, a, equation(...halving));
  },
  derivedDecimal() {
    const a = rand(2, 9);
    const b = rand(2, 9);
    const divisor = pick([10, 100]);
    return task(pair('Utilise le produit connu.', 'Use the known product.'),
      equation(a, '×', b, '=', a * b, '·', clean(a / divisor), '×', b, '=', '?'),
      clean(a * b / divisor), equation(a * b, '÷', divisor, '=', clean(a * b / divisor)));
  },
  mixed(size) {
    const a = size === 'large' ? rand(11, 99) * 100 : rand(5, 29);
    const b = rand(3, 12);
    const c = rand(2, 8);
    const d = size === 'large' ? rand(1, 9) * 10 : rand(1, 5);
    const answer = a + b * c - d;
    return task(calculate, equation(a, '+', b, '×', c, '−', d, '=', '?'), answer,
      equation(a, '+', b * c, '−', d, '=', answer));
  },
  numberBondStrategy() {
    const first = rand(12, 35);
    const second = rand(21, 38);
    const tens = Math.floor(second / 10) * 10;
    const ones = second % 10;
    const answer = equation(first, '+', tens, '+', ones);
    return task(pair('Comment peux-tu décomposer le deuxième nombre ?', 'How could you split the second number?'),
      equation(first, '+', second), 'a', equation(first, '+', tens, '+', ones, '=', first + second),
      { options: [choice('a', answer), choice('b', equation(first, '+', tens, '−', ones + 1)),
        choice('c', equation(first, '+', tens + 10, '+', ones))] });
  },
  exactOrEstimate() {
    const exact = Math.random() < 0.5;
    const options = [choice('exact', pair('Un calcul exact', 'An exact calculation')),
      choice('estimate', pair('Un ordre de grandeur', 'An estimate'))];
    if (exact) {
      const pupils = rand(3, 8);
      const share = rand(4, 18);
      const total = pupils * share;
      const prompt = pair(`Tu partages £${total} entre ${pupils} élèves. Comment trouver le montant exact pour chacun ?`,
        `You share £${total} between ${pupils} pupils. How do you find the exact amount for each pupil?`);
      return task(prompt, null, 'exact', equation(total, '÷', pupils, '=', share), { options });
    }
    const firstCeiling = rand(2, 7) * 10;
    const secondCeiling = rand(2, 7) * 10;
    const first = clean(firstCeiling - rand(5, 499) / 100);
    const second = clean(secondCeiling - rand(5, 499) / 100);
    const upperBound = firstCeiling + secondCeiling;
    const budget = upperBound + rand(1, 3) * 10;
    const prompt = pair(`Deux achats coûtent £${format(first, 'fr')} et £${format(second, 'fr')}. Comment savoir rapidement si £${budget} suffisent ?`,
      `Two items cost £${format(first, 'en')} and £${format(second, 'en')}. How can you quickly tell if £${budget} is enough?`);
    const explanation = equation(first, '<', firstCeiling, '·', second, '<', secondCeiling, '·', firstCeiling, '+', secondCeiling, '=', upperBound, '<', budget);
    return task(prompt, null, 'estimate', explanation, { options });
  },
  decimalFraction(denominators, range) {
    const denominator = from(denominators);
    const numerator = from(range);
    const answer = numerator / denominator;
    return task(pair('Écris cette fraction en nombre décimal.', 'Write this fraction as a decimal.'),
      show(fraction(denominator, numerator)), answer, equation(numerator, '÷', denominator, '=', answer));
  },
  decimalOrder(places) {
    const scale = 10 ** +places;
    const lowDigits = scale / 10;
    const base = rand(1, 8) * scale + rand(2, 8) * lowDigits;
    const ordered = [(base - rand(1, lowDigits - 1)) / scale, base / scale, (base + rand(1, lowDigits - 1)) / scale];
    const largest = Math.random() < 0.5;
    const answer = ordered[largest ? 2 : 0];
    const prompt = largest ? pair('Quel nombre est le plus grand ?', 'Which number is greatest?')
      : pair('Quel nombre est le plus petit ?', 'Which number is smallest?');
    const explanation = both(language => {
      const formatter = new Intl.NumberFormat(language === 'fr' ? 'fr-FR' : 'en-GB', { minimumFractionDigits: +places });
      return ordered.map(value => formatter.format(value)).join(' < ');
    });
    return task(prompt, null, answer, explanation, { options: ordered.map(value => choice(value)) });
  },
  decimalLine(places) {
    const scale = 10 ** from(places);
    const start = rand(0, 3 * scale);
    const step = pick([1, 2, 5]);
    const intervals = pick([4, 5]);
    const marker = rand(1, intervals - 1);
    const first = start / scale;
    const last = (start + step * intervals) / scale;
    const answer = (start + step * marker) / scale;
    const explanation = both(language => {
      const interval = format(step / scale, language);
      const calculation = equation(first, '+', marker, '×', step / scale, '=', answer)[language];
      return language === 'fr' ? `Chaque intervalle vaut ${interval}. ${calculation}.`
        : `Each interval is worth ${interval}. ${calculation}.`;
    });
    return task(pair('Quel nombre correspond au point A ?', 'What number is at point A?'), null, answer,
      explanation, { numberLine: { first, last, intervals, marker } });
  },
  decimalSequence(places) {
    const scale = 10 ** from(places);
    const step = rand(1, 9);
    const op = sign();
    const direction = op === '+' ? 1 : -1;
    const start = rand(1, 5 * scale) + (direction < 0 ? 3 * step : 0);
    const [a, b, c, answer] = Array.from({ length: 4 }, (_, i) => (start + i * direction * step) / scale);
    return task(pair('Prolonge la suite en gardant le même écart.', 'Continue the sequence with the same step.'),
      equation(a, '→', b, '→', c, '→', '?'), answer, equation(c, op, step / scale, '=', answer));
  },
  largePlace(digits) {
    const exponent = rand(3, +digits - 1);
    const number = rand(10 ** (+digits - 1), 10 ** +digits - 1);
    const digit = Math.floor(number / 10 ** exponent) % 10;
    const place = largePlaces[exponent - 3];
    return task(pair(`Quel est le chiffre des ${place.fr} ?`, `What digit is in the ${place.en} place?`),
      show(number), digit, equation(digit, '×', 10 ** exponent, '=', digit * 10 ** exponent));
  },
  timesTwentyFive(factors) {
    const a = from(factors);
    const answer = a * 25;
    const groups = a / 4;
    return operation(a, '×', 25, answer, equation(groups, '×', '(', 4, '×', 25, ')', '=', groups, '×', 100, '=', answer));
  },
  divisionRemainder(sizes) {
    const twoDigits = pick(sizes.split(',')) === 'two';
    const divisor = twoDigits ? pick([11, 12, 15, 20, 25]) : rand(3, 9);
    const quotient = rand(3, 10);
    const remainder = rand(0, divisor - 1);
    const dividend = divisor * quotient + remainder;
    return task(pair('Quel est le reste de cette division ?', 'What is the remainder of this division?'),
      equation(dividend, '÷', divisor), remainder,
      equation(dividend, '=', '(', divisor, '×', quotient, ')', '+', remainder));
  },
  elapsed(kind) {
    const start = 60 * rand(8, 15) + 5 * rand(1, kind === 'within' ? 8 : 11);
    const toNextHour = 60 - start % 60;
    const afterHour = kind === 'long' ? rand(12, 24) * 5 : rand(1, 6) * 5;
    const answer = kind === 'within' ? 5 * rand(1, toNextHour / 5 - 1) : toNextHour + afterHour;
    const at = (time, language) => {
      const hour = String(Math.floor(time / 60));
      const minute = String(time % 60).padStart(2, '0');
      return language === 'fr' ? hour + ' h ' + minute : hour + ':' + minute;
    };
    const prompt = both(language => language === 'fr'
      ? `Combien de minutes s’écoulent entre ${at(start, language)} et ${at(start + answer, language)} ?`
      : `How many minutes pass between ${at(start, language)} and ${at(start + answer, language)}?`);
    const calculation = kind === 'within'
      ? equation((start + answer) % 60, '−', start % 60, '=', answer, 'min')
      : equation(toNextHour, '+', afterHour, '=', answer, 'min');
    return task(prompt, null, answer, calculation);
  },
  convertUnit(kinds, precision) {
    const [large, small, factor] = pick(units[pick(kinds.split(','))]);
    const amount = precision === 'whole' ? rand(2, 9) : pick([1.25, 1.5, 1.75, 2.4, 3.05, 4.2, 5.75]);
    const equivalent = clean(amount * factor);
    const reverse = Math.random() < 0.5;
    const [start, fromUnit, answer, toUnit, op] = reverse ? [equivalent, small, amount, large, '÷']
      : [amount, large, equivalent, small, '×'];
    return task(pair('Complète la conversion.', 'Complete the conversion.'),
      equation(start, fromUnit, '=', '?', toUnit), answer,
      equation(1, large, '=', factor, small, '·', start, op, factor, '=', answer, toUnit));
  },
  rectangle(kinds) {
    const area = pick(kinds.split(',')) === 'area';
    const length = rand(6, 14);
    const width = rand(3, length - 1);
    const prompt = area ? pair('Quelle est l’aire du rectangle, en cm² ?', 'What is the area of the rectangle, in cm²?')
      : pair('Quel est le périmètre du rectangle, en cm ?', 'What is the perimeter of the rectangle, in cm?');
    const answer = area ? length * width : 2 * (length + width);
    const dimensions = both(language => language === 'fr' ? `Longueur ${length} cm · Largeur ${width} cm`
      : `Length ${length} cm · Width ${width} cm`);
    const calculation = area ? equation(length, '×', width, '=', answer, 'cm²')
      : equation(2, '×', '(', length, '+', width, ')', '=', answer, 'cm');
    return task(prompt, dimensions, answer, calculation);
  },
  moneyChange(kind) {
    const quantity = kind === 'several' ? rand(2, 4) : 1;
    const price = rand(5, 19) * 25;
    const bill = kind === 'several' ? (price * quantity < 1000 ? 1000 : 2000) : 500;
    const answer = (bill - quantity * price) / 100;
    const money = (pence, language) => currencies[language].format(pence / 100);
    const prompt = both(language => {
      const unit = language === 'fr' ? `un carnet coûte ${money(price, language)}` : `one notebook costs ${money(price, language)}`;
      const items = quantity === 1 ? pair('un carnet', 'one notebook') : pair(quantity + ' carnets', quantity + ' notebooks');
      return language === 'fr' ? `À la papeterie, ${unit}. Tu achètes ${items.fr} et tu paies avec ${money(bill, language)}. Combien d’euros te rend-on ?`
        : `At the shop, ${unit}. You buy ${items.en} and pay with ${money(bill, language)}. How many pounds do you get back?`;
    });
    const calculation = both(language => `${money(bill, language)} − ${money(price * quantity, language)} = ${money(bill - price * quantity, language)}`);
    const explanation = quantity === 1 ? calculation : both(language => `${quantity} × ${money(price, language)} = ${money(price * quantity, language)}. ${calculation[language]}.`);
    return task(prompt, null, answer, explanation);
  },
  proportional(kind) {
    const flour = 50 * rand(2, 6);
    const copies = rand(2, 4);
    const combine = kind === 'combine';
    const group = rand(2, 5) * (combine ? 2 : 1);
    const target = group * copies + (combine ? group / 2 : 0);
    const answer = flour * copies + (combine ? flour / 2 : 0);
    const prompt = pair(
      `Il faut ${flour} g de farine pour ${group} portions. Combien de grammes faut-il pour ${target} portions ?`,
      `You need ${flour} g of flour for ${group} portions. How many grams do you need for ${target} portions?`);
    const calculation = combine
      ? equation(copies, '×', flour, '+', flour / 2, '=', answer, 'g')
      : equation(copies, '×', flour, '=', answer, 'g');
    const explanation = combine ? both(language => {
      const split = equation(target, '=', copies, '×', group, '+', group / 2)[language];
      return language === 'fr' ? `${split}. Pour une demi-recette, prends la moitié de la farine. ${calculation.fr}.`
        : `${split}. Use half the flour for half a batch. ${calculation.en}.`;
    }) : calculation;
    return task(prompt, null, answer, explanation);
  },
  fractionOf(denominators) {
    const denominator = from(denominators);
    const numerator = rand(1, denominator - 1);
    const onePart = rand(2, 12) * pick([1, 10]);
    const total = denominator * onePart;
    const written = fraction(denominator, numerator);
    const answer = numerator * onePart;
    const prompt = pair('Quel est le résultat, en grammes ?', 'What is the result in grams?');
    return task(prompt, pair(`${written} de ${total} g`, `${written} of ${total} g`), answer,
      equation(total, '÷', denominator, '=', onePart, 'g', '·', onePart, '×', numerator, '=', answer, 'g'));
  },
  fractionSum(kind) {
    const denominator = pick([3, 4, 5, 6, 8, 10]);
    const scale = kind === 'equivalent' ? 2 : 1;
    const common = denominator * scale;
    const a = rand(1, denominator - 1);
    const b = rand(1, common - 1);
    const answer = a * scale + b;
    const first = fraction(denominator, a);
    const second = fraction(common, b);
    const result = fraction(common, answer);
    const explanation = scale === 1 ? equation(first, '+', second, '=', result)
      : equation(first, '=', fraction(common, a * scale), '·', fraction(common, a * scale), '+', second, '=', result);
    const prompt = pair('Trouve le numérateur manquant.', 'Find the missing numerator.');
    return task(prompt, equation(first, '+', second, '=', '?/' + common), answer, explanation);
  },
};

export function makeQuestion(spec) {
  const [name, ...args] = spec.split(':');
  const question = templates[name](...args);
  return { ...question, label: labels[name], template: name };
}

export function makeOptions(question, count) {
  if (question.options) return shuffle(question.options);
  const answer = question.answer;
  const scale = Number.isInteger(answer) ? 1 : 10 ** -(String(answer).split('.')[1]?.length ?? 1);
  const offsets = shuffle([-3, -2, -1, 1, 2, 3, 4, 5]);
  const values = offsets
    .map(offset => clean(answer + offset * scale))
    .filter(value => value >= 0);
  return shuffle([answer, ...values.slice(0, count - 1)]).map(value => choice(value));
}

export function optionLabel(question, value, language) {
  return question.options?.find(option => option.value === value)?.label?.[language] ?? format(value, language);
}

export function parseNumber(input, language) {
  const compact = input.trim().replace(/[\s\u00a0\u202f]/g, '').replace('−', '-');
  if (language === 'en' && /^[+-]?[1-9]\d{0,2}(?:,\d{3})+(?:\.\d+)?$/.test(compact)) {
    return Number(compact.replaceAll(',', ''));
  }
  const number = /^(?=.*\d)[+-]?\d*(?:[.,]\d*)?$/.test(compact) ? Number(compact.replace(',', '.')) : NaN;
  return Number.isFinite(number) ? number : null;
}
