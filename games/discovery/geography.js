import { bilingual as b, choice as ask, order, locate, source } from './content.js';

const palace = source('Fulham Palace', 'https://www.fulhampalace.org/visit/getting-here/');
const ons = source('Office for National Statistics', 'https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationestimates/bulletins/populationandhouseholdestimatesenglandandwales/census2021');
const insee = source('Insee', 'https://www.insee.fr/fr/statistiques/1405599?geo=REG-11');
const evidence = (title, text) => ({ title, text });

export const geography = {
  'tresor-classe': {
    rounds: [
      locate(b('Le trésor est là où l’on entre. Touche la porte.', 'The treasure is where you come in. Tap the door.'), 'classroom', 'door', b('La porte est en bas du plan.', 'The door is at the bottom of the map.')),
      locate(b('Trouve le coin près de la bibliothèque.', 'Find the corner with the bookcase.'), 'classroom', 'books', b('Les livres sont dans le coin lecture.', 'The books are in the reading corner.')),
      locate(b('Le trésor est entre la porte et les livres. Touche le tapis.', 'The treasure is between the door and the books. Tap the rug.'), 'classroom', 'rug', b('Le tapis est entre ces deux repères.', 'The rug is between those two landmarks.')),
      locate(b('Le trésor est devant le tableau. Montre la table.', 'The treasure is in front of the board. Show me the table.'), 'classroom', 'table', b('La table est devant le tableau, du côté droit du plan.', 'The table is in front of the board, on the right of the map.')),
      locate(b('Pars de la porte, passe par le tapis et va jusqu’aux livres.', 'Start at the door, pass the rug and go to the books.'), 'classroom', ['door', 'rug', 'books'], b('Tu as suivi les trois endroits dans l’ordre.', 'You followed the three places in order.')),
    ],
  },
  'quatre-capitales': {
    rounds: [
      locate(b('Londres est la capitale de l’Angleterre. Trouve-la sur la carte.', 'London is the capital of England. Find it on the map.'), 'uk', 'london', b('Londres est au sud-est de l’Angleterre.', 'London is in south-east England.')),
      locate(b('Édimbourg est la capitale de l’Écosse. Touche le point tout au nord.', 'Edinburgh is the capital of Scotland. Tap the northernmost point.'), 'uk', 'edinburgh', b('Édimbourg est en Écosse, au nord de l’Angleterre.', 'Edinburgh is in Scotland, north of England.')),
      locate(b('Trouve Cardiff, la capitale du pays de Galles.', 'Find Cardiff, the capital of Wales.'), 'uk', 'cardiff', b('Cardiff se trouve au sud du pays de Galles.', 'Cardiff is in southern Wales.')),
      locate(b('Trouve Belfast, la capitale de l’Irlande du Nord.', 'Find Belfast, the capital of Northern Ireland.'), 'uk', 'belfast', b('Belfast est sur l’île d’Irlande, à l’ouest de la Grande-Bretagne.', 'Belfast is on the island of Ireland, west of Great Britain.')),
      locate(b('Touche Cardiff puis Édimbourg.', 'Tap Cardiff and then Edinburgh.'), 'uk', ['cardiff', 'edinburgh'], b('Tu as relié deux capitales, du pays de Galles à l’Écosse.', 'You linked two capital cities, from Wales to Scotland.')),
      ask(b('Quelle capitale est aussi celle du Royaume-Uni ?', 'Which capital is also the capital of the United Kingdom?'),
        [b('Cardiff', 'Cardiff'), b('Londres', 'London'), b('Belfast', 'Belfast')], 1, b('Londres est la capitale de l’Angleterre et du Royaume-Uni.', 'London is the capital of England and of the UK.')),
    ],
  },
  'fulham-monde': {
    sources: [palace],
    rounds: [
      locate(b('La photo montre un pont sur la Tamise. Retrouve Putney Bridge sur le plan.', 'The photo shows a bridge over the Thames. Find Putney Bridge on the map.'), 'fulham', 'bridge', b('Putney Bridge traverse la Tamise entre Fulham et Putney.', 'Putney Bridge crosses the Thames between Fulham and Putney.'), { media: 'bridge' }),
      locate(b('Retrouve le parc qui longe la Tamise à Fulham.', 'Find the park beside the Thames in Fulham.'), 'fulham', 'park', b('Bishop’s Park est dessiné en vert le long de la Tamise.', 'Bishop’s Park is shown in green along the Thames.'), { media: 'park' }),
      locate(b('Pars de Putney Bridge, fais étape à Bishop’s Park, puis retrouve Fulham Palace.', 'Start at Putney Bridge, stop in Bishop’s Park, then find Fulham Palace.'), 'fulham', ['bridge', 'park', 'palace'], b('Les trois repères sont proches. Le plan du quartier permet de les distinguer.', 'The three landmarks are close together. The local map separates them clearly.'), { media: 'palace' }),
      locate(b('Voici le sud de la Grande-Bretagne. Retrouve Londres, la ville où se trouve Fulham.', 'Here is southern Great Britain. Find London, the city that contains Fulham.'), 'south-britain', 'london', b('Fulham est un quartier de Londres. Sur cette carte, un seul point représente toute la ville.', 'Fulham is a part of London. At this scale one point represents the whole city.')),
      locate(b('Le Royaume-Uni est au nord de la France. Sur cette carte, touche Londres puis Paris.', 'The UK is north of France. On this map, tap London and then Paris.'), 'western-europe', ['london', 'paris'], b('Le changement d’échelle montre les deux capitales et la Manche entre les deux pays.', 'Changing scale shows both capitals and the Channel between the countries.')),
      locate(b('Sur ce planisphère, retrouve l’Europe, le continent où se situent le Royaume-Uni et la France.', 'On this world map, find Europe, the continent that includes the UK and France.'), 'world', 'europe', b('Le planisphère montre le monde entier. On y situe des continents.', 'A world map shows the entire world. It helps locate continents.')),
      ask(b('Une amie veut aller du pont au parc à pied. Quel document l’aidera le plus ?', 'A friend wants to walk from the bridge to the park. Which map will help most?'),
        [b('Le plan du quartier', 'A map of the local area'), b('La carte de l’Europe', 'A map of Europe'), b('Le planisphère', 'A world map')], 0, b('Le plan local montre les rues et les repères utiles au trajet à pied.', 'The local map shows the streets and landmarks needed for the walk.'), { icons: ['📍', '🗺️', '🌍'] }),
      order(b('Range les cartes de celle qui montre le plus petit espace à celle qui montre le plus grand.', 'Order the maps from the smallest area shown to the largest.'),
        [b('Plan de Fulham', 'Map of Fulham'), b('Carte de l’Europe', 'Map of Europe'), b('Planisphère', 'World map')], b('Changer d’échelle change à la fois l’espace visible et le niveau de détail.', 'Changing scale changes both the area shown and the amount of detail.'), { icons: ['📍', '🗺️', '🌍'] }),
    ],
  },
  fleuve: {
    rounds: [
      locate(b('Retrouve la source, là où le fleuve commence sur ce relief.', 'Find the source, where the river begins on this map.'), 'river', 'source', b('Sur ce paysage, la source est en altitude.', 'In this landscape the source is high up.')),
      locate(b('Un cours d’eau rejoint le fleuve. Touche la confluence.', 'Another stream joins the river. Tap the confluence.'), 'river', 'confluence', b('Une confluence est le point de rencontre de deux cours d’eau.', 'A confluence is the point where two streams or rivers meet.')),
      locate(b('Touche d’abord la source, puis la confluence, puis l’embouchure.', 'Tap the source, then the confluence, then the mouth.'), 'river', ['source', 'confluence', 'mouth'], b('Tu as suivi le fleuve dans le sens du courant, jusqu’à la mer.', 'You followed the river downstream to the sea.')),
      order(b('Remets dans l’ordre ces étapes du trajet de l’eau.', 'Put these stages of water’s journey in order.'),
        [b('La pluie tombe sur le relief', 'Rain falls on the hills'), b('L’eau rejoint les ruisseaux', 'Water joins streams'), b('Le fleuve se jette dans la mer', 'The river flows into the sea')], b('Sur ce trajet, une partie de l’eau de pluie ruisselle jusqu’aux cours d’eau.', 'On this route some rainwater runs over the land into streams and rivers.'), { icons: ['🌧️', '💧', '🌊'] }),
      ask(b('Que veut dire « vers l’aval » ?', 'Which way is downstream?'), [b('Vers l’embouchure', 'Towards the mouth'), b('Vers la source', 'Towards the source'), b('Vers le sommet le plus proche', 'Towards the nearest summit')], 0,
        b('L’aval se trouve dans le sens où l’eau s’écoule.', 'Downstream is the direction the river flows.')),
    ],
  },
  population: {
    sources: [ons, insee],
    rounds: [
      locate(b('Ces deux secteurs fictifs ont la même superficie. Lequel est le plus peuplé ?', 'These two fictional areas have the same size. Which has the most people?'), 'density', 'a',
        b('Le secteur A a plus de points. La légende donne la même valeur à chaque point.', 'Area A has more dots. Each dot stands for the same number of people.')),
      ask(b('Deux territoires ont chacun 400 habitants. Le territoire A mesure 2 km². Le B mesure 8 km². Lequel est le plus densément peuplé ?', 'Two areas both have 400 people. Area A is 2 km², and area B is 8 km². Which is more densely populated?'),
        [b('Le territoire A', 'Area A'), b('Le territoire B', 'Area B'), b('Ils ont la même densité', 'They have the same density')], 0,
        b('Une même population se répartit sur une surface plus petite dans A.', 'The same population is spread over a smaller area in A.')),
      locate(b('La capitale du Royaume-Uni se trouve dans l’espace londonien. Situe-la sur cette carte.', 'The UK capital is in the London area. Locate it on this map.'), 'population-centres', 'london', b('Londres se trouve dans le sud-est de l’Angleterre.', 'London lies in south-east England.')),
      locate(b('Paris se trouve dans une région très peuplée, l’Île-de-France. Repère-la sur la carte.', 'Paris is in the densely populated Île-de-France region. Find it on the map.'), 'population-centres', 'paris', b('Paris et Londres sont deux exemples d’espaces urbains où la population est très concentrée.', 'Paris and London illustrate urban areas where population is highly concentrated.')),
      ask(b('Que faut-il connaître pour calculer la densité de population d’un territoire ?', 'What do we need to calculate population density?'),
        [b('Le nombre de routes et de fleuves', 'The number of roads and rivers'), b('Le nombre d’habitants et la superficie', 'The population and the area'), b('Le nombre d’habitants seulement', 'Only the population')], 1,
        b('La densité exprime un nombre d’habitants par unité de surface.', 'Density gives the number of people per unit of area.')),
      ask(b('Un point représente toujours 100 habitants. La carte ne montre aucun point dans un petit secteur. Quelle conclusion est prudente ?', 'One dot always represents 100 people. There is no dot in one small area. What can we safely say?'),
        [b('Il n’y a jamais eu personne dans ce secteur', 'No one has ever lived there'), b('Le secteur est forcément un lac', 'The area must be a lake'), b('La carte n’y représente pas de groupe de 100 habitants', 'The map does not show a group of 100 people there')], 2,
        b('La légende et l’échelle de représentation limitent ce que l’on peut conclure.', 'The legend and the scale of representation limit what we can conclude.')),
    ],
  },
  gouter: {
    rounds: [
      locate(b('Ce lot fictif d’oranges a été récolté près de Valence. Place Valence sur la carte avant de suivre le lot vers Londres.', 'This example batch of oranges was picked near Valencia. Locate Valencia before tracking the batch to London.'), 'snack-europe', 'valencia', b('Valence est sur la côte méditerranéenne de l’Espagne.', 'Valencia is on the Mediterranean coast of Spain.')),
      locate(b('Le camion de notre exemple va de Valence à Calais, puis les oranges arrivent à Londres. Touche ces étapes dans l’ordre.', 'Our example lorry goes from Valencia to Calais, then the oranges reach London. Tap these places in order.'), 'snack-europe', ['valencia', 'calais', 'london'], b('Le trajet associe une région de production, un point de passage et un marché de destination.', 'The journey links a growing region, a crossing point and a market.')),
      locate(b('Dans cet exemple, le cacao est expédié depuis le Ghana. Repère le point d’expédition sur la carte.', 'In this example, the cocoa leaves from Ghana. Find the shipping point on the map.'), 'snack-world', 'ghana', b('Le Ghana se trouve en Afrique de l’Ouest, sur le golfe de Guinée.', 'Ghana is in West Africa, on the Gulf of Guinea.')),
      order(b('Reconstitue une chaîne alimentaire, de la ferme au magasin.', 'Rebuild one food supply chain, from farm to shop.'),
        [b('Récolter les fruits', 'Harvest the fruit'), b('Trier et mettre en caisse', 'Sort it and pack it into crates'), b('Transporter les caisses', 'Transport the crates'), b('Vendre les fruits', 'Sell the fruit')], b('La chaîne comprend la production, la préparation, le transport et la vente.', 'The chain includes production, preparation, transport and sale.'), { icons: ['🌳', '📦', '🚚', '🛒'] }),
      ask(b('Deux fruits sont vendus dans le même magasin. Quelle information permet de retrouver leur lieu de production ?', 'Two fruits are sold in the same shop. What information helps trace where they were grown?'),
        [b('Le nom du rayon', 'The name of the aisle'), b('Le lieu indiqué comme origine', 'The place given as the origin'), b('La couleur du panier', 'The colour of the basket')], 1,
        b('L’origine aide à situer l’espace de production. Une carte permet de le relier au lieu de vente.', 'The origin helps locate the growing area. A map can connect it to the place of sale.')),
      ask(b('Les deux lots parcourent des distances différentes. Que faut-il encore regarder pour comparer leurs transports ?', 'The two batches travel different distances. What else should we check when comparing their transport?'),
        [b('Le mode de transport utilisé sur chaque étape', 'The modes of transport used for each leg'), b('La couleur des fruits', 'The colour of the fruit'), b('Le nom donné au goûter', 'The name of the snack')], 0,
        b('Le trajet et les moyens de transport renseignent sur la façon dont les marchandises circulent.', 'The distance and the modes of transport show how goods move.'), {
          documents: [evidence(b('Lot d’oranges', 'Batch of oranges'), b('Plusieurs étapes surtout par la route.', 'Several legs, mainly by road.')), evidence(b('Lot de cacao', 'Batch of cocoa'), b('Traversée maritime puis distribution locale.', 'Sea crossing followed by local distribution.'))],
        }),
    ],
  },
};
