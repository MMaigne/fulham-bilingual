import { bilingual as b, choice as ask, order, locate, source } from './content.js';

const londonMuseum = source('London Museum', 'https://www.londonmuseum.org.uk/collections/v/object-435893/a-plan-of-the-city-and-liberties-of-london-after-the-dreadful-conflagration-in-the-year-1666/');
const flightArchive = source('Library of Congress', 'https://www.loc.gov/collections/wilbur-and-orville-wright-papers/articles-and-essays/collection-highlights/first-flight/');
const egyptArchive = source('British Museum', 'https://www.britishmuseum.org/sites/default/files/2025-08/Life_in_ancient_Egypt_Visit_Resource.pdf');
const lyonArchive = source('Lugdunum – Musée et théâtres romains', 'https://lugdunum.grandlyon.com/fr/pages-hors-menu/agenda/evenements/au-fil-de-l-eau');
const londonWall = source('Historic England', 'https://historicengland.org.uk/listing/heritage-gateway/results/record/0d636742-8028-4a8c-8b7c-e1f9aaf2d338/57bb4b47-fe48-4338-a82e-fad734f8d2b2');
const medievalArchive = source('Château de Chantilly', 'https://chateaudechantilly.fr/les-tres-riches-heures-du-duc-de-berry/');
const doc = (title, text) => ({ title, text });

