export const byId = id => document.getElementById(id);

export function text(element, value) {
  element.textContent = value;
  return element;
}

export function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value !== undefined) node.textContent = value;
  return node;
}

export function toggle(button, selected) {
  button.setAttribute('aria-pressed', String(selected));
}

export function showLanguage(language) {
  document.documentElement.lang = language;
  for (const button of document.querySelectorAll('[data-language]')) {
    toggle(button, button.dataset.language === language);
  }
}

export function starsLabel(number, language) {
  if (language === 'fr') return number + ' étoile' + (number === 1 ? '' : 's');
  return number + ' star' + (number === 1 ? '' : 's');
}

export function showStars(node, number, language) {
  text(node, '★'.repeat(number) + '☆'.repeat(3 - number));
  node.setAttribute('aria-label', starsLabel(number, language));
}
