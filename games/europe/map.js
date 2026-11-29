import { countries } from './data.js';
import { paths } from './geometry.js';
import { mapPoint } from './questions.js';

const svgNamespace = 'http://www.w3.org/2000/svg';
const playable = new Set(countries.map(country => country.id));

function svgElement(tag, attributes, label) {
  const element = document.createElementNS(svgNamespace, tag);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  if (label) element.textContent = label;
  return element;
}

export function drawMap(svg, { country, options, answer, onSelect }) {
  const highlight = options.length ? answer && country : country;
  const layer = svgElement('g', {});
  for (const [code, path] of Object.entries(paths)) {
    const style = code === highlight?.id ? 'europe-land europe-highlight' :
      playable.has(code) ? 'europe-land' : 'europe-land europe-context';
    layer.append(svgElement('path', { d: path, class: style, 'fill-rule': 'evenodd' }));
  }
  const markers = svgElement('g', {});
  if (highlight && !options.length) {
    const [x, y] = mapPoint(highlight);
    markers.append(svgElement('circle', { cx: x, cy: y, r: 8, class: 'europe-country-dot' }));
  }
  options.forEach((option, index) => {
    const [x, y] = mapPoint(option);
    const style = option === country && answer ? ' is-correct' :
      option === answer?.choice ? ' is-wrong' : '';
    const button = svgElement('g', { class: 'europe-marker' + style, 'data-marker': index + 1 });
    button.append(
      svgElement('circle', { cx: x, cy: y, r: 32, class: 'europe-hit-area' }),
      svgElement('circle', { cx: x, cy: y, r: 19 }),
      svgElement('text', { x, y, dy: '.34em' }, index + 1),
    );
    if (!answer) {
      button.classList.add('is-active');
      button.addEventListener('click', () => onSelect(option));
    }
    markers.append(button);
  });
  svg.replaceChildren(layer, markers);
}
