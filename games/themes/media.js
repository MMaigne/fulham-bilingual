import { media } from '../discovery/media.js';
import { places } from '../paris/places.js';
import { photos as archives } from './photos.js';
import { pair } from './content.js';

const captions = {
  bonaparte: 'Portrait peint au début du XIXᵉ siècle.|Portrait painted in the early 19th century.',
  sacre: 'Détail d’une cérémonie représentée par Jacques-Louis David.|A ceremony depicted by Jacques-Louis David.',
  lamartine: 'Lamartine devant l’Hôtel de Ville de Paris en février 1848.|Lamartine outside Paris City Hall in February 1848.',
  ferry: 'Portrait de Jules Ferry.|Portrait of Jules Ferry.',
  mill: 'Ancien bâtiment industriel de Quarry Bank, dans le Cheshire.|Former industrial building at Quarry Bank in Cheshire.',
  mine: 'Chevalements de la fosse Delloye, à Lewarde.|Pithead towers at the Delloye colliery in Lewarde.',
  locomotive: 'Locomotive historique associée à la ligne Stockton–Darlington.|Historic locomotive associated with the Stockton–Darlington line.',
  factory: 'Gravure représentant des métiers à tisser mécaniques en 1835.|Print showing power looms in 1835.',
  railway: 'Plan du tracé proposé de la ligne Stockton–Darlington en 1821.|Plan of the proposed Stockton–Darlington route in 1821.',
  evacuation: 'Des enfants quittent Londres avec leurs affaires pendant la Seconde Guerre mondiale.|Children leave London with their belongings during the Second World War.',
  liberation: 'Foule sur les Champs-Élysées en août 1944.|Crowds on the Champs-Élysées in August 1944.',
  rebuild: 'Panorama du Havre contemporain.|View of modern Le Havre.',
  windrush: 'Le navire Empire Windrush.|The ship Empire Windrush.',
  bordeaux: 'Quais, façades et fleuve à Bordeaux.|Quays, buildings and the river in Bordeaux.',
  quebec: 'Québec et le Saint-Laurent.|Québec City and the St Lawrence.',
  garonne: 'La Garonne à Bordeaux.|The Garonne in Bordeaux.',
  andes: 'Les Andes au Chili.|The Andes in Chile.',
  amazon: 'Paysage de forêt dans le bassin de l’Amazone.|Forest landscape in the Amazon basin.',
  plains: 'Vue des Grandes Plaines.|A view of the Great Plains.',
  tunnel: 'Un train débouche du tunnel à Coquelles.|A train emerges from the tunnel at Coquelles.',
  barrier: 'La barrière mobile en aval de Londres.|The movable barrier downstream of London.',
  ferryboat: 'Le littoral et le port vus depuis les hauteurs.|The coast and harbour viewed from higher ground.',
  tower: 'Tower Bridge, Londres.|Tower Bridge, London.',
  edinburgh: 'Le château sur Castle Rock.|The castle on Castle Rock.',
  slate: 'Objet retrouvé et enregistré dans une collection archéologique.|An object recorded in an archaeological collection.',
  'cliffs-fr': 'La Manneporte, Étretat.|The Manneporte rock arch, Étretat.',
  'cliffs-uk': 'Les falaises de Douvres.|The cliffs of Dover.',
};
const flags = Object.fromEntries(['fr', 'gb'].map(id => ['flag-' + id, {
  file: 'games/themes/photos/flag-' + id + '.png',
  caption: pair('Drapeau national à observer|National flag to observe'),
  creator: 'Flagpedia / FlagCDN', url: 'https://flagpedia.net/' + id,
}]));
const paris = Object.fromEntries(['arts', 'alexandre', 'eiffel'].map(key => {
  const id = (key === 'eiffel' ? 'm-' : 'p-') + key;
  const place = places.find(item => item.id === id);
  return ['paris-' + key, {
    file: 'games/paris/photos/' + id + '.webp', caption: place.name,
    creator: place.credit.author, url: place.credit.source, license: place.credit.license, licenseUrl: place.credit.licenseUrl,
  }];
}));
export const photos = {
  ...Object.fromEntries(Object.entries(archives).filter(([id]) => captions[id]).map(([id, image]) => [id, {
    ...image, caption: pair(captions[id]),
  }])),
  ...flags, ...paris, bridge: media.bridge, park: media.park, palace: media.palace,
};
