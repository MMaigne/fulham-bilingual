import { pair } from './content.js';
import { history } from './history.js';
import { geography } from './geography.js?v=2';
import { franceUK } from './france-uk.js?v=2';
import { photos } from './media.js?v=2';
import { atlas } from './atlas.js';

const groups = [
  ['republic-empire', 'history', 'De la Révolution à Napoléon|From the Revolution to Napoleon', history.slice(0, 3)],
  ['republic-school', 'history', 'Républiques et école au XIXᵉ siècle|Republics and schools in the 19th century', history.slice(3, 5)],
  ['industry', 'history', 'La révolution industrielle|The Industrial Revolution', history.slice(5, 8)],
  ['world-wars', 'history', 'Les deux guerres mondiales|The two world wars', history.slice(8, 11)],
  ['since-1945', 'history', 'La France et le Royaume-Uni depuis 1945|France and the United Kingdom since 1945', history.slice(11)],
  ['france-and-uk', 'geo', 'France et Royaume-Uni|France and the United Kingdom', geography.slice(0, 2)],
  ['travel', 'geo', 'Voyager et se déplacer|Travel and transport', geography.slice(2, 5)],
  ['water', 'geo', 'Fleuves et eau douce|Rivers and fresh water', geography.slice(5, 8)],
  ['americas', 'geo', 'Les Amériques|The Americas', geography.slice(8, 10)],
  ['european-union', 'geo', 'L’Union européenne|The European Union', geography.slice(10, 12)],
  ['fulham', 'geo', 'Enquête à Fulham|Exploring Fulham', geography.slice(12)],
  ['duel-maps', 'geo', 'Cartes et paysages|Maps and landscapes', franceUK.slice(0, 2)],
  ['duel-cities', 'geo', 'Villes et transports|Cities and transport', franceUK.slice(2, 5)],
  ['duel-history', 'history', 'Histoire et institutions|History and institutions', franceUK.slice(5, 9)],
  ['duel-life', 'geo', 'Vie quotidienne et cultures|Daily life and cultures', franceUK.slice(9)],
];

export const themeGroups = groups.map(([id, subject, name, items], index) => {
  const section = index >= 11 ? 'fr-uk' : subject;
  return { id, subject, section, name: pair(name), games: items.map(item => ({ ...item, year: 'Year 6', subject, section, group: id })) };
});
export const collection = themeGroups.flatMap(group => group.games);
export const programs = Object.fromEntries(collection.map(game => [game.id, game]));
export const gameUrl = id => 'themes.html?jeu=' + encodeURIComponent(id);
export { photos, atlas };
