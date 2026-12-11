import { element } from '../../lib/ui.js';
import { bilingual as b } from './content.js';

const captions = {
  absorb: b('L’eau pénètre dans le matériau.', 'Water soaks into the material.'),
  repel: b('L’eau reste à la surface.', 'Water stays on the surface.'),
  clear: b('On voit l’objet derrière le matériau.', 'The object is visible through the material.'),
  opaque: b('Le matériau masque l’objet.', 'The material hides the object.'),
  flex: b('La bande se plie.', 'The strip bends.'),
  rigid: b('La bande reste rigide dans cet essai.', 'The strip stays rigid in this test.'),
  green: b('Observation finale : une pousse verte.', 'Final observation: a green shoot.'),
  pale: b('Observation finale : une pousse pâle.', 'Final observation: a pale shoot.'),
  seed: b('Observation finale : la graine n’a pas germé.', 'Final observation: the seed has not germinated.'),
  attract: b('Les deux éléments se rapprochent.', 'The two items move together.'),
  repelMagnet: b('Les deux aimants s’éloignent.', 'The two magnets move apart.'),
  still: b('L’objet reste en place.', 'The object stays in place.'),
};

const phaseNames = [
  b('Nouvelle Lune', 'New Moon'), b('Premier croissant', 'Waxing crescent'), b('Premier quartier', 'First quarter'), b('Gibbeuse croissante', 'Waxing gibbous'),
  b('Pleine Lune', 'Full Moon'), b('Gibbeuse décroissante', 'Waning gibbous'), b('Dernier quartier', 'Last quarter'), b('Dernier croissant', 'Waning crescent'),
];
let audioContext;

function listen(frequency, amplitude) {
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    audioContext ??= new Audio();
    const context = audioContext;
    context.resume().then(() => {
      const wave = context.createOscillator();
      const gain = context.createGain();
      const start = context.currentTime;
      wave.frequency.value = frequency;
      gain.gain.setValueAtTime(.001, start);
      gain.gain.linearRampToValueAtTime(amplitude, start + .05);
      gain.gain.exponentialRampToValueAtTime(.001, start + .64);
      wave.connect(gain).connect(context.destination);
      wave.start(start);
      wave.stop(start + .66);
    }).catch(() => {});
  } catch {
    // The waveform stays available if the browser blocks audio playback.
  }
}

function canvasFor(width, height) {
  const canvas = element('canvas');
  canvas.width = width * 2;
  canvas.height = height * 2;
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);
  return { canvas, ctx };
}

function circle(ctx, x, y, radius, colour) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = colour;
  ctx.fill();
}

