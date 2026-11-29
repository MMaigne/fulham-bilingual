import { dromPaths, metropolitanFit, regionPaths, worldPath } from './geometry.js';
import { rounds } from './data.js?v=2';

const svgNamespace = 'http://www.w3.org/2000/svg';
const colours = [
  '#a1dfc8', '#a7cbed', '#ffda89', '#f8b6a6', '#c7b7eb', '#fac6da', '#fbdd89',
  '#a3ddc5', '#a9cbf1', '#ffc5a2', '#c6bfef', '#f7d38a', '#f4b6c6',
];
const radians = degrees => degrees * Math.PI / 180;
const [p1, p2] = [44, 49].map(radians);
const n = Math.log(Math.cos(p1) / Math.cos(p2)) /
  Math.log(Math.tan(Math.PI / 4 + p2 / 2) / Math.tan(Math.PI / 4 + p1 / 2));
const f = Math.cos(p1) * Math.tan(Math.PI / 4 + p1 / 2) ** n / n;

function metroPoint(lon, lat) {
  const rho = f / Math.tan(Math.PI / 4 + radians(lat) / 2) ** n;
  const theta = n * radians(lon - 3);
  const [scale, dx, dy] = metropolitanFit;
  return [rho * Math.sin(theta) * scale + dx, rho * Math.cos(theta) * scale + dy];
}

function worldPoint(lon, lat) {
  return [(lon + 180) * 1.8 + 6, (82 - lat) * 1.8 + 10];
}

function svgElement(tag, attributes, value) {
  const node = document.createElementNS(svgNamespace, tag);
  for (const [key, content] of Object.entries(attributes)) node.setAttribute(key, content);
  if (value !== undefined) node.textContent = value;
  return node;
}

function mapText(x, y, value, className) {
  return svgElement('text', { x, y, class: className, 'aria-hidden': 'true' }, value);
}

function badge(x, y, number, kind) {
  const marker = svgElement('g', { class: 'map-badge ' + kind, 'aria-hidden': 'true' });
  marker.append(
    svgElement('circle', { cx: x, cy: y, r: kind === 'region-badge' ? 12 : 16 }),
    mapText(x, y, number, 'map-number'),
  );
  return marker;
}

function coastLines(world) {
  const layer = svgElement('g', { class: 'map-grid', 'aria-hidden': 'true' });
  const xStart = world ? 26 : 30;
  const xEnd = world ? 642 : 640;
  const yEnd = world ? 325 : 526;
  for (let y = 55; y < yEnd; y += 64) {
    layer.append(svgElement('path', { d: `M${xStart} ${y}H${xEnd}` }));
  }
  for (let x = 50; x < xEnd; x += 65) {
    layer.append(svgElement('path', { d: `M${x} 16V${yEnd}` }));
  }
  return layer;
}

function addOrientation(svg, language, world) {
  if (!world) {
    svg.append(
      svgElement('path', { d: 'M41 30l-7 16 7-3 7 3z', class: 'map-north', 'aria-hidden': 'true' }),
      mapText(41, 23, 'N', 'map-north-label'),
    );
    return;
  }
  const labels = language === 'fr' ? [
    [-103, 35, 'AMÉRIQUE DU NORD'], [-68, -27, 'AMÉRIQUE DU SUD'],
    [20, 13, 'AFRIQUE'], [18, 53, 'EUROPE'], [100, 45, 'ASIE'],
    [-35, 25, 'ATLANTIQUE'], [87, -18, 'OCÉAN INDIEN'],
  ] : [
    [-103, 35, 'NORTH AMERICA'], [-68, -27, 'SOUTH AMERICA'],
    [20, 13, 'AFRICA'], [18, 53, 'EUROPE'], [100, 45, 'ASIA'],
    [-35, 25, 'ATLANTIC'], [87, -18, 'INDIAN OCEAN'],
  ];
  for (const [lon, lat, label] of labels) svg.append(mapText(...worldPoint(lon, lat), label, 'world-label'));
}

function wireTarget(target, place, number, label, onSelect) {
  target.setAttribute('role', 'button');
  target.setAttribute('tabindex', '0');
  target.setAttribute('aria-label', label);
  target.dataset.place = place.id;
  target.dataset.number = number;
  target.addEventListener('click', event => onSelect(place, event.detail === 0));
  target.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(place, true);
    }
  });
}

function regionShape(place, index, active, colourRegions) {
  return svgElement('path', {
    d: regionPaths[place.id],
    class: active ? 'map-target map-region' : 'map-region',
    fill: colourRegions ? colours[index] : '#d0e9d8',
    'fill-rule': 'evenodd',
  });
}

export function drawMap(svg, round, language, learning, onSelect) {
  const world = round === 'drom';
  const regionsRound = round === 'regions';
  const places = rounds[round].places;
  svg.setAttribute('viewBox', world ? '0 0 660 327' : '0 0 660 545');
  svg.replaceChildren(coastLines(world));
  const targets = new Map();
  const badges = svgElement('g', {});
  const targetLabel = (place, index) => learning ? place[language] :
    (language === 'fr' ? 'Repère ' : 'Marker ') + (index + 1);

  if (world) {
    svg.append(svgElement('path', { d: worldPath, class: 'map-world-land', 'fill-rule': 'evenodd' }));
  } else {
    rounds.regions.places.forEach((place, index) => {
      const shape = regionShape(place, index, regionsRound, regionsRound);
      svg.append(shape);
      if (!regionsRound) return;
      const number = index + 1;
      wireTarget(shape, place, number, targetLabel(place, index), onSelect);
      const marker = badge(...metroPoint(place.lon, place.lat), number, 'region-badge');
      marker.dataset.place = place.id;
      badges.append(marker);
      targets.set(place.id, [shape, marker]);
    });
  }

  addOrientation(svg, language, world);
  if (regionsRound) {
    svg.append(badges);
    return targets;
  }

  places.forEach((place, index) => {
    const anchor = (world ? worldPoint : metroPoint)(place.lon, place.lat);
    const [x, y] = world ? anchor.map((value, axis) => value + place.offset[axis]) : anchor;
    if (world) {
      svg.append(
        svgElement('path', { d: `M${anchor.join(' ')}L${x} ${y}`, class: 'map-leader', 'aria-hidden': 'true' }),
        svgElement('circle', { cx: anchor[0], cy: anchor[1], r: 3.5, class: 'map-anchor', 'aria-hidden': 'true' }),
      );
    }
    const target = svgElement('g', { class: 'map-target map-point' });
    target.append(
      svgElement('circle', { cx: x, cy: y, r: 22, class: 'map-hit-area' }),
      badge(x, y, index + 1, round + '-badge'),
    );
    wireTarget(target, place, index + 1, targetLabel(place, index), onSelect);
    svg.append(target);
    targets.set(place.id, [target]);
  });
  return targets;
}

export function drawInset(place) {
  const svg = svgElement('svg', { viewBox: '0 0 90 70', 'aria-hidden': 'true', focusable: 'false' });
  svg.append(svgElement('path', { d: dromPaths[place.id], 'fill-rule': 'evenodd' }));
  return svg;
}
