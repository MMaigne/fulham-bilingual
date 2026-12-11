import { element } from '../../lib/ui.js';
import { bilingual as b } from './content.js';
import { geodata } from './geodata.js';

const width = 720;
const height = 440;
const colors = {
  land: '#deecd7', mutedLand: '#e5e5da', england: '#aacdf1', wales: '#b5dfb1', scotland: '#f5cb91', northern: '#d8b8ea',
  sand: '#efd7a7', park: '#b9ddb5', stadium: '#d4c4a4', building: '#d3b39b', floor: '#f2e8cf',
  reading: '#d5daff', rug: '#b9dbe9', table: '#ffe2a6', lowland: '#d6e8b1', hill: '#c9d2a4', mountain: '#bdb0a0', field: '#f5d992',
  zone: '#fff5dd', river: '#5797c4', thames: '#a2d0e7', road: '#f7f6ec', street: '#fffef9', mainRoad: '#f7ebc3', bridge: '#a77f68',
};
const lineWidths = { river: 4, thames: 67, road: 9, street: 3, mainRoad: 7, bridge: 6 };
const coordinate = (x, y) => [x, y];
const polygon = (style, points) => [style, [points]];
const rect = (style, x, y, w, h) => polygon(style, [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]]);
const place = (id, name, icon) => ({ id, name, icon });
const cities = {
  london: place('london', b('Londres', 'London')), paris: place('paris', b('Paris', 'Paris')), cardiff: place('cardiff', b('Cardiff', 'Cardiff')),
  edinburgh: place('edinburgh', b('Édimbourg', 'Edinburgh')), belfast: place('belfast', b('Belfast', 'Belfast')), lyon: place('lyon', b('Lyon · Lugdunum', 'Lyon · Lugdunum')),
};
const naturalEarth = ['Natural Earth', 'https://www.naturalearthdata.com/'];
const osm = ['© OpenStreetMap contributors · ODbL', 'https://www.openstreetmap.org/copyright'];