function line(ctx, points, colour, width) {
  ctx.beginPath();
  points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.lineWidth = width;
  ctx.strokeStyle = colour;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function curve(ctx, x, y, strength, direction) {
  ctx.beginPath();
  ctx.moveTo(x, y + 13 * direction);
  ctx.bezierCurveTo(x + 76, y + strength, x + 140, y + strength, x + 220, y + 14 * direction);
  ctx.strokeStyle = '#7564ab';
  ctx.lineWidth = 19;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function droplet(ctx, x, y, size, colour) {
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.bezierCurveTo(x + size * .2, y - size * .4, x + size * .75, y, x + size * .75, y + size * .3);
  ctx.arc(x, y + size * .25, size * .75, 0, Math.PI);
  ctx.bezierCurveTo(x - size * .75, y, x - size * .2, y - size * .4, x, y - size);
  ctx.fillStyle = colour;
  ctx.fill();
}

function plant(ctx, x, result, mature) {
  ctx.fillStyle = '#bf785b';
  ctx.beginPath();
  ctx.moveTo(x - 43, 109);
  ctx.lineTo(x + 43, 109);
  ctx.lineTo(x + 32, 152);
  ctx.lineTo(x - 32, 152);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#704f42';
  ctx.fillRect(x - 45, 106, 90, 12);
  if (!mature || result === 'seed') {
    ctx.fillStyle = '#f2cb9b';
    ctx.beginPath();
    ctx.ellipse(x - 2, 125, 9, 6, -.43, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  const color = result === 'pale' ? '#b6a95b' : '#438456';
  line(ctx, [[x, 108], [x, 50]], color, 5);
  for (const [dx, y, slope] of [[-13, 69, .5], [12, 55, -.5]]) {
    ctx.beginPath();
    ctx.ellipse(x + dx, y, 16, 8, slope, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }
}

function magnetic(ctx, result, poles) {
  const x = result === 'attract' ? 197 : result === 'repel' ? 293 : 245;
  for (const [left, color] of [[42, '#db6571'], [98, '#535aa9']]) {
    ctx.fillStyle = color;
    ctx.fillRect(left, 59, 58, 46);
  }
  if (poles) {
    ctx.fillStyle = result === 'repel' ? '#535aa9' : '#db6571';
    ctx.fillRect(x, 59, 52, 46);
    ctx.fillStyle = result === 'repel' ? '#db6571' : '#535aa9';
    ctx.fillRect(x + 52, 59, 52, 46);
  } else {
    ctx.strokeStyle = '#515968';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.roundRect(x, 70, 54, 27, 11);
    ctx.stroke();
  }
  if (result === 'attract' || result === 'repel') {
    const sign = result === 'attract' ? -1 : 1;
    line(ctx, [[208, 126], [208 + sign * 36, 126]], '#514695', 4);
    line(ctx, [[208 + sign * 27, 118], [208 + sign * 36, 126], [208 + sign * 27, 134]], '#514695', 4);
  }
}

function experiment(model, result, language) {
  const frame = element('figure', 'lab-figure');
  const { canvas, ctx } = canvasFor(420, 174);
  ctx.fillStyle = '#eeedf9';
  ctx.fillRect(0, 0, 420, 174);
  if (model.type === 'water') {
    ctx.fillStyle = '#8584bb';
    ctx.fillRect(80, 91, 260, 28);
    if (result === 'absorb') {
      ctx.fillStyle = '#7fadd2';
      ctx.fillRect(150, 94, 120, 23);
      droplet(ctx, 210, 78, 13, '#5798c9');
    } else if (result === 'repel') {
      for (const [x, s] of [[152, 15], [203, 24], [260, 18]]) droplet(ctx, x, 72, s, '#549ed6');
    } else droplet(ctx, 210, 46, 26, '#549ed6');
  } else if (model.type === 'light') {
    circle(ctx, 210, 86, 28, '#edb752');
    ctx.fillStyle = result === 'clear' ? '#c1e1ea80' : result === 'opaque' ? '#777291' : '#afa8c9';
    ctx.fillRect(140, 42, 140, 88);
  } else if (model.type === 'bend') {
    if (result === 'flex') curve(ctx, 100, 54, 100, 1);
    else line(ctx, [[100, 80], [320, 80]], '#7564ab', 19);
  } else if (model.type === 'garden') {
    plant(ctx, 108, result, false);
    plant(ctx, 312, result, Boolean(result));
    line(ctx, [[172, 80], [246, 80], [230, 68]], '#7772aa', 4);
    line(ctx, [[246, 80], [230, 92]], '#7772aa', 4);
  } else magnetic(ctx, result, model.type === 'poles');
  const caption = model.type === 'poles' && result === 'repel' ? captions.repelMagnet : captions[result];
  frame.append(canvas, element('figcaption', '', caption?.[language] || (language === 'fr' ? 'Observation après ton essai' : 'Observation after your test')));
  return frame;
}

function waveform(values, label, playLabel, color) {
  const card = element('div', 'wave-card');
  const { canvas, ctx } = canvasFor(285, 96);
  const [frequency, amplitude] = values;
  ctx.fillStyle = '#f1f0fa';
  ctx.fillRect(0, 0, 285, 96);
  line(ctx, [[8, 48], [277, 48]], '#c7bfd9', 1);
  let points = [];
  for (let x = 10; x < 275; x += 1) {
    points.push([x, 48 + Math.sin((x - 10) / 265 * .015 * frequency * Math.PI * 2) * amplitude * 190]);
  }
  line(ctx, points, color, 2.4);
  const button = element('button', 'button lab-audio', playLabel);
  button.type = 'button';
  button.addEventListener('click', () => listen(frequency, amplitude));
  card.append(element('p', '', label), canvas, button);
  return card;
}

function waves(model, language, selected, audition) {
  const section = element('div', 'wave-comparison');
  section.append(waveform(model.reference, language === 'fr' ? 'Vibration repère' : 'Reference vibration', language === 'fr' ? 'Écouter le repère' : 'Play reference', '#7452ac'));
  const sample = selected ?? audition;
  if (sample !== null) {
    section.append(waveform(model.values[sample], language === 'fr' ? 'Vibration choisie' : 'Selected vibration', language === 'fr' ? 'Écouter cet essai' : 'Play this sample', '#117a78'));
  }
  return section;
}

function orbitalPosition(index) {
  const angle = Math.PI * index / 4;
  return [218 - Math.cos(angle) * 114, 110 + Math.sin(angle) * 76];
}

function moonDisc(ctx, x, y, radius, index) {
  const theta = index * Math.PI / 4;
  const sunX = Math.sin(theta);
  const sunZ = -Math.cos(theta);
  const pieces = 42;
  for (let row = -pieces; row <= pieces; row++) {
    for (let col = -pieces; col <= pieces; col++) {
      const px = col / pieces;
      const py = row / pieces;
      if (px * px + py * py > 1) continue;
      const depth = Math.sqrt(1 - px * px - py * py);
      ctx.fillStyle = px * sunX + depth * sunZ > 0 ? '#ffeead' : '#444262';
      ctx.fillRect(x + px * radius, y + py * radius, radius / pieces + .15, radius / pieces + .15);
    }
  }
}

function moonView(model, { language, position, reveal, observed, learning, preview, onPosition, onPreview }) {
  const proof = position !== null && (reveal || preview || (observed && position === model.target));
  const section = element('div', 'moon-sim');
  const orbitZone = element('div', 'orbit-zone');
  const { canvas, ctx } = canvasFor(375, 222);
  ctx.fillStyle = '#28244f';
  ctx.fillRect(0, 0, 375, 222);
  ctx.strokeStyle = '#b7b0df';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([4, 5]);
  ctx.beginPath();
  ctx.ellipse(218, 110, 114, 76, 0, 0, 2 * Math.PI);
  ctx.stroke();
  ctx.setLineDash([]);
  circle(ctx, 35, 110, 27, '#ffde8a');
  for (const y of [86, 110, 134]) line(ctx, [[65, y], [91, y]], '#ffde8a', 2);
  circle(ctx, 218, 110, 19, '#78b6e4');
  ctx.font = '12px system-ui';
  ctx.fillStyle = '#f9f4ff';
  ctx.textAlign = 'center';
  ctx.fillText(language === 'fr' ? 'Soleil' : 'Sun', 35, 157);
  ctx.fillText(language === 'fr' ? 'Terre' : 'Earth', 218, 146);
  orbitZone.append(canvas);
  for (let index = 0; index < 8; index++) {
    const [x, y] = orbitalPosition(index);
    const button = element('button', 'orbit-point', index + 1);
    button.type = 'button';
    button.style.left = `${x / 375 * 100}%`;
    button.style.top = `${y / 222 * 100}%`;
    button.dataset.moon = index;
    button.setAttribute('aria-label', `${language === 'fr' ? 'Repère' : 'Marker'} ${index + 1}`);
    button.setAttribute('aria-pressed', String(position === index));
    if (reveal) button.setAttribute('aria-disabled', 'true');
    else button.addEventListener('click', () => onPosition(index));
    orbitZone.append(button);
  }
  const view = element('figure', 'earth-view');
  const sky = canvasFor(168, 168);
  sky.ctx.fillStyle = '#28244f';
  sky.ctx.fillRect(0, 0, 168, 168);
  if (proof) moonDisc(sky.ctx, 84, 84, 55, position);
  else {
    circle(sky.ctx, 84, 84, 55, '#40395e');
    sky.ctx.font = '700 41px system-ui';
    sky.ctx.fillStyle = '#e9dcff';
    sky.ctx.textAlign = 'center';
    sky.ctx.fillText('?', 84, 98);
  }
  const label = proof ? phaseNames[position][language] : language === 'fr' ? 'Vue depuis la Terre' : 'View from Earth';
  view.append(sky.canvas, element('figcaption', '', label));
  section.append(orbitZone, view);
  if (learning && position !== null && !proof) {
    const inspect = element('button', 'button lab-audio', language === 'fr' ? 'Observer depuis la Terre' : 'Look from Earth');
    inspect.type = 'button';
    inspect.addEventListener('click', onPreview);
    section.append(inspect);
  }
  if (!reveal && position !== model.target) {
    section.append(element('p', 'lab-guide', language === 'fr' ? `Pour répondre, place la Lune au repère ${model.target + 1}.` : `To answer, move the Moon to marker ${model.target + 1}.`));
  }
  return section;
}

export function labView(model, settings) {
  if (model.type === 'moon') return moonView(model, settings);
  if (model.type === 'wave') return waves(model, settings.language, settings.selected, settings.audition);
  return experiment(model, model.results[settings.selected], settings.language);
}
