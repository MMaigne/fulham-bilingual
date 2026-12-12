import { theme as game, qa as q, pin, sequence as order, note, plan, source } from './content.js';

const map = [source('Natural Earth','https://www.naturalearthdata.com/')];
const osm = [source('© OpenStreetMap contributors · ODbL','https://www.openstreetmap.org/copyright')];
const water = [source('Eaufrance','https://www.eaufrance.fr/'),...map];
const eu = [source('Union européenne · Profils des pays','https://european-union.europa.eu/principles-countries-history/country-profiles_fr')];
const media = id => ({ media: id });
const itinerary = { documents: [
  note('Train direct · exemple|Direct train · example','2 h 30 • 85 € • 0 changement|2 h 30 • €85 • 0 changes'),
  note('Car et ferry · exemple|Coach and ferry · example','8 h • 42 € • 1 changement|8 h • €42 • 1 change'),
  note('Train avec correspondance · exemple|Train with a change · example','4 h • 65 € • 1 changement|4 h • €65 • 1 change'),
]};
const chooseTrip = ['Train direct|Direct train','Car et ferry|Coach and ferry','Train avec correspondance|Train with a change'];
const trip = (prompt,index,feedback) => q(prompt,chooseTrip[index],chooseTrip.filter((_,i)=>i!==index),feedback,itinerary);
const pos = (prompt,id,fb) => pin(prompt,'britain-plus',id,fb);