const definitions = {
  classroom: {
    title: b('Plan de la classe', 'Classroom map'),
    places: [place('door', b('Porte', 'Door'), '🚪'), place('rug', b('Tapis', 'Rug'), '◈'), place('books', b('Bibliothèque', 'Bookcase'), '📚'), place('table', b('Table', 'Table'), '▦'), place('board', b('Tableau', 'Board'), '▰')],
    positions: { door: coordinate(130, 378), rug: coordinate(235, 250), books: coordinate(125, 108), table: coordinate(535, 244), board: coordinate(530, 78) },
    layers: [rect('floor', 62, 42, 600, 355), rect('reading', 81, 66, 154, 95), rect('rug', 152, 193, 176, 115), rect('table', 432, 166, 198, 155), rect('building', 418, 59, 224, 36)],
    background: '#e9e9ff',
  },
  uk: {
    title: b('Les quatre pays du Royaume-Uni', 'The four countries of the UK'), places: [cities.london, cities.cardiff, cities.edinburgh, cities.belfast],
    legend: [[colors.england, b('Angleterre', 'England')], [colors.wales, b('Pays de Galles', 'Wales')], [colors.scotland, b('Écosse', 'Scotland')], [colors.northern, b('Irlande du Nord', 'Northern Ireland')]],
  },
  fulham: {
    title: b('Fulham · plan du quartier', 'Fulham · local map'), background: '#edf2e4',
    places: [place('bridge', b('Putney Bridge', 'Putney Bridge')), place('park', b('Bishop’s Park', 'Bishop’s Park')), place('palace', b('Fulham Palace', 'Fulham Palace')), place('church', b('Église All Saints', 'All Saints Church'))],
    legend: [[colors.thames, b('Tamise', 'Thames')], [colors.park, b('Parc et jardins', 'Park and gardens')], [colors.mainRoad, b('Rue principale', 'Main road')]],
    sub: b('Plan simplifié · les traits relient les étapes.', 'Simplified map · lines connect the stops.'), credit: osm,
  },
  'south-britain': {
    title: b('Sud de la Grande-Bretagne', 'Southern Great Britain'),
    places: [cities.london, cities.cardiff, place('oxford', b('Oxford', 'Oxford')), place('brighton', b('Brighton', 'Brighton'))],
  },
  'western-europe': {
    title: b('Europe de l’Ouest', 'Western Europe'),
    places: [cities.london, cities.paris, place('dublin', b('Dublin', 'Dublin')), place('brussels', b('Bruxelles', 'Brussels'))],
  },
  world: {
    title: b('Planisphère', 'World map'),
    places: [place('europe', b('Europe', 'Europe')), place('africa', b('Afrique', 'Africa')), place('asia', b('Asie', 'Asia')), place('america', b('Amérique du Sud', 'South America')), place('oceania', b('Océanie', 'Oceania'))],
  },
  egypt: {
    title: b('La vallée du Nil en Égypte', 'The Nile Valley in Egypt'),
    places: [place('delta', b('Delta du Nil', 'Nile delta')), place('thebes', b('Thèbes', 'Thebes')), place('aswan', b('Assouan', 'Aswan'))],
    legend: [[colors.river, b('Nil', 'Nile')]],
  },
  rome: {
    title: b('De Londinium à Lugdunum', 'From Londinium to Lugdunum'),
    places: [place('london', b('Londres · Londinium', 'London · Londinium')), cities.lyon, place('rome', b('Rome', 'Rome'))],
    sub: b('Fond géographique actuel · les repères identifient les sites antiques.', 'Modern base map · markers locate ancient sites.'),
  },
  'population-centres': {
    title: b('France et sud du Royaume-Uni', 'France and the south of the UK'),
    places: [cities.london, cities.paris, cities.cardiff, place('toulouse', b('Toulouse', 'Toulouse'))],
  },
  'snack-europe': {
    title: b('Un trajet européen', 'A journey across Europe'),
    places: [place('valencia', b('Valence · Espagne', 'Valencia · Spain')), place('calais', b('Calais · France', 'Calais · France')), cities.london, place('madrid', b('Madrid · Espagne', 'Madrid · Spain'))],
    sub: b('Trajet d’étude fictif.', 'Illustrative journey.'),
  },
  'snack-world': {
    title: b('Du golfe de Guinée à l’Europe', 'From the Gulf of Guinea to Europe'),
    places: [place('ghana', b('Ghana', 'Ghana')), cities.london, place('morocco', b('Maroc', 'Morocco')), place('italy', b('Italie', 'Italy'))],
  },
  river: {
    title: b('Du relief à la mer', 'From the hills to the sea'),
    background: '#d8eef8',
    places: [place('source', b('Source', 'Source')), place('confluence', b('Confluence', 'Confluence')), place('mouth', b('Embouchure', 'Mouth')), place('meander', b('Méandre', 'Meander'))],
    positions: { source: [163, 99], confluence: [332, 201], mouth: [623, 326], meander: [465, 284] },
    layers: [
      polygon('lowland', [[0, 0], [630, 0], [610, 74], [640, 154], [600, 237], [623, 326], [598, 440], [0, 440], [0, 0]]),
      polygon('hill', [[0, 0], [551, 0], [447, 168], [351, 223], [191, 200], [80, 267], [0, 309], [0, 0]]),
      polygon('mountain', [[0, 0], [300, 0], [221, 130], [163, 99], [50, 179], [0, 154], [0, 0]]),
      polygon('river', [[163, 99], [202, 130], [211, 166], [252, 183], [292, 181], [332, 201], [385, 216], [424, 232], [449, 257], [465, 284], [503, 285], [508, 247], [538, 226], [558, 250], [553, 294], [571, 316], [623, 326]]),
      polygon('river', [[340, 75], [350, 118], [333, 152], [349, 180], [332, 201]]),
    ],
    legend: [[colors.river, b('Cours d’eau', 'Watercourse')], [colors.mountain, b('Relief plus élevé', 'Higher ground')]],
  },
  manor: {
    title: b('Plan d’une seigneurie', 'Map of a medieval manor'),
    background: '#edf1d8',
    places: [place('fields', b('Champs', 'Fields'), '🌾'), place('mill', b('Moulin', 'Mill'), '⚙'), place('castle', b('Château', 'Castle'), '🏰'), place('village', b('Village', 'Village'), '⌂')],
    positions: { fields: [544, 285], mill: [197, 264], castle: [497, 105], village: [323, 150] },
    layers: [rect('field', 402, 212, 278, 158), rect('field', 401, 373, 278, 48), rect('park', 412, 27, 207, 142),
      polygon('river', [[127, 0], [130, 63], [102, 110], [132, 166], [172, 209], [197, 264], [173, 300], [197, 358], [267, 440]]),
      polygon('road', [[197, 264], [246, 198], [323, 150], [419, 134], [497, 105]]),
      polygon('road', [[323, 150], [385, 196], [544, 285]])],
    sub: b('Reconstitution schématique.', 'Schematic reconstruction.'),
  },
  density: {
    title: b('Deux secteurs fictifs de même superficie', 'Two fictional areas of equal size'),
    background: '#e6ecf8', places: [place('a', b('Secteur A', 'Area A'), 'A'), place('b', b('Secteur B', 'Area B'), 'B')],
    positions: { a: [190, 365], b: [523, 365] },
    layers: [rect('zone', 73, 57, 245, 245), rect('zone', 403, 57, 245, 245)],
    dots: [[105, 82], [145, 105], [192, 86], [261, 96], [279, 146], [246, 183], [118, 166], [167, 162], [202, 145], [143, 226], [215, 234], [264, 253], [175, 266], [453, 96], [526, 176], [614, 230], [480, 252]],
    legend: [['#55459b', b('1 point représente 100 habitants', '1 dot represents 100 people')]],
  },
};