export const history = {
  'ma-journee': {
    rounds: [
      order(b('Léo ouvre les yeux, s’habille et part. Remets sa matinée dans l’ordre.', 'Leo wakes up, gets dressed and leaves. Put his morning in order.'),
        [b('Je me réveille', 'I wake up'), b('Je m’habille', 'I get dressed'), b('Je pars à l’école', 'I go to school')],
        b('On commence par le réveil. Léo s’habille avant de partir.', 'Leo wakes up first. He gets dressed before he leaves.'), { icons: ['⏰', '👕', '🏫'] }),
      order(b('C’est l’heure du goûter. D’abord on lave les mains, puis on mange, puis on range.', 'It is snack time. First wash, then eat, then tidy up.'),
        [b('Je me lave les mains', 'I wash my hands'), b('Je prends mon goûter', 'I eat my snack'), b('Je range', 'I tidy up')],
        b('Se laver les mains vient avant le goûter.', 'Washing hands comes before snack time.'), { icons: ['🧼', '🍎', '🧺'] }),
      order(b('Au début il y a une graine. Puis une pousse apparaît et la plante grandit.', 'First there is a seed. Then a shoot appears and the plant grows.'),
        [b('Une graine', 'A seed'), b('Une petite pousse', 'A little shoot'), b('Une plante plus grande', 'A bigger plant')],
        b('La pousse sort après le semis.', 'The shoot comes out after sowing.'), { icons: ['🫘', '🌱', '🪴'] }),
      ask(b('Lina a déjà joué. Elle mange maintenant. Elle écoutera une histoire ensuite. Que fait-elle maintenant ?', 'Lina has played. She is eating now. She will listen to a story next. What is she doing now?'),
        [b('Jouer', 'Playing'), b('Manger', 'Eating'), b('Écouter l’histoire', 'Listening to the story')], 1,
        b('Maintenant, c’est le moment où Lina mange.', 'Now is the moment when Lina is eating.'), { icons: ['🧩', '🍎', '📖'] }),
      order(b('Le soir, Noa dîne, enfile son pyjama, puis se couche.', 'In the evening, Noah eats dinner, puts on pyjamas, then goes to bed.'),
        [b('Je dîne', 'I eat dinner'), b('Je mets mon pyjama', 'I put on my pyjamas'), b('Je me couche', 'I go to bed')],
        b('Le repas vient d’abord, et le coucher arrive à la fin.', 'Dinner comes first, and going to bed comes last.'), { icons: ['🍽️', '👕', '🌙'] }),
    ],
  },
  'londres-1666': {
    sources: [londonMuseum],
    rounds: [
      ask(b('Que montre ce document ancien ?', 'What does this old document show?'),
        [b('Un plan avec des rues et la Tamise', 'A map with streets and the Thames'), b('Une liste d’habitants', 'A list of residents'), b('Un portrait du roi', 'A portrait of the king')], 0,
        b('On peut suivre les rues dessinées et reconnaître la Tamise.', 'You can follow the streets and recognise the River Thames.'), { media: 'fire' }),
      order(b('Reconstruis l’histoire à partir des trois images.', 'Rebuild the story from the three pictures.'),
        [b('Le feu commence', 'The fire starts'), b('Le feu se propage', 'The fire spreads'), b('On rebâtit des maisons', 'People rebuild houses')],
        b('La reconstruction se fait après l’incendie.', 'Rebuilding takes place after the fire.'), { icons: ['🕯️', '🔥', '🧱'] }),
      ask(b('Que peut montrer le plan de la ville après l’incendie ?', 'What can the map of the city after the fire show?'),
        [b('Le bruit du feu', 'The sound of the fire'), b('La zone touchée dans la ville', 'The affected area in the city'), b('La voix d’un habitant', 'A resident’s voice')], 1,
        b('Un plan situe les lieux. Celui-ci permet de repérer la zone touchée.', 'A map locates places. This one helps identify the affected area.'), { media: 'fire' }),
      ask(b('Ce tableau représente l’incendie. Quel détail montre que le feu touche plusieurs bâtiments ?', 'This painting shows the fire. What detail suggests it affects several buildings?'),
        [b('Les barques', 'The boats'), b('L’eau de la Tamise', 'The water of the Thames'), b('Les flammes sur plusieurs toits', 'Flames over several rooftops')], 2,
        b('Les flammes sont visibles au-dessus de plusieurs bâtiments.', 'Flames appear above several buildings.'), { media: 'fire-painting' }),
      ask(b('Lequel de ces documents aiderait à connaître le récit d’une personne qui a vu le feu ?', 'Which document could tell us the story of someone who saw the fire?'),
        [b('Son journal écrit pendant l’incendie', 'Their diary written during the fire'), b('Un plan du métro actuel', 'A modern Underground map'), b('Une photo de Fulham aujourd’hui', 'A photo of Fulham today')], 0,
        b('Un journal écrit au moment du feu peut raconter ce qu’une personne a vécu.', 'A diary written at the time can tell us what someone experienced.'), { icons: ['📕', '🚇', '📷'] }),
    ],
  },
  'premier-vol': {
    sources: [flightArchive],
    rounds: [
      ask(b('Sur la photographie prise au premier envol motorisé des frères Wright, quel détail indique que l’appareil a quitté le sol ?', 'In the picture of the Wright brothers’ first powered take-off, which detail shows the aircraft has left the ground?'),
        [b('L’écart entre l’appareil et le rail', 'The gap between the aircraft and the rail'), b('Les vêtements de la personne debout', 'The standing person’s clothes'), b('La couleur du ciel', 'The colour of the sky')], 0,
        b('On distingue un espace entre l’appareil et son rail de départ.', 'There is a visible gap between the aircraft and its launching rail.'), { media: 'wright' }),
      order(b('Voici trois grandes étapes du travail des frères Wright. Remets-les dans l’ordre.', 'Here are three stages of the Wright brothers’ work. Put them in order.'),
        [b('Essayer des planeurs', 'Test gliders'), b('Préparer un appareil motorisé', 'Prepare a powered aircraft'), b('Faire un vol motorisé', 'Make a powered flight')],
        b('Les essais de planeurs ont aidé les frères à apprendre à contrôler l’appareil en vol.', 'Glider tests helped the brothers learn how to control an aircraft in flight.'), { icons: ['🪁', '🔧', '✈️'] }),
      ask(b('La photo saisit un seul instant. Quel document peut aider à connaître la durée du vol ?', 'The photo captures one instant. Which source could help us find the flight time?'),
        [b('Une carte du monde récente', 'A modern world map'), b('Une note d’essai qui indique le temps de vol', 'A test record giving the flight time'), b('Un dessin d’un aéroport moderne', 'A drawing of a modern airport')], 1,
        b('Pour connaître une durée, il faut une mesure ou un récit qui la mentionne.', 'To find a duration, look for a measurement or a written record that states it.'), { media: 'wright' }),
      ask(b('Le premier vol a lieu le 17 décembre 1903. Un télégramme annonce les essais du jour. Quel événement vient avant l’envoi de la nouvelle ?', 'The flight takes place on 17 December 1903. A telegram reports the day’s trials. What happens before the news is sent?'),
        [b('Les essais de vol', 'The trial flights'), b('La lecture du télégramme par la famille', 'The family reading the telegram'), b('Une exposition sur les frères Wright', 'An exhibition about the Wright brothers')], 0,
        b('Les essais sont réalisés avant que l’on puisse les raconter dans le télégramme.', 'The trials take place before they can be described in the telegram.')),
      ask(b('Comment choisir le document qui aide le mieux à répondre à « Qui se tient près de l’avion ? »', 'Which source best helps answer “Who is standing near the aircraft?”'),
        [b('Un calendrier sans légende', 'An unlabelled calendar'), b('La photo avec une légende qui identifie les deux frères', 'The photograph with a caption identifying the brothers'), b('Une liste de villes', 'A list of cities')], 1,
        b('La photo montre un homme debout. La légende de la Library of Congress l’identifie comme Wilbur Wright.', 'The photo shows a man standing. The Library of Congress caption identifies him as Wilbur Wright.'), { media: 'wright' }),
    ],
  },
  nil: {
    sources: [egyptArchive],
    rounds: [
      locate(b('Sur cette carte, touche l’endroit où le Nil rejoint la mer Méditerranée.', 'On this map, tap where the Nile meets the Mediterranean Sea.'), 'egypt', 'delta',
        b('Au nord, le Nil se divise en plusieurs bras dans le delta.', 'In the north, the Nile divides into several branches at the delta.')),
      ask(b('Sur la photographie, où voit-on le plus de cultures ?', 'Where does the photograph show the most crops?'),
        [b('Dans la bande sombre près du fleuve', 'In the dark strip along the river'), b('Au milieu du désert sec', 'In the middle of the dry desert'), b('Au-dessus des falaises', 'Above the cliffs')], 0,
        b('Les zones cultivées forment une bande qui suit le fleuve. L’eau rend les cultures possibles près des rives.', 'The farmland forms a strip along the river. Water makes farming possible along its banks.'), { media: 'nil' }),
      ask(b('Quelle association de documents aide à étudier les cultures de l’Égypte ancienne ?', 'Which pair of sources helps us study farming in ancient Egypt?'),
        [b('Une affiche de cinéma et un plan de Londres', 'A cinema poster and a map of London'), b('Une vue du Nil et une scène ancienne de récolte', 'A view of the Nile and an ancient harvest scene'), b('Une liste de noms de pharaons seulement', 'Only a list of pharaohs’ names')], 1,
        b('La photo situe le milieu. La scène ancienne montre des gestes de travail représentés à l’époque.', 'The photograph shows the landscape. The ancient scene depicts work at the time.'), { media: 'farm' }),
      order(b('Place les étapes d’une récolte dans l’ordre.', 'Put the stages of a harvest in order.'),
        [b('Semer les graines', 'Sow the seeds'), b('Laisser pousser les plantes', 'Let the plants grow'), b('Récolter les grains mûrs', 'Harvest the ripe grain')],
        b('On récolte après la croissance des plantes.', 'The crop is harvested after the plants have grown.'), { icons: ['🫘', '🌱', '🌾'] }),
      ask(b('La photographie du Nil a été prise récemment. Que peut-elle nous aider à comprendre sur le passé ?', 'The photograph of the Nile was taken recently. What can it help us understand about the past?'),
        [b('Le nom d’un ancien cultivateur', 'The name of an ancient farmer'), b('La durée exacte d’une ancienne récolte', 'Exactly how long an ancient harvest lasted'), b('Le contraste entre la vallée du fleuve et le désert', 'The contrast between the river valley and the desert')], 2,
        b('Une photo actuelle renseigne sur des caractéristiques du paysage. Un document ancien peut compléter ce renseignement.', 'A modern photograph shows features of the landscape. An ancient source can add more information.'), { media: 'nil' }),
    ],
  },
  rome: {
    sources: [lyonArchive, londonWall],
    rounds: [
      locate(b('Lugdunum est l’ancien nom romain de Lyon. Retrouve la ville en Gaule, au sud de la Manche.', 'Lugdunum is the Roman name for Lyon. Find the city in Gaul, south of the Channel.'), 'rome', 'lyon', b('Lyon se trouve au confluent du Rhône et de la Saône.', 'Lyon stands where the Rhône and Saône meet.')),
      locate(b('Les Romains appelaient Londres Londinium. Repère la ville qui se trouve en Bretagne romaine.', 'The Romans called London Londinium. Find it in Roman Britain.'), 'rome', 'london', b('Londres s’est développée sur la Tamise.', 'London developed on the River Thames.')),
      ask(b('Quel détail montre que l’aqueduc permettait à l’eau de traverser un creux du terrain ?', 'Which detail shows that the aqueduct helped water cross a dip in the land?'),
        [b('Le passage haut porté par les arches', 'The high channel supported by arches'), b('Le chemin moderne devant l’ouvrage', 'The modern path in front of it'), b('La végétation au pied des pierres', 'The plants at the bottom of the stones')], 0,
        b('Les arches soutenaient la conduite pour que l’eau garde une pente douce.', 'The arches supported the channel so the water could keep flowing down a gentle slope.'), { media: 'aqueduct' }),
      ask(b('Quel vestige de Londinium renseigne directement sur la défense de la ville ?', 'Which remains in Londinium are direct evidence of the city’s defences?'),
        [b('Un morceau de vaisselle', 'A piece of pottery'), b('Le mur romain de Londres', 'The Roman wall in London'), b('Des places assises du théâtre de Lyon', 'Seats in the theatre in Lyon')], 1,
        b('Le mur faisait partie des défenses de Londinium. Un objet trouvé en ville peut nous renseigner sur d’autres aspects de la vie.', 'The wall was part of Londinium’s defences. Finds from the city can tell us about other parts of life.'), { media: 'wall' }),
      ask(b('Quel indice permet de reconnaître un espace prévu pour des spectateurs ?', 'Which evidence identifies a space built for spectators?'),
        [b('Une conduite d’eau fermée', 'An enclosed water channel'), b('Une tour isolée', 'An isolated tower'), b('Des rangées de gradins tournées vers un espace commun', 'Rows of seats facing a shared space')], 2,
        b('Dans le théâtre de Lyon, les gradins donnent sur la scène. Leur disposition indique où se plaçait le public.', 'In the Lyon theatre, the seats face the stage. Their layout shows where the audience sat.'), { media: 'theatre' }),
      ask(b('Quel document faudrait-il ajouter pour savoir si Londinium possédait aussi un lieu de spectacle ?', 'Which source would help show whether Londinium also had a place for public entertainment?'),
        [b('Les traces de l’amphithéâtre découvert à Londres', 'The remains of the amphitheatre found in London'), b('Une carte moderne du métro parisien', 'A modern Paris Métro map'), b('Un détail du même théâtre de Lyon', 'A close-up of the same theatre in Lyon')], 0,
        b('L’amphithéâtre de Londres apporte une preuve indépendante, située dans la ville étudiée.', 'London’s amphitheatre is independent evidence located in the city being studied.'), {
          documents: [doc(b('Londres · Sous le Guildhall', 'London · Below Guildhall'), b('Des fouilles révèlent des vestiges d’une arène romaine.', 'Excavations reveal the remains of a Roman arena.'))],
        }),
      ask(b('La carte relie plusieurs villes. Quelle conclusion peux-tu défendre avec une preuve dans les deux villes ?', 'The map links several cities. Which conclusion can you support with evidence from both places?'),
        [b('Toutes les maisons des deux villes se ressemblaient', 'All houses in both cities looked alike'), b('Les deux villes avaient des lieux de spectacle', 'Both cities had places for entertainment'), b('Les deux villes possédaient le même aqueduc', 'Both cities had the same aqueduct')], 1,
        b('Le théâtre de Lyon et l’amphithéâtre de Londres attestent l’existence de lieux de spectacle dans les deux villes.', 'The Lyon theatre and the London amphitheatre show that both cities had places for entertainment.'), {
          documents: [
            doc(b('Lyon · Théâtre', 'Lyon · Theatre'), b('Gradins et espace de scène.', 'Tiered seats and stage area.')),
            doc(b('Londres · Amphithéâtre', 'London · Amphitheatre'), b('Vestiges d’une arène romaine.', 'Remains of a Roman arena.')),
          ],
        }),
    ],
  },
  'moyen-age': {
    sources: [medievalArchive],
    rounds: [
      locate(b('Où une famille paysanne se rend-elle pour cultiver les céréales ?', 'Where would a farming family go to grow grain?'), 'manor', 'fields', b('Les champs se trouvent à côté du village sur ce plan de seigneurie.', 'The fields lie next to the village on this model manor map.')),
      locate(b('Sur ce plan, trouve le bâtiment où l’on peut moudre le grain.', 'On this map, find the building where grain can be ground.'), 'manor', 'mill', b('Un moulin peut utiliser la force de l’eau pour faire tourner ses meules.', 'A watermill can use the force of water to turn its millstones.')),
      ask(b('Dans cette image du mois d’octobre, quel détail montre un travail agricole ?', 'In this picture for October, which detail shows farming?'),
        [b('Une personne qui sème et une terre travaillée', 'A person sowing seed and worked ground'), b('Seulement les tours du château', 'Only the castle towers'), b('Le cadre décoré de la page', 'The decorated page border')], 0,
        b('La scène associe le geste de semer et le travail de la terre. C’est une image de manuscrit réalisée au XVe siècle.', 'The scene shows sowing seed and working the ground. It is an image from a 15th-century manuscript.'), { media: 'october' }),
      ask(b('Quel indice aiderait à savoir ce que certains habitants devaient au seigneur ?', 'What evidence could show what some villagers owed the lord?'),
        [b('Un dessin moderne du village', 'A modern drawing of the village'), b('Une pierre trouvée dans le chemin', 'A stone found in the road'), b('Un registre qui note des redevances', 'A register of payments or dues')], 2,
        b('Un registre donne un aperçu des obligations notées dans une seigneurie particulière.', 'A register documents obligations in a particular manor.'), { documents: [doc(b('Registre · Fonction du document', 'Register · Purpose'), b('On y note des sommes ou des quantités dues.', 'It records sums or quantities owed.'))] }),
      order(b('Associe les étapes du trajet du grain, du champ au pain.', 'Put the stages of grain’s journey from field to bread in order.'),
        [b('Récolter le grain', 'Harvest the grain'), b('Moudre le grain', 'Grind the grain'), b('Faire du pain avec la farine', 'Make bread from flour')],
        b('Le moulin produit la farine que l’on peut ensuite utiliser pour faire le pain.', 'The mill produces flour that can then be used for bread.'), { icons: ['🌾', '⚙️', '🍞'] }),
    ],
  },
};