export const geography = [
  game('explore-uk','Explore le Royaume-Uni|Explore the United Kingdom','Localise les quatre nations, des villes et un axe de transport.|Locate the four nations, cities and a transport route.',[
    pos('Touche la capitale de l’Écosse.|Tap the capital of Scotland.','edinburgh','Édimbourg est la capitale de l’Écosse.|Edinburgh is the capital of Scotland.'),
    pos('Touche la capitale du pays de Galles.|Tap the capital of Wales.','cardiff','Cardiff est au sud du pays de Galles.|Cardiff is in southern Wales.'),
    pos('Touche la capitale de l’Irlande du Nord.|Tap the capital of Northern Ireland.','belfast','Belfast se trouve sur l’île d’Irlande et fait partie du Royaume-Uni.|Belfast is on the island of Ireland and is part of the United Kingdom.'),
    pos('Touche la capitale de l’Angleterre et du Royaume-Uni.|Tap the capital of England and of the UK.','london','Londres se trouve sur la Tamise, dans le sud-est de l’Angleterre.|London stands on the Thames in south-east England.'),
    pos('Touche Manchester, au nord-ouest de l’Angleterre.|Tap Manchester in north-west England.','manchester','Manchester se trouve au nord-ouest de l’Angleterre.|Manchester is in north-west England.'),
    pos('Suis l’axe ferroviaire de Londres à Liverpool en passant par Birmingham.|Follow the rail route from London to Liverpool via Birmingham.',['london','birmingham','liverpool'],'Ce trajet relie le sud-est au nord-ouest de l’Angleterre. La carte relie des étapes et simplifie le tracé.|This journey links south-east and north-west England. The map shows stops, with the route simplified.'),
  ],map),
  game('france-outre-mer','La France dans le monde|France around the world','Place des territoires ultramarins dans leur bassin géographique.|Locate overseas territories in their part of the world.',[
    pin('Où se trouve la Guyane ?|Where is French Guiana?','overseas','guyane','La Guyane est en Amérique du Sud, dans le bassin de l’Atlantique.|French Guiana is in South America, in the Atlantic basin.'),
    pin('Où se trouve La Réunion ?|Where is Réunion?','overseas','reunion','La Réunion est à l’est de Madagascar, dans l’océan Indien.|Réunion is east of Madagascar in the Indian Ocean.'),
    pin('Où se trouve la Polynésie française ?|Where is French Polynesia?','overseas','polynesie','La Polynésie française est une collectivité d’outre-mer du Pacifique.|French Polynesia is a French overseas collectivity in the Pacific.'),
    pin('Où se trouve la Nouvelle-Calédonie ?|Where is New Caledonia?','overseas','caledonie','La Nouvelle-Calédonie est dans le Pacifique, à l’est de l’Australie.|New Caledonia is in the Pacific, east of Australia.'),
    q('Quel territoire français se trouve près du Canada ?|Which French territory lies near Canada?','Saint-Pierre-et-Miquelon|Saint Pierre and Miquelon',['La Réunion|Réunion','La Polynésie française|French Polynesia'],'Saint-Pierre-et-Miquelon est une collectivité française près de Terre-Neuve.|Saint Pierre and Miquelon is a French overseas collectivity near Newfoundland.'),
  ],map),
  game('mission-londres-paris','Mission Londres–Paris|Mission London–Paris','Compare des itinéraires d’exercice selon le prix, le temps et les correspondances.|Compare sample routes by price, time and changes.',[
    trip('La classe veut un trajet sans changement. Que choisis-tu ?|The class wants a journey with no changes. Which do you choose?',0,'Le train direct est le seul itinéraire sans changement dans ce scénario. Les valeurs sont fictives.|The direct train is the only route with no changes in this scenario. The figures are fictional.'),
    trip('La famille a 50 € par personne. Quel trajet respecte son budget ?|The family has €50 per person. Which journey stays within budget?',1,'Dans cet exemple, seul le trajet car et ferry coûte moins de 50 €.|In this example, only the coach and ferry costs less than €50.'),
    trip('Le voyageur dispose de 70 € et doit arriver en moins de 5 heures. Quel trajet convient ?|The traveller has €70 and must arrive in less than 5 hours. Which option fits?',2,'Le train avec correspondance respecte les deux limites : 65 € et 4 h.|The train with a change meets both limits: €65 and 4 h.'),
    pin('Choisis la ville de départ, puis la ville d’arrivée.|Select the departure city and then the arrival city.','channel',['london','paris'],'Londres est au Royaume-Uni. Paris est en France. Le train direct traverse la Manche par un tunnel.|London is in the UK. Paris is in France. The direct train crosses the Channel through a tunnel.'),
  ],map),
  game('dans-paris','Dans Paris, quel chemin ?|Which way through Paris?','Suis les repères du voyage et trouve où traverser la Seine.|Follow trip landmarks and find where to cross the Seine.',[
    pin('Sur ce plan, va de la tour Eiffel au Trocadéro en passant par le pont d’Iéna.|On this map, go from the Eiffel Tower to Trocadéro via Pont d’Iéna.','paris-route',['eiffel','iena','trocadero'],'Le pont d’Iéna relie les rives entre la tour Eiffel et le Trocadéro.|Pont d’Iéna crosses the river between the Eiffel Tower and Trocadéro.',{names:true}),
    pin('Pars du Louvre, traverse la Seine par le pont Royal, puis touche le musée d’Orsay.|Start at the Louvre, cross the Seine on Pont Royal, then tap the Musée d’Orsay.','paris-route',['louvre','royal','orsay'],'Le Louvre est sur la rive droite. Le musée d’Orsay est sur la rive gauche.|The Louvre is on the right bank. The Musée d’Orsay is on the left bank.',{names:true}),
    q('Comment nomme-t-on la rive gauche d’un fleuve ?|How do you identify the left bank of a river?','C’est la rive à gauche quand on regarde vers l’aval.|It is on your left as you look downstream.',['C’est toujours la rive au nord.|It is always the northern bank.','C’est la rive à gauche du haut de la carte.|It is the bank on the left of the top of the map.'],'On se place dans le sens de l’écoulement pour nommer les rives.|The banks are named as you face the direction in which the river flows.'),
  ],map),
  game('frontieres-manche','Où est la frontière ?|Where is the border?','Lis une carte pour distinguer traversée, frontière et voisinage.|Read a map to distinguish a crossing, a border and a neighbour.',[
    pin('Repère Calais, puis Douvres, pour préparer la traversée de la Manche.|Find Calais and then Dover to prepare a Channel crossing.','channel',['calais','dover'],'Calais et Douvres se trouvent sur des rives opposées du détroit.|Calais and Dover stand on opposite sides of the strait.'),
    pin('Touche Lille, une ville française près de la frontière belge.|Tap Lille, a French city close to the Belgian border.','channel','lille','Lille est dans le nord de la France, près de la Belgique.|Lille is in northern France, close to Belgium.'),
    q('Une élève habite près de Lille et visite une ville belge. Quel type de limite franchit-elle ?|A pupil lives near Lille and visits a Belgian city. What type of boundary does she cross?','Une frontière terrestre entre deux États.|A land border between two countries.',['Une limite entre deux quartiers français.|A boundary between two French neighbourhoods.','Le détroit entre Douvres et Calais.|The strait between Dover and Calais.'],'La France et la Belgique partagent une frontière terrestre. Londres est de l’autre côté de la Manche.|France and Belgium share a land border. London is across the Channel.'),
  ],map),
  game('fleuves-france','Quel fleuve passe ici ?|Which river flows here?','Relie les grandes villes aux fleuves de France.|Connect major cities to their rivers.',[
    pin('Quelle ville est sur la Garonne parmi les repères proposés ?|Which marked city is on the Garonne?','french-rivers','bordeaux','Bordeaux est sur la Garonne. En aval, la Garonne et la Dordogne forment l’estuaire de la Gironde.|Bordeaux stands on the Garonne. Downstream, the Garonne and Dordogne form the Gironde estuary.'),
    pin('Quelle grande ville du sud-est se trouve au confluent du Rhône et de la Saône ?|Which large south-eastern city sits at the meeting of the Rhône and the Saône?','french-rivers','lyon','La Saône rejoint le Rhône à Lyon. Le Rhône continue vers la Méditerranée.|The Saône joins the Rhône at Lyon. The Rhône continues to the Mediterranean.'),
    pin('Touche la ville traversée par la Seine parmi ces repères.|Tap the city on the Seine among these markers.','french-rivers','paris','La Seine traverse Paris et atteint la Manche près du Havre.|The Seine flows through Paris and reaches the Channel near Le Havre.'),
    pin('Touche Nantes, sur la Loire vers son embouchure.|Tap Nantes, on the Loire towards its mouth.','french-rivers','nantes','La Loire rejoint l’océan Atlantique à l’ouest de Nantes.|The Loire reaches the Atlantic west of Nantes.'),
  ],water),
  game('deux-rives-bordeaux-quebec','Deux rives, deux villes|Two riverbanks, two cities','Compare des paysages de Bordeaux et de Québec.|Compare riverscapes in Bordeaux and Québec City.',[
    pin('Retrouve Bordeaux et Québec dans cet ordre sur la carte.|Find Bordeaux and then Québec City on the map.','atlantic',['bordeaux','quebec'],'Bordeaux est sur la Garonne. Québec est sur le Saint-Laurent.|Bordeaux lies on the Garonne. Québec City lies on the St Lawrence.',media('garonne')),
    q('Quelle question aide à comparer les deux paysages ?|Which question helps compare the two landscapes?','Comment les habitants utilisent-ils les rives ?|How do people use the riverbanks?',['Combien de lettres contient le nom de la ville ?|How many letters are in each city’s name?','Quelle image est la plus récente sans consulter de date ?|Which image is more recent without checking a date?'],'Observe les quais, les bâtiments et les voies de passage. Ce sont des indices d’usages différents.|Look at quays, buildings and crossing routes. They show different ways people use the banks.',media(['bordeaux','quebec'])),
    q('Une photo montre des quais. Quelle source aide à repérer les ponts ou traversées autour de la ville ?|A photograph shows quays. Which source helps find bridges or crossings around the city?','Une carte avec une légende|A map with a key',['Un portrait de l’auteur|A portrait of the author','La couleur du cadre|The colour of the frame'],'Une photo renseigne sur ce qu’on voit à un point précis. Une carte situe les traversées dans un espace plus large.|A photograph shows a view from one point. A map locates crossings in the wider area.'),
  ],map),
  game('mission-secheresse','Mission sécheresse|Drought mission','Alloue une réserve fictive et vérifie que chaque besoin est couvert.|Allocate a fictional water reserve and check that every need is met.',[
    plan('Le bassin a 8 unités d’eau. Choisis trois mesures pour atteindre les objectifs.|The basin has 8 water units. Choose three measures to meet all targets.',8,
      [['Habitants|Households',3],['Cultures|Crops',2],['Rivière|River',2]],[
        ['Eau potable prioritaire|Priority drinking water',3,3,0,0],
        ['Irrigation au goutte-à-goutte|Drip irrigation',2,0,2,0],
        ['Maintenir un débit minimum|Maintain a minimum river flow',2,0,0,2],
        ['Arrosage plus intensif|Intensive irrigation',5,0,4,0],
        ['Remplir les fontaines|Fill fountains',2,0,0,0],
      ],'Eau potable, goutte-à-goutte et débit minimum utilisent 7 unités et atteignent les trois objectifs.|Drinking water, drip irrigation and minimum flow use 7 units and meet all three targets.',3),
    plan('La sécheresse s’aggrave. Tu as 6 unités. Choisis trois mesures, dont une pour économiser l’eau.|The drought worsens. You have 6 units. Choose three measures, including one that saves water.',6,
      [['Habitants|Households',3],['Cultures|Crops',1],['Rivière|River',2]],[
        ['Réparer les fuites et distribuer l’eau|Fix leaks and supply water',2,3,0,0],
        ['Irrigation ciblée|Targeted irrigation',2,0,1,0],
        ['Réserve pour le débit du cours d’eau|Reserve for river flow',2,0,0,2],
        ['Arroser tous les champs|Water all fields',4,0,3,0],
        ['Remplir une piscine|Fill a pool',2,0,0,0],
      ],'Réparer les fuites conserve des unités. Il reste assez pour les cultures et le débit du cours d’eau dans ce modèle.|Fixing leaks saves units. Enough remains for crops and river flow in this model.',3),
    q('Pourquoi laisser une partie de l’eau dans le cours d’eau ?|Why leave some water in the river?','Pour maintenir un milieu où des êtres vivants peuvent survivre.|To maintain a habitat where living things can survive.',['Pour augmenter la consommation totale.|To increase total water consumption.','Parce que le débit reste toujours identique.|Because the flow never changes.'],'Un débit trop faible peut réchauffer l’eau et perturber les habitats.|Very low flow can warm the water and disrupt habitats.'),
  ],water),
  game('ameriques-reperes','Du nord au sud des Amériques|North to south across the Americas','Place des repères sur la carte des Amériques.|Find major landmarks on a map of the Americas.',[
    pin('Touche le repère du Canada.|Tap the marker for Canada.','americas','canada','Le Canada est au nord des États-Unis, en Amérique du Nord.|Canada lies north of the United States in North America.'),
    pin('Touche le repère du Mexique.|Tap the marker for Mexico.','americas','mexico','Le Mexique est au sud des États-Unis, en Amérique du Nord.|Mexico lies south of the United States in North America.'),
    pin('Touche le repère du Brésil.|Tap the marker for Brazil.','americas','brazil','Le Brésil occupe une vaste partie de l’est de l’Amérique du Sud.|Brazil occupies a large area of eastern South America.'),
    pin('Trouve le repère des Andes à l’ouest de l’Amérique du Sud.|Find the Andes marker in western South America.','americas','andes','Les Andes longent la partie ouest de l’Amérique du Sud.|The Andes extend along western South America.'),
  ],map),
  game('paysages-ameriques','Paysages mystères des Amériques|Hidden landscapes of the Americas','Dévoile la photo et retrouve le paysage.|Reveal the photograph and identify the landscape.',[
    q('Ce paysage de haute montagne appartient à quelle région ?|Which region does this high mountain landscape belong to?','Les Andes|The Andes',['Les Grandes Plaines|The Great Plains','Le bassin amazonien|The Amazon basin'],'Les Andes forment la grande chaîne de montagnes de l’ouest de l’Amérique du Sud.|The Andes form the great mountain range in western South America.',{media:'andes',reveal:true}),
    q('Quelle grande forêt d’Amérique du Sud vois-tu ?|Which great South American forest do you see?','La forêt amazonienne|The Amazon rainforest',['La taïga du Canada|The Canadian taiga','Les plaines agricoles du centre des États-Unis|The agricultural plains of the central United States'],'La forêt amazonienne couvre une grande partie du bassin de l’Amazone.|The Amazon rainforest covers much of the Amazon basin.',{media:'amazon',reveal:true}),
    q('À quel type de paysage correspond cette grande étendue ouverte ?|What type of landscape does this wide open space represent?','Les Grandes Plaines|The Great Plains',['Une chaîne volcanique du Pacifique|A Pacific volcanic range','La forêt amazonienne|The Amazon rainforest'],'Les Grandes Plaines s’étendent à l’est des Rocheuses.|The Great Plains extend east of the Rocky Mountains.',{media:'plains',reveal:true}),
  ],map),
  game('ameriques-europe','Des paysages de part et d’autre de l’Atlantique|Landscapes on both sides of the Atlantic','Appuie tes comparaisons sur un indice géographique.|Support each comparison with geographical evidence.',[
    q('Quels deux sites peut-on comparer pour étudier une ville installée au bord d’un fleuve ?|Which locations could you compare to study riverside cities?','Bordeaux et Québec|Bordeaux and Québec City',['Les Andes et le sommet du mont Blanc|The Andes and the summit of Mont Blanc','L’océan Atlantique et le milieu du Pacifique|The Atlantic and the middle of the Pacific'],'Ces deux villes occupent des rives de grands fleuves : Garonne et Saint-Laurent.|Both cities stand on large rivers: the Garonne and the St Lawrence.'),
    q('Dans deux régions montagneuses, quelles données permettent de comparer le relief ?|Which data help compare relief in two mountainous regions?','Les altitudes et les courbes de niveau|Elevation and contour lines',['Le nombre de lettres dans leur nom|The number of letters in their names','Le prix de deux billets de train|The price of two train tickets'],'L’altitude et les courbes de niveau indiquent la hauteur et la forme du terrain.|Elevation and contours show the height and shape of the land.'),
    pin('Va de Québec à Bordeaux sur la carte.|Travel from Québec City to Bordeaux on the map.','atlantic',['quebec','bordeaux'],'L’océan Atlantique sépare ces deux villes.|The Atlantic Ocean lies between these cities.'),
  ],map),
  game('membres-ue','Membre de l’Union européenne ?|An EU member?','Relie carte et appartenance à l’Union européenne.|Connect the map with European Union membership.',[
    pin('Touche la France, puis l’Allemagne, deux États membres de l’UE.|Tap France and then Germany, two EU members.','eu','france germany'.split(' '),'La France et l’Allemagne ont participé à la construction européenne dès ses débuts.|France and Germany have participated in European integration since its early years.'),
    pin('Touche l’Irlande, membre de l’UE, puis le Royaume-Uni, qui l’a quittée.|Tap Ireland, an EU member, then the UK, which left the EU.','eu',['ireland','uk'],'L’Irlande est membre de l’UE. Le Royaume-Uni a quitté l’Union en 2020.|Ireland is an EU member. The UK left the EU in 2020.'),
    q('Quel pays est situé en Europe et n’est pas membre de l’UE ?|Which country is in Europe but is not an EU member?','La Norvège|Norway',['L’Espagne|Spain','La Belgique|Belgium'],'Le continent européen et l’Union européenne correspondent à deux ensembles différents.|The European continent and the European Union are different groupings.'),
  ],eu),
  game('projets-ue','Un projet à plusieurs|A shared project','Choisis les partenaires utiles selon le projet et la carte.|Choose suitable partners using the project and the map.',[
    q('Une classe française cherche un échange scolaire avec une classe située dans un autre pays de l’UE. Quel exemple convient ?|A French class wants a school exchange with a class in another EU country. Which fits?','Une classe à Bruxelles|A class in Brussels',['Une classe à Nantes|A class in Nantes','Une classe à Oslo|A class in Oslo'],'Bruxelles est en Belgique, un autre pays de l’UE. Nantes est en France.|Brussels is in Belgium, another EU country. Nantes is in France.'),
    q('Deux villes étudient des rejets du côté franco-allemand du Rhin. Quels pays peuvent agir ensemble ?|Two towns are studying pollution along the French–German part of the Rhine. Which countries can act together?','La France et l’Allemagne|France and Germany',['Le Portugal et la Finlande|Portugal and Finland','L’Espagne et la Grèce|Spain and Greece'],'Sur une partie de son cours, le Rhin longe la frontière entre la France et l’Allemagne. Des rejets en amont peuvent atteindre l’aval.|Along part of its course the Rhine follows the French–German border. Pollution upstream can reach places downstream.'),
    q('Quelle carte aide à choisir des partenaires pour un projet sur les trains transfrontaliers ?|Which map helps choose partners for a cross-border rail project?','Une carte des réseaux de transport et des frontières|A map of transport networks and borders',['Une carte des seules températures en été|A map showing only summer temperatures','Un plan de cour de récréation|A school playground plan'],'Pour ce projet, il faut repérer les lignes qui traversent des frontières.|This project requires finding lines that cross borders.'),
  ],eu),
  game('photo-fulham','Retrouve l’endroit à Fulham|Find the place in Fulham','Associe les photos du quartier au bon repère.|Match neighbourhood photographs to map markers.',[
    pin('Où se trouve l’endroit montré sur cette photo ?|Where is the place shown in this photograph?','fulham','bridge','Putney Bridge traverse la Tamise entre Fulham et Putney.|Putney Bridge crosses the Thames between Fulham and Putney.',media('bridge')),
    pin('Où se trouve cet espace vert au bord de la Tamise ?|Where is this green space beside the Thames?','fulham','park','Bishop’s Park longe la Tamise près de Fulham Palace.|Bishop’s Park follows the Thames near Fulham Palace.',media('park')),
    pin('Où se trouve ce bâtiment historique ?|Where is this historic building?','fulham','palace','Fulham Palace se situe près de Bishop’s Park.|Fulham Palace stands close to Bishop’s Park.',media('palace')),
  ],osm),
  game('trajet-fulham','Le trajet le plus sûr|The safest route','Choisis en fonction des traversées et des observations.|Choose using crossings and observations.',[
    q('Pour un groupe d’élèves, quel trajet d’étude réduit les traversées sans passage signalé ?|Which sample route reduces unmarked crossings for a school group?','Un trajet avec deux passages piétons signalés|A route with two marked pedestrian crossings',['Un raccourci sans passage sur une route fréquentée|A shortcut with no crossing on a busy road','Une traversée au milieu d’un carrefour|A crossing in the middle of a junction'],'Le trajet dispose de points de traversée identifiés. Sur le terrain, on vérifie aussi la circulation et les consignes des adultes.|This route has marked crossing points. On the ground, also check traffic and follow adult instructions.'),
    q('Quel relevé aide à comparer deux trajets vers Bishop’s Park ?|Which observation can help compare two routes to Bishop’s Park?','Relever les traversées, la largeur des trottoirs et la circulation.|Record crossings, pavement widths and traffic.',['Choisir la rue dont le nom est le plus court.|Choose the street with the shortest name.','Compter uniquement les boutiques.|Count only the shops.'],'Associer plusieurs observations permet de justifier un choix de trajet.|Several observations can help justify a route choice.'),
    pin('Repère le pont, puis l’espace vert qui longe la Tamise près du pont.|Find the bridge and then the green space beside the Thames near it.','fulham',['bridge','park'],'Putney Bridge et Bishop’s Park sont proches. Les traits du jeu relient des repères et ne décrivent pas un itinéraire de sécurité validé.|Putney Bridge and Bishop’s Park are close. The lines connect landmarks and do not provide an approved safety route.'),
  ],osm),
  game('reamenage-fulham','Réaménage Fulham|Redesign Fulham','En binôme, compose un projet de quartier et justifie un choix.|Work in pairs, plan changes and justify one choice.',[
    plan('Budget fictif de 9 unités. Choisissez trois aménagements pour atteindre les deux objectifs.|With a fictional budget of 9 units, choose three improvements to meet both targets.',9,
      [['Accès à pied|Walking access',5],['Nature|Nature',4]],[
        ['Passage piéton|Pedestrian crossing',3,3,0],['Trottoir élargi|Wider pavement',3,2,0],
        ['Plantations et arbres|Plants and trees',3,0,4],['Bancs près du parc|Benches near the park',2,1,1],
        ['Parking supplémentaire|Extra parking',5,0,0],
      ],'Passage piéton, trottoir élargi et plantations atteignent les objectifs pour 9 unités. Quel endroit du quartier choisiriez-vous en premier ?|A crossing, wider pavement and planting meet both targets for 9 units. Which part of the neighbourhood would you start with?',3),
    plan('Budget fictif de 8 unités. Choisissez trois aménagements qui aident à se déplacer et à absorber l’eau de pluie.|With a fictional budget of 8 units, choose three changes that help people get around and absorb rainwater.',8,
      [['Déplacements|Travel',3],['Pluie|Rainwater',4]],[
        ['Accès piéton au parc|Pedestrian park access',3,3,0],['Jardin de pluie|Rain garden',3,0,3],
        ['Sol perméable|Permeable surface',2,0,2],['Signalétique|Signs',2,1,0],
        ['Nouvelle zone goudronnée|New paved area',4,0,0],
      ],'L’accès au parc, le jardin de pluie et le sol perméable atteignent les objectifs. Un sol perméable laisse pénétrer une partie de l’eau.|Park access, a rain garden and a permeable surface meet the targets. A permeable surface lets some water soak in.',3),
    q('Quelle preuve aide à défendre la priorité d’un aménagement ?|Which evidence helps defend the choice of a priority?','Un relevé situé sur la carte, expliqué et comparé.|An observation located on the map, explained and compared.',['Un slogan seul.|A slogan on its own.','Un chiffre sans lieu ni origine.|A number with no location or source.'],'Vos observations servent à expliquer où agir, pour qui et avec quel effet attendu.|Use observations to explain where to act, who benefits and what effect you expect.'),
  ],osm),
];