export const maps = Object.fromEntries(Object.entries(definitions).map(([id, definition]) => [id, {
  ...(geodata[id] ? { credit: naturalEarth, ...geodata[id] } : {}), ...definition,
}]));

function drawLayer(ctx, [style, rings]) {
  ctx.beginPath();
  for (const ring of rings) {
    ring.forEach(([x, y], index) => {
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    if (!lineWidths[style]) ctx.closePath();
  }
  if (lineWidths[style]) {
    ctx.strokeStyle = colors[style];
    ctx.lineWidth = lineWidths[style];
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();
  } else {
    ctx.fillStyle = colors[style];
    ctx.fill('evenodd');
    ctx.lineWidth = 1.15;
    ctx.strokeStyle = '#63768a55';
    ctx.stroke();
  }
}

function drawChart(canvas, chart, trail) {
  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);
  ctx.fillStyle = chart.background || '#d7eaf6';
  ctx.fillRect(0, 0, width, height);
  chart.layers.forEach(layer => drawLayer(ctx, layer));
  for (const [x, y] of chart.dots || []) {
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#55459b';
    ctx.fill();
  }
  if (trail.length > 1) {
    ctx.beginPath();
    trail.forEach((id, index) => {
      const [x, y] = chart.positions[id];
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.setLineDash([8, 6]);
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#5140a8';
    ctx.stroke();
  }
}

export function mapView(chart, { language, showNames, marks, success, failed, trail, onSelect, mapOnly = false }) {
  const figure = element('figure', 'chart');
  const title = element('figcaption', 'chart-title', chart.title[language]);
  const board = element('div', 'chart-board');
  const canvas = element('canvas');
  canvas.width = width * 2;
  canvas.height = height * 2;
  canvas.setAttribute('aria-hidden', 'true');
  drawChart(canvas, chart, trail);
  board.append(canvas);
  const choices = element('div', 'chart-choices');
  chart.places.forEach((entry, index) => {
    const [x, y] = chart.positions[entry.id];
    const known = showNames || success.has(entry.id);
    const letter = String.fromCharCode(65 + index);
    const badge = entry.icon || letter;
    const label = known || entry.icon ? entry.name[language] : `Point ${letter}`;
    const marker = element('button', 'map-marker', badge);
    marker.style.left = `${x / width * 100}%`;
    marker.style.top = `${y / height * 100}%`;
    marker.dataset.selection = entry.id;
    marker.type = 'button';
    marker.setAttribute('aria-label', label);
    marker.title = label;
    const listItem = element('button', 'map-choice', entry.icon ? `${badge} ${label}` : `${letter} · ${label}`);
    listItem.type = 'button';
    listItem.dataset.selection = entry.id;
    for (const button of [marker, listItem]) {
      if (success.has(entry.id)) button.dataset.state = 'success';
      else if (failed.has(entry.id)) button.dataset.state = 'error';
      else if (marks.includes(entry.id)) button.dataset.state = 'selected';
      if (onSelect) button.addEventListener('click', () => onSelect(entry.id));
      else button.setAttribute('aria-disabled', 'true');
    }
    if (!mapOnly && known && !entry.icon) {
      const name = element('span', 'map-name', entry.name[language]);
      name.style.left = `${x / width * 100}%`;
      name.style.top = `${y / height * 100}%`;
      board.append(name);
    }
    board.append(marker);
    choices.append(listItem);
  });
  if (!['classroom', 'density', 'manor', 'river'].includes(Object.keys(maps).find(key => maps[key] === chart))) {
    board.append(element('span', 'map-north', '↑ N'));
  }
  figure.append(title, board);
  if (!mapOnly) figure.append(choices);
  if (chart.legend) {
    const key = element('div', 'chart-key');
    for (const [color, label] of chart.legend) {
      const item = element('span', 'chart-key-item', label[language]);
      const swatch = element('i');
      swatch.style.backgroundColor = color;
      item.prepend(swatch);
      key.append(item);
    }
    figure.append(key);
  }
  if (chart.sub) figure.append(element('p', 'chart-note', chart.sub[language]));
  if (chart.credit) {
    const credit = element('a', 'map-credit', chart.credit[0]);
    credit.href = chart.credit[1];
    credit.target = '_blank';
    credit.rel = 'noopener';
    figure.append(credit);
  }
  return figure;
}
