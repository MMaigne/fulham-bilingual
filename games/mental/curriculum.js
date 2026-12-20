// Fulham Bilingual annual mental maths progression (Reception–Year 6, FR/EN).
// Each row links a period objective to one or more exercise templates.
// The two tracks follow the school’s age bands, with separate FR/EN expectations where they differ.
// R codes are reviews in the source, or a review sampled from a prior objective.
const B = 'bonds:10';
const A = 'facts:10';
const F = 'facts:20';
const T = 'tables:1,2,3,4,5,6,7,8,9,10';
const D = 'double:1-10 half:1-10';
const P = 'powers:1-3';
const U = 'adjust:101:3:1,10,100';
const N = 'nextTen:99';
const H = 'adjust:11:2:1,2,10';
const C = 'comp:99:9:plus';
const CE1_COMPENSATION = 'comp:999:9,19,29:plus comp:999:9:minus';
const X = 'frac:4';

export const plan = [
  [ // Reception / MS
    [
      ['M11a', 'subitise:3'],
      ['M12a', 'steps:6:1 upDown:5:1 count:3'],
      ['M13a', 'visualBond:2,3 visualWhole:2,3'],
    ],
    [
      ['M21a', 'subitise:5 visualBond:4'],
      ['M22a', 'steps:10:1 upDown:9:1,-1'],
      ['M23a', 'visualWhole:3,4,5'],
    ],
    [
      ['M31a', 'visualBond:3,4,5 visualTake:5 subitise:5'],
      ['M32a', 'steps:12:1 count:12'],
      ['M33a', 'visualWhole:6 visualBond:6 visualSwap:6'],
    ],
    [
      ['M41a', 'visualBond:5 visualTake:5', 'en'],
      ['M42a', 'steps:20:1:12', 'en'],
      ['M43a', 'visualDouble:3 visualBond:7,8', 'en'],
      ['R41', 'subitise:5 visualBond:4,5', 'fr'],
      ['R42', 'steps:12:1 upDown:10:1,-1 count:6', 'fr'],
      ['R43', 'visualWhole:3,4,5,6 visualBond:3,4,5,6', 'fr'],
    ],
    [
      ['M51a', 'visualBond:6,7,8,9,10 visualDouble:5 visualTake:10', 'en'],
      ['M52a', 'steps:25:1:18', 'en'],
      ['M53a', 'share:10 parity:10 compareDots:10', 'en'],
      ['R51', 'subitise:5 visualBond:4,5', 'fr'],
      ['R52', 'steps:12:1 upDown:10:1,-1 count:6', 'fr'],
      ['R53', 'visualWhole:3,4,5,6 visualBond:3,4,5,6', 'fr'],
    ],
    [
      ['M61a', 'visualBond:2,3,4,5,10 visualDouble:5', 'en'],
      ['R61', 'subitise:5 visualBond:4,5', 'fr'],
      ['M62a', 'count:6 numberWord:6'],
      ['M62b', 'steps:25:1:18', 'en'],
      ['M63a', 'visualWhole:3,4,5,6 visualTake:6'],
      ['M63b', 'compareDots:10 visualBond:7,8,9,10', 'en'],
    ],
  ],
  [ // Year 1 / GS
    [
      ['M11a', 'visualBond:3,4,5,6,7,8,9,10'],
      ['M12a', 'upDown:19:1,-1 steps:20:1'],
      ['M13a', 'visualWhole:5,6,7,8,9,10 visualBond:5,6,7,8,9,10 steps:20:1'],
    ],
    [
      ['M21a', 'visualBond:10 visualDouble:5'],
      ['M21b', 'visualTake:10', 'en'],
      ['M22a', 'steps:30:1'],
      ['M22b', 'upDown:29:1,-1:21', 'en'],
      ['M23a', 'facts:10 addLess:10:10 subSmall:10:9 zero:10', 'en'],
      ['R23', 'visualBond:3,4,5,6,7,8,9,10 steps:20:1', 'fr'],
    ],
    [
      ['M31a', F, 'en'],
      ['M32a', 'steps:20:2:1:oddEven steps:10:-1:1'],
      ['M32b', 'steps:100:2,5,10', 'en'],
      ['M33a', 'bridge:20', 'en'],
      ['R31', 'visualBond:3,4,5,6,7,8,9,10 visualDouble:5', 'fr'],
      ['R33', 'visualBond:3,4,5,6,7,8,9,10 visualWhole:5,6,7,8,9,10', 'fr'],
    ],
    [
      ['M41a', 'double:1-10 facts:20', 'en'],
      ['M42a', 'steps:100:5,10,-5,-10', 'en'],
      ['M43a', 'nearDouble:9 missing:20', 'en'],
      ['R41', 'visualBond:3,4,5,6,7,8,9,10 visualDouble:5', 'fr'],
      ['R42', 'steps:30:1 upDown:29:1,-1 steps:20:2:1:oddEven steps:10:-1:1', 'fr'],
      ['R43', 'visualWhole:5,6,7,8,9,10 visualBond:3,4,5,6,7,8,9,10', 'fr'],
    ],
    [
      ['M51a', 'half:1-5 bonds:20', 'en'],
      ['M52a', 'upDown:99:1,-1 steps:100:1', 'en'],
      ['M53a', 'bridge:20 visualBond:10 inverse:20 missing:20', 'en'],
      ['R51', 'visualBond:3,4,5,6,7,8,9,10 visualDouble:5', 'fr'],
      ['R52', 'steps:30:1 upDown:29:1,-1 steps:20:2:1:oddEven steps:10:-1:1', 'fr'],
      ['R53', 'visualWhole:5,6,7,8,9,10 visualBond:3,4,5,6,7,8,9,10', 'fr'],
    ],
    [
      ['M61a', 'visualBond:3,4,5,6,7,8,9,10'],
      ['M61b', F, 'en'],
      ['M62a', 'steps:30:1'],
      ['M62b', 'steps:100:1 steps:100:2,5,10', 'en'],
      ['M63a', 'addLess:20:20 subSmall:20:19 zero:20 bridge:20 missing:20 inverse:20', 'en'],
      ['R63', 'visualWhole:5,6,7,8,9,10 visualBond:3,4,5,6,7,8,9,10', 'fr'],
    ],
  ],
  [ // Year 2 / CP
    [
      ['M11a', B + ' ' + A],
      ['M12a', H],
      ['M13a', N + ' bridge:20'],
      ['M13b', 'relatedAdd:99 missing:20', 'en'],
    ],
    [
      ['M21a', D],
      ['M21b', 'bonds:20 tables:2,10', 'en'],
      ['M22a', 'adjust:1:2:20,30,40,50,60,70,80,90 steps:100:2,10'],
      ['M23a', 'addLess:99:9 bridge:99 ' + C],
    ],
    [
      ['M31a', F],
      ['M31b', F + ' tables:2,10', 'en'],
      ['M32a', 'adjust:11:2:1,2,3,4,5,6,7,8,9,10,20,30,40'],
      ['M33a', C + ' addPair:99'],
      ['M33b', 'tripleAdd', 'en'],
    ],
    [
      ['M41a', 'tables:2,5,10 parity:99', 'en'],
      ['M42a', 'steps:99:3,5,10,-10:0', 'en'],
      ['M43a', 'half:1-10'],
      ['M43b', 'subtractPair:99 inverse:99', 'en'],
      ['R41', F + ' ' + D, 'fr'],
      ['R42', H + ' steps:100:2,10 ' + N, 'fr'],
    ],
    [
      ['M51a', F + ' ' + D],
      ['M51b', 'relatedAdd:99', 'en'],
      ['M51c', 'double:20,30,40,50 half:20,30,40,50', 'fr'],
      ['M52a', N + ' ' + H],
      ['M53a', 'subtractTen:90', 'fr'],
      ['M53b', 'missing:20 addPair:99 numberBondStrategy'],
      ['M53c', 'fractionOf:2,4', 'en'],
    ],
    [
      ['M61a', F + ' ' + D],
      ['M61b', 'tables:2,5,10 bonds:20', 'en'],
      ['M62a', H],
      ['M62b', 'steps:100:2,3,5,10', 'en'],
      ['M63a', 'addLess:99:9 bridge:99 ' + C + ' addPair:99 ' + N],
      ['M63b', 'subtractPair:99 relatedAdd:99 fractionOf:2,3,4', 'en'],
    ],
  ],
  [ // Year 3 / CE1
    [
      ['M11a', F + ' ' + D + ' tables:2,5,10'],
      ['M12a', U + ',200,300'],
      ['M13a', N + ' addPair:99'],
    ],
    [
      ['M21a', 'tables:3'],
      ['M21b', 'double:1-15 half:1-15', 'fr'],
      ['M22a', 'powers:1-1 steps:1000:50,100:0:from'],
      ['M23a', CE1_COMPENSATION],
    ],
    [
      ['M31a', 'tables:4 scaledDouble:2,4'],
      ['M31b', 'double:20,25,30,35,40,45,50 half:20,25,30,35,40,45,50', 'fr'],
      ['M32a', 'steps:100:4 adjust:101:3:10,20,30,100,200,300'],
      ['M33a', 'subSmall:999:8 half:1-25'],
      ['M33b', 'addPair:999 subtractPair:999', 'en'],
    ],
    [
      ['M41a', 'tables:8 scaledDouble:2,4,8'],
      ['M41b', 'double:100,150,200,250,300,500 half:100,150,200,250,300,500', 'fr'],
      ['M42a', 'steps:1000:8,50,100 derived:1:1'],
      ['M43a', 'distribute:19'],
      ['M43b', 'fractionOf:2,3,4,8 derived:1:1', 'en'],
    ],
    [
      ['R51', 'tables:3,4,8 ' + F + ' ' + D, 'en'],
      ['M51a', 'tables:0,1,6,7,9 steps:100:25:0:from ' + T, 'fr'],
      ['M52a', 'derived:1:1 powers:1-1'],
      ['M53a', 'comp:999:9,19,29 addPair:999 subtractPair:999 double:1-50 half:1-50'],
    ],
    [
      ['M61a', F + ' tables:3,4,8'],
      ['M61b', T, 'fr'],
      ['M62a', U + ' steps:1000:4,8,50,100 powers:1-1'],
      ['M63a', CE1_COMPENSATION + ' subSmall:999:8 half:1-50 distribute:19 inverse:99'],
      ['M63b', 'fractionOf:3,4,8 addPair:999 subtractPair:999', 'en'],
    ],
  ],
  [ // Year 4 / CE2
    [
      ['M11a', F + ' ' + T],
      ['M11b', 'double:1-20 half:1-20', 'fr'],
      ['M12a', 'powers:1-2 adjust:1010:4:1000'],
      ['M13a', 'comp:999:8,9,18,19,28,29,38,39:plus'],
    ],
    [
      ['M21a', 'tables:6,7,9 ' + T],
      ['M21b', 'double:20,25,30,35,40,45,50,60,75 half:20,25,30,35,40,45,50,60,75', 'fr'],
      ['M22a', 'steps:100:6,7,9 steps:10000:1000:0:from', 'en'],
      ['R22', 'powers:1-2 adjust:1010:4:1000', 'fr'],
      ['M23a', 'comp:999:9,19,29,39:minus scaledDouble:4,8 addPair:999 subtractPair:999'],
    ],
    [
      ['M31a', 'tables:11,12:12', 'en'],
      ['M31b', 'double:100,150,200,250,300,400,500,600 half:100,150,200,250,300,400,500,600', 'fr'],
      ['M32a', 'steps:250:25:0:from zeroProduct:99', 'en'],
      ['R32', 'powers:1-2 adjust:1010:4:1000', 'fr'],
      ['M33a', 'scaledProduct:1'],
    ],
    [
      ['M41a', 'tables:1,2,3,4,5,6,7,8,9,10,11,12:12', 'en'],
      ['M41b', 'steps:100:25:0:from factors:60', 'fr'],
      ['M42a', 'derived:1:2'],
      ['M42b', 'factors:24,36,48,60,72 multiple', 'en'],
      ['M43a', 'distribute:99'],
      ['M43b', 'regroup derived:1:2', 'en'],
      ['M43c', 'fractionOf:2,3,4,5', 'fr'],
    ],
    [
      ['M51a', F + ' ' + T],
      ['M51b', 'tables:11,12:12', 'en'],
      ['M52a', 'decimalShift:1:2:divide:2 place:2:0,1', 'en'],
      ['R52', 'powers:1-2 adjust:1010:4:1000 derived:1:2', 'fr'],
      ['M53a', 'comp:999:8,9,18,19,28,29,38,39 scaledDouble:4,8 estimate:sum:999 distribute:99'],
      ['M53b', 'fractionOf:4,5,8 decimalBond', 'en'],
    ],
    [
      ['M61a', F + ' ' + T],
      ['M61b', 'tables:1,2,3,4,5,6,7,8,9,10,11,12:12', 'en'],
      ['M62a', 'powers:1-2 adjust:1010:4:1000'],
      ['M62b', 'steps:100:6,7,9,25 steps:10000:1000:0:from', 'en'],
      ['M63a', 'comp:999:8,9,18,19,28,29,38,39 distribute:99'],
      ['M63b', 'regroup factors:24,36,48,60,72 zeroProduct:99 fractionOf:4,5,8 decimalBond', 'en'],
    ],
  ],
  [ // Year 5 / CM1
    [
      ['M11a', F + ' ' + T + ' ' + D + ' frac:relations'],
      ['M12a', P + ' place:0:0,1,2'],
      ['M13a', 'comp:999:19,29,49,99 estimate:sum:999 addPair:999 subtractPair:999'],
      ['M13b', 'bigAdjust:4,5 timesFive:0:5', 'en'],
    ],
    [
      ['M21a', X],
      ['M22a', 'place:2:0,1,2,3,4 decimalShift:1:1'],
      ['M23a', 'scaledProduct:1,2 fractionOf:2,3,4,5 decimalBond'],
    ],
    [
      ['M31a', T + ' derived:1:3'],
      ['M32a', 'bigAdjust:5,6'],
      ['M32b', 'decimalShift:2:3', 'en'],
      ['M33a', 'scaledDouble:4,8 regroup distribute:49 divide48:4,8'],
    ],
    [
      ['M41a', 'frac:relations ' + X],
      ['M42a', 'place:3:0,1,2,3 derived:1:3', 'en'],
      ['R42', 'bigAdjust:5,6 place:2:0,1,2,3,4 decimalShift:1:1', 'fr'],
      ['M43a', 'timesFive:0:5,50 distribute:99 decimalPair:2 fractionOf:4,5,8'],
    ],
    [
      ['M51a', 'percent:equivalent prime:19 factors:24,36,48,60 squares', 'en'],
      ['R51', T + ' ' + D + ' ' + X, 'fr'],
      ['M52a', 'bigAdjust:5,6 place:2:0,1,2,3,4'],
      ['M53a', 'comp:999:19,29,49,99 divide48:4,8 distribute:99 strategy:5'],
      ['M54a', 'elapsed:cross convertUnit:length,mass:decimal', 'fr'],
      ['M53b', 'decimalBond decimalPair:2', 'en'],
    ],
    [
      ['M61a', T + ' ' + D + ' ' + X],
      ['M62a', P + ' decimalShift:1:1'],
      ['M62b', 'decimalShift:2:3', 'en'],
      ['M63a', 'comp:999:19,29,49,99 scaledDouble:4,8 timesFive:0:5,50 distribute:99 decimalPair:2 fractionOf:3,4,5,8'],
      ['M64a', 'elapsed:cross convertUnit:length,mass,volume:decimal'],
      ['M63b', 'bigAdjust:5,6 derived:1:3 percent:amount', 'en'],
    ],
  ],
  [ // Year 6 / CM2. Mental fluency, number sense, measures and short problems.
    [
      ['M11a', 'factors:36,42,48,54,56,63,72,81 oddHalf frac:4'],
      ['M12a', 'decimalFraction:10,100:1-99 decimalOrder:2'],
      ['M12b', 'decimalLine:1 decimalSequence:1'],
      ['M13a', 'decimalInteger comp:999:29,49,99 scaledProduct:2 decimalPair:2 timesFive:0:5,50'],
      ['M14a', 'elapsed:within convertUnit:length:whole'],
      ['M15a', 'moneyChange:several fractionOf:3,4,5 proportional:scale'],
    ],
    [
      ['M21a', 'frac:4 oddHalf divisionRemainder:one,two'],
      ['M21b', 'percent:equivalent:10,25,50,75', 'en'],
      ['M22a', 'decimalFraction:10,100:11-499 decimalShift:1:2:both:2'],
      ['M22b', 'decimalLine:1,2 decimalOrder:2 decimalSequence:1,2'],
      ['M23a', 'decimalPair:2:sum distribute:69 comp:999:29,49,99 timesTwentyFive:8,12,16 regroup'],
      ['M24a', 'elapsed:cross convertUnit:length,volume:decimal'],
      ['M25a', 'moneyChange:several proportional:combine fractionOf:4,5,6,8'],
    ],
    [
      ['M31a', 'multiple factors:36,48,60,72 divisionRemainder:one,two frac:8 fractionSum:same'],
      ['M31b', 'prime:29', 'en'],
      ['M32a', 'largePlace:7 decimalFraction:100,1000:101-999 decimalOrder:3'],
      ['M32b', 'decimalLine:2,3 decimalSequence:2'],
      ['M33a', 'scaledProduct:1,2:both decimalDouble divide48:4,8 timesTwentyFive:8,12,16'],
      ['M34a', 'elapsed:cross convertUnit:mass,volume:decimal rectangle:perimeter'],
      ['M35a', 'moneyChange:several proportional:scale fractionOf:3,4,5,8'],
    ],
    [
      ['M41a', 'factors:48,60,72,84,96 divisionRemainder:two frac:relations fractionSum:same'],
      ['M42a', 'largePlace:8 decimalFraction:100,1000:101-3299 decimalShift:1:3:both:3'],
      ['M42b', 'decimalLine:2,3 decimalOrder:3 decimalSequence:2,3'],
      ['M43a', 'timesFive:1:5,50 regroup derivedDecimal divide48:4,8'],
      ['M44a', 'elapsed:long rectangle:area,perimeter convertUnit:length,mass,volume:decimal'],
      ['M45a', 'proportional:combine fractionOf:3,5,8 moneyChange:several'],
      ['M45b', 'percent:amount:10,25,50', 'en'],
    ],
    [
      ['M51a', 'factors:48,60,72,84,96 divisionRemainder:two frac:8 fractionSum:equivalent'],
      ['M52a', 'largePlace:9 decimalShift:2:3:both:3 estimate:product:99'],
      ['M52b', 'decimalLine:2,3 decimalOrder:3 decimalSequence:2,3'],
      ['M53a', 'timesFive:2:5,50 timesTwentyFive:12,16,24 regroup comp:9999:48,49,98,99'],
      ['M54a', 'elapsed:long rectangle:area,perimeter convertUnit:length,mass,volume:decimal'],
      ['M55a', 'proportional:combine fractionOf:4,5,8 moneyChange:several'],
      ['M55b', 'percent:amount:10,20,25,50,75', 'en'],
    ],
    [
      ['M61a', 'divisionRemainder:one,two factors:48,60,72,84,96 frac:8 fractionSum:equivalent'],
      ['M62a', 'largePlace:9 decimalFraction:100,1000:101-3299 decimalShift:1:3:both:3'],
      ['M62b', 'decimalLine:1,2,3 decimalOrder:3 decimalSequence:1,2,3'],
      ['M63a', 'timesFive:1:5,50 timesTwentyFive:12,16,24 regroup derivedDecimal estimate:product:99'],
      ['M64a', 'elapsed:long rectangle:area,perimeter convertUnit:length,mass,volume:decimal'],
      ['M65a', 'proportional:combine fractionOf:3,4,5,8 moneyChange:several'],
      ['M65b', 'percent:amount:10,20,25,50,75', 'en'],
    ],
  ],
];

export function objectivesFor(level, period, track) {
  return plan[level][period - 1].filter(([, , only]) => !only || only === track).map(([code, templates]) => ({
    code,
    category: Number(code[2]),
    templates: templates.split(' '),
  }));
}
