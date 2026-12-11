export const passages = [
  {
    title: 'Une ombre qui grandit',
    subject: 'Sciences',
    paragraphs: [
      `Dans une salle sombre, Inès allume une lampe de poche et la dirige vers un mur blanc. Elle place une figurine entre la lampe et le mur. Une forme sombre apparaît sur le mur. La figurine arrête une partie de la lumière. La zone qui reçoit moins de lumière forme son ombre.`,
      `Inès rapproche la figurine de la lampe. Le mur et la lampe restent à la même place. L’ombre grandit. Puis Inès rapproche la figurine du mur. Cette fois, son ombre devient plus petite. Pourtant, la figurine garde toujours la même taille. C’est la place de l’objet entre la lampe et le mur qui change la taille de l’ombre.`,
      `Pour vérifier son idée, Inès recommence avec un carton rond. Elle marque au sol les endroits où elle place le carton. Son camarade dessine le bord de l’ombre sur une feuille fixée au mur. Ils peuvent alors comparer leurs dessins. En gardant la lampe et le mur à la même place, ils étudient une seule chose à la fois.`,
    ],
    questions: [
      { prompt: 'Où l’ombre apparaît-elle ?', choices: ['Sur la lampe', 'Sur le mur', 'Sous la figurine'], answer: 1, feedback: 'Le mur blanc sert d’écran.' },
      { prompt: 'Quand l’ombre grandit-elle ?', choices: ['Quand la figurine est rapprochée du mur', 'Quand la lampe est éteinte', 'Quand la figurine est rapprochée de la lampe'], answer: 2, feedback: 'À distance fixe entre la lampe et le mur, approcher la figurine de la lampe agrandit l’ombre.' },
      { prompt: 'Pourquoi Inès et son camarade laissent-ils la lampe et le mur à la même place ?', choices: ['Pour étudier seulement l’effet de la position de l’objet', 'Pour que toutes les ombres aient la même taille', 'Pour faire briller la lampe plus fort'], answer: 0, feedback: 'Ils changent un seul élément pour comprendre son effet.' },
    ],
  },
  {
    title: 'Une lampe et un interrupteur',
    subject: 'Sciences',
    paragraphs: [
      `Au début de la séance, un groupe reçoit une pile, une petite lampe, des fils et un interrupteur. Les élèves doivent construire un montage qui permet d’allumer puis d’éteindre la lampe. Ils relient les deux bornes de la pile à la lampe en passant par l’interrupteur. Quand les fils forment une boucle complète et que l’interrupteur est fermé, la lampe s’allume.`,
      `Un élève ouvre l’interrupteur. La lampe s’éteint aussitôt. La pile et les fils sont toujours là, mais la boucle est coupée. Le courant électrique ne peut plus circuler dans cette boucle. Quand l’élève ferme l’interrupteur, la boucle se referme et la lampe se rallume.`,
      `Un autre groupe ferme son interrupteur et sa lampe reste éteinte. Les élèves découvrent qu’un fil est mal fixé. Ils le remettent en place et la lampe se met à briller. Pour expliquer le problème, ils dessinent le montage sous la forme d’un schéma. Ils y représentent la pile, la lampe et l’interrupteur par des symboles. Ils dessinent aussi le fil mal fixé pour montrer exactement où le circuit était coupé.`,
    ],
    questions: [
      { prompt: 'Qu’est-ce qui a provoqué la panne dans le deuxième groupe ?', choices: ['Un interrupteur ouvert', 'Une lampe trop grande', 'Un fil mal fixé'], answer: 2, feedback: 'Le fil mal fixé coupait la boucle, même avec l’interrupteur fermé.' },
      { prompt: 'Dans le texte, que veut dire « circuit ouvert » ?', choices: ['La boucle est coupée', 'La lampe est démontée', 'La pile est neuve'], answer: 0, feedback: 'Une coupure suffit à empêcher le courant de circuler dans la boucle.' },
      { prompt: 'À quoi sert le schéma réalisé à la fin ?', choices: ['À mesurer la lumière de la lampe', 'À montrer les connexions et à situer la coupure', 'À mesurer la longueur des fils'], answer: 1, feedback: 'Les symboles et les traits montrent comment les composants sont reliés.' },
    ],
  },
  {
    title: 'De Londres à Paris par le train',
    subject: 'Géographie',
    source: ['Eurostar', 'https://www.eurostar.com/fr-fr/travel-info/timetable/8727100/7015400/paris-gare-du-nord/london-st-pancras-intl'],
    paragraphs: [
      `Pour préparer un voyage, une classe observe une carte du trajet entre Londres et Paris. La ligne relie la gare de Saint-Pancras, à Londres, à la gare du Nord, à Paris. Entre les deux villes, la Manche sépare la Grande-Bretagne du continent européen. Vu sur une carte simple, le trait qui représente la voie ferrée semble traverser la mer. En réalité, le train emprunte le tunnel sous la Manche.`,
      `La carte montre le trajet, mais elle ne donne pas tous les renseignements utiles pour le voyage. Un horaire indique le départ et l’arrivée. Pour calculer la durée, il faut tenir compte de l’heure locale. Paris a une heure d’avance sur Londres. Si le départ est indiqué à neuf heures à Londres et l’arrivée à midi à Paris, il s’est écoulé deux heures.`,
      `Les élèves comparent ensuite le train et un trajet en voiture suivi d’une traversée en bateau. Sur la carte du train, ils cherchent les deux gares et la sortie du tunnel. Sur la carte du trajet en bateau, ils doivent repérer un port de chaque côté de la Manche. Leurs deux trajets relient les mêmes villes, mais ils empruntent des réseaux différents.`,
    ],
    questions: [
      { prompt: 'Quel espace géographique sépare la Grande-Bretagne du continent sur ce trajet ?', choices: ['La Manche', 'La Tamise', 'La mer Méditerranée'], answer: 0, feedback: 'Le train traverse la Manche en passant par le tunnel.' },
      { prompt: 'Pourquoi le voyage de l’exemple dure-t-il deux heures ?', choices: ['Le train passe par deux gares', 'Le tunnel prend une heure', 'Il faut tenir compte de l’heure de décalage entre Londres et Paris'], answer: 2, feedback: 'À neuf heures à Londres, il est déjà dix heures à Paris.' },
      { prompt: 'Quels lieux faut-il chercher en plus pour le trajet en bateau ?', choices: ['Deux aéroports', 'Un port de chaque côté de la Manche', 'Deux sorties de tunnel'], answer: 1, feedback: 'La traversée en bateau commence et se termine dans un port.' },
    ],
  },
  {
    title: 'Retrouver le sel dans l’eau',
    subject: 'Sciences',
    paragraphs: [
      `Dans une classe, Lina verse une cuillère de sel dans un verre d’eau. Les grains sont visibles au fond du verre. Elle mélange avec une cuillère jusqu’à ce qu’elle ne voie plus de grains. L’eau reste transparente. Son voisin pense que le sel a disparu. Lina lui propose une expérience pour vérifier si le sel est encore présent dans l’eau.`,
      `Les élèves préparent deux coupelles identiques et y versent la même quantité de liquide. La première contient de l’eau du verre où le sel a été mélangé. La deuxième contient de l’eau distillée. Les deux coupelles sont posées côte à côte. Après plusieurs jours, une partie de l’eau s’est évaporée et de petits cristaux blancs sont visibles dans la première coupelle. Quand toute l’eau s’est évaporée, la deuxième coupelle ne laisse pas de dépôt visible.`,
      `Le résultat aide à comprendre la différence entre se dissoudre et s’évaporer. Le sel s’était dissous dans le liquide. Il était toujours présent, bien que ses grains ne soient plus visibles. Quand l’eau s’est transformée en vapeur et a quitté la coupelle, le sel est resté. Au début, Lina aurait aussi pu verser l’eau salée dans un filtre à café. Le sel dissous aurait traversé le filtre avec l’eau. Le filtre aurait été utile pour retenir des grains de sable, par exemple.`,
    ],
    questions: [
      { prompt: 'Dans quelle coupelle les cristaux apparaissent-ils ?', choices: ['Dans les deux coupelles', 'Dans celle qui contenait l’eau salée', 'Dans celle qui contenait l’eau distillée'], answer: 1, feedback: 'Le dépôt visible correspond au sel resté après l’évaporation de l’eau.' },
      { prompt: 'Pourquoi le texte dit-il que le sel s’est « dissous » ?', choices: ['Il est toujours dans l’eau, même si on ne voit plus ses grains', 'Il s’est changé en vapeur', 'Le verre l’a absorbé'], answer: 0, feedback: 'Un solide dissous peut être invisible et rester présent dans le liquide.' },
      { prompt: 'Quel résultat attendrait-on en filtrant de l’eau qui contient du sel dissous et du sable ?', choices: ['Le sel et le sable restent tous les deux dans le filtre', 'Le sel reste dans le filtre et le sable le traverse', 'Le sable reste dans le filtre et le sel le traverse avec l’eau'], answer: 2, feedback: 'Le filtre retient les grains de sable. Le sel dissous passe avec l’eau.' },
    ],
  },
  {
    title: 'La barrière mobile de la Tamise',
    subject: 'Sciences et géographie',
    source: ['Environment Agency', 'https://www.gov.uk/guidance/the-thames-barrier'],
    paragraphs: [
      `À Woolwich, à l’est de Londres, une barrière mobile traverse la Tamise. Elle possède dix portes en acier. Dans des conditions habituelles, la barrière reste ouverte. Certains passages de la barrière permettent alors aux bateaux de suivre le fleuve. Lorsqu’une montée exceptionnelle des eaux est prévue du côté de la mer, les portes se mettent en position pour fermer le passage de l’eau.`,
      `Le moment choisi pour cette fermeture compte beaucoup. Si une forte marée risque de faire remonter l’eau vers la ville, les équipes agissent avant l’arrivée du niveau le plus élevé. Pour prendre leur décision, elles suivent des mesures prises à différents endroits. Elles examinent notamment la hauteur de la marée attendue et le débit du fleuve. Ces renseignements aident à prévoir si l’eau risque de déborder.`,
      `Après le passage de la marée haute, la barrière reste fermée quelque temps. Les équipes attendent que le niveau baisse du côté de la mer. Quand les conditions permettent de rouvrir les portes, l’eau retenue du côté de la ville peut reprendre son chemin vers la mer. Ouvrir et fermer la barrière sont donc deux décisions distinctes qui dépendent de la manière dont l’eau se déplace. Des ouvrages comme celui de Woolwich font partie d’un ensemble de protections qui comprend aussi des murs et des digues le long du fleuve.`,
    ],
    questions: [
      { prompt: 'Que surveillent les équipes avant de fermer la barrière ?', choices: ['Le nombre de bateaux et leur taille', 'Le vent dans le centre de Londres uniquement', 'La hauteur de la marée et le débit du fleuve'], answer: 2, feedback: 'Les équipes comparent des renseignements sur l’eau qui arrive de la mer et celle qui s’écoule dans le fleuve.' },
      { prompt: 'Pourquoi les équipes ferment-elles la barrière avant le niveau le plus élevé ?', choices: ['Pour faciliter le passage des bateaux', 'Pour freiner la remontée de l’eau avant qu’elle ne menace la ville', 'Pour accélérer le courant vers la ville'], answer: 1, feedback: 'Le niveau prévu peut être dangereux. La barrière agit avant que l’eau ne l’atteigne.' },
      { prompt: 'Quel autre élément fait partie des protections décrites ?', choices: ['Des murs et des digues', 'Des barrages dans toutes les rues', 'Des réservoirs sur les bateaux'], answer: 0, feedback: 'Le dernier paragraphe cite aussi les digues et les murs le long du fleuve.' },
    ],
  },
  {
    title: 'L’école au temps de Jules Ferry',
    subject: 'Histoire',
    source: ['Cour des comptes', 'https://www.vie-publique.fr/files/rapport/pdf/184000627.pdf#page=153'],
    paragraphs: [
      `Dans une salle de classe française de la fin du dix-neuvième siècle, une photographie montre des rangées de pupitres, un tableau noir et plusieurs enfants assis face à leur maître. Cette image donne des indices sur la manière dont l’espace est organisé. Pour comprendre qui doit recevoir une instruction et dans quelles conditions, il faut toutefois rechercher un document d’un autre type. Les lois scolaires de l’époque éclairent ces questions.`,
      `En mille huit cent quatre-vingt-un, une loi rend l’enseignement primaire gratuit dans les écoles publiques. Une deuxième loi est votée l’année suivante. Elle rend l’instruction obligatoire pour les filles et les garçons de six à treize ans. Les enfants peuvent être instruits dans une école ou dans leur famille. L’obligation concerne donc l’instruction. La même loi organise aussi un enseignement laïque dans les écoles publiques.`,
      `Une loi explique ce que les autorités décident, mais elle ne raconte pas à elle seule une journée d’école. Une photographie montre une classe précise à un moment donné. Pour étudier l’application réelle des lois, il faudrait encore consulter, par exemple, les registres de présence ou des cahiers d’élèves. Ces documents peuvent indiquer qui venait en classe et ce qu’on y apprenait. Même avec plusieurs documents, le chercheur doit se demander si la situation observée dans cette école ressemble à celle d’autres écoles à la même époque.`,
    ],
    questions: [
      { prompt: 'Que rend gratuite la première loi décrite ?', choices: ['L’enseignement primaire dans les écoles publiques', 'Tous les livres des familles', 'L’ensemble des études universitaires'], answer: 0, feedback: 'Le deuxième paragraphe précise le niveau d’enseignement et le type d’école concernés.' },
      { prompt: 'Pourquoi le texte distingue-t-il instruction obligatoire et présence à l’école ?', choices: ['Seuls les garçons étaient concernés', 'La présence dépendait de la taille de la classe', 'Les enfants pouvaient aussi être instruits dans leur famille'], answer: 2, feedback: 'C’est l’instruction qui est obligatoire. Elle peut être donnée dans une école ou en famille.' },
      { prompt: 'Quel document aiderait le mieux à vérifier si les enfants venaient régulièrement en classe ?', choices: ['Une photographie des pupitres', 'Un registre de présence', 'Le texte de la loi sur la gratuité'], answer: 1, feedback: 'Le registre indique les présences enregistrées dans cette école au fil du temps.' },
    ],
  },
  {
    title: 'Ce que racontent les fossiles',
    subject: 'Sciences',
    source: ['Muséum national d’Histoire naturelle', 'https://www.mnhn.fr/fr/qu-est-ce-qu-un-fossile'],
    paragraphs: [
      `Au cours d’une sortie, une classe observe un bloc de roche dans lequel apparaissent des formes de coquilles. À première vue, ces formes ressemblent à des coquillages déposés sur une plage. Pourtant, elles sont prises dans la roche. Il s’agit de fossiles. Un fossile peut être un reste conservé, comme une partie de coquille, ou une trace laissée par un organisme, comme une empreinte de pas.`,
      `Pour qu’une trace se conserve, il faut des conditions particulières. Imaginons une empreinte dans de la boue. Si celle-ci est rapidement recouverte par d’autres sédiments, elle peut être protégée de ce qui l’effacerait à la surface. Les dépôts s’accumulent et peuvent, avec le temps, former une roche. Bien plus tard, l’érosion ou des travaux peuvent exposer à nouveau une partie de cette roche. Les chercheurs peuvent alors regarder la forme de l’empreinte et la comparer à d’autres.`,
      `Plusieurs fossiles observés ensemble renseignent parfois sur un ancien milieu. Des restes d’animaux marins dans une couche de roche permettent d’envisager qu’elle s’est formée dans un environnement marin. Pour vérifier cette idée, les scientifiques étudient aussi la roche et la position des fossiles dans les différentes couches. Leurs indices ne disent pas tout. Les organismes à corps mou laissent, en général, moins de restes reconnaissables que ceux qui possèdent une coquille ou des os. Une collection de fossiles donne ainsi des informations sur un milieu passé, mais elle ne représente qu’une partie des êtres vivants présents à l’époque.`,
    ],
    questions: [
      { prompt: 'Quelle observation correspond à un fossile qui est une trace ?', choices: ['Une coquille ramassée sur la plage ce matin', 'Une empreinte de pas conservée dans la roche', 'Une feuille fraîche tombée sur la roche'], answer: 1, feedback: 'L’empreinte témoigne du passage d’un organisme dont le corps n’a pas forcément été conservé.' },
      { prompt: 'Quel autre indice peut aider à vérifier l’hypothèse d’un milieu marin ?', choices: ['La nature de la roche et la position des fossiles dans les couches', 'Le nombre de visiteurs du site', 'La distance actuelle du site au musée'], answer: 0, feedback: 'Les chercheurs croisent ce qu’ils observent dans la roche, dans les couches et parmi les fossiles.' },
      { prompt: 'Pourquoi certains animaux d’un ancien milieu peuvent-ils manquer dans une collection de fossiles ?', choices: ['Tous les fossiles disparaissent à la lumière', 'On ne peut trouver que des animaux qui vivaient sur terre', 'Leurs parties molles ont pu laisser très peu de traces reconnaissables'], answer: 2, feedback: 'Les êtres vivants ne laissent pas tous des traces qui se conservent aussi facilement.' },
    ],
  },
  {
    title: 'De la rivière au robinet',
    subject: 'Géographie et sciences',
    source: ['Eaufrance', 'https://www.eaufrance.fr/t3r2-lalimentation-en-eau-potable'],
    paragraphs: [
      `Un robinet fournit de l’eau en quelques secondes, alors que le parcours de cette eau peut avoir commencé bien loin de la maison. Selon le territoire, le service de l’eau la prélève dans une rivière, un lac ou une réserve souterraine. Le lieu de prélèvement s’appelle le captage. Des canalisations conduisent ensuite l’eau vers des installations où sa qualité est contrôlée et, si nécessaire, améliorée avant sa distribution.`,
      `Une eau transparente peut contenir des substances dissoutes ou des êtres vivants microscopiques. L’œil ne suffit donc pas pour dire qu’elle est potable. Le traitement dépend de l’origine et de la qualité de l’eau. Dans certaines installations, on fait d’abord déposer au fond d’un bassin une partie des particules, puis l’eau passe à travers des filtres. Une étape de désinfection peut ensuite éliminer ou rendre inactifs des micro-organismes. Des analyses permettent de vérifier que l’eau distribuée respecte les règles de qualité.`,
      `Toutes ces étapes se déroulent en amont du robinet. L’eau traitée peut être stockée dans un réservoir avant d’être envoyée vers les logements par un réseau de canalisations. Après usage, une grande partie de l’eau rejoint un autre réseau, celui des eaux usées. Elle est alors dirigée vers une station d’épuration avant d’être rendue au milieu naturel.`,
      `Sur un schéma, les deux réseaux peuvent se croiser sous une même rue. Ils n’ont pourtant pas la même fonction. Suivre les flèches aide à distinguer le trajet de l’eau destinée à la consommation de celui de l’eau qui repart après avoir été utilisée.`,
    ],
    questions: [
      { prompt: 'Qu’est-ce qu’un captage, d’après le texte ?', choices: ['Le réservoir qui contient les eaux usées', 'La dernière étape de la désinfection', 'Le lieu où l’eau est prélevée'], answer: 2, feedback: 'Le captage se situe au début du parcours, avant le traitement et la distribution.' },
      { prompt: 'Pourquoi une eau transparente doit-elle quand même être contrôlée ?', choices: ['Elle peut contenir des éléments invisibles à l’œil nu', 'Elle est toujours trop chaude', 'Elle ne peut jamais passer dans des filtres'], answer: 0, feedback: 'Des micro-organismes et certaines substances dissoutes restent invisibles.' },
      { prompt: 'Quelle suite décrit le trajet d’une eau déjà utilisée dans le cas présenté ?', choices: ['Captage → château d’eau → robinet', 'Canalisations des eaux usées → station d’épuration → milieu naturel', 'Rivière → usine d’eau potable → logement'], answer: 1, feedback: 'Le troisième paragraphe distingue le parcours après usage du réseau de distribution.' },
    ],
  },
  {
    title: 'Trois dates pour comprendre la République',
    subject: 'Histoire',
    source: ['Éduscol', 'https://eduscol.education.gouv.fr/sites/default/files/document/l-idee-republicaine-2024-72816.pdf'],
    paragraphs: [
      `Sur une frise de l’histoire de France, trois dates signalent la naissance de républiques différentes. En mille sept cent quatre-vingt-douze, pendant la Révolution française, la monarchie est abolie et la Première République commence. Les Français ne conservent pas le même régime politique pendant tout le siècle suivant. Entre ces républiques se succèdent d’autres régimes, dont deux empires. Sur la frise, laisser de la place entre les dates permet de représenter ces changements.`,
      `En mille huit cent quarante-huit, la révolution de février conduit à la Deuxième République. Le suffrage universel masculin est instauré. Le mot « universel » élargit alors fortement le nombre d’électeurs, mais le mot « masculin » montre la limite de cette mesure : les femmes sont exclues du vote. Au cours de la même année a lieu l’abolition de l’esclavage dans les colonies françaises. Replacer ces deux décisions dans l’année aide à comprendre pourquoi cette période est étudiée pour l’histoire des droits.`,
      `La Deuxième République prend fin avec l’établissement du Second Empire. Puis, en mille huit cent soixante-dix, la Troisième République est proclamée. Pour un élève qui lit une frise, la répétition du mot « République » peut donner l’impression d’un seul régime continu. Il faut regarder la succession des événements et les périodes qui les séparent.`,
      `Les documents historiques apportent des précisions que la frise seule ne donne pas. Une loi, une affiche ou un bulletin de vote peut montrer comment une décision a été annoncée ou appliquée. En associant un document à une date correctement située, on comprend à la fois quand le changement a lieu, ce qu’il transforme et quelles personnes sont concernées.`,
    ],
    questions: [
      { prompt: 'Quelle République commence en mille huit cent quarante-huit ?', choices: ['La Première République', 'La Troisième République', 'La Deuxième République'], answer: 2, feedback: 'La Première commence en mille sept cent quatre-vingt-douze. La Troisième est proclamée en mille huit cent soixante-dix.' },
      { prompt: 'Quel mot permet de comprendre qui reste exclu du suffrage en mille huit cent quarante-huit ?', choices: ['Masculin', 'Universel', 'Suffrage'], answer: 0, feedback: 'Le mot « masculin » indique que les femmes n’obtiennent pas le droit de vote à cette date.' },
      { prompt: 'Pourquoi placer aussi le Second Empire sur la frise ?', choices: ['Pour montrer que la Première République débute après l’Empire', 'Pour montrer qu’un autre régime sépare la Deuxième et la Troisième République', 'Pour montrer que la Deuxième et la Troisième République commencent la même année'], answer: 1, feedback: 'Le Second Empire se situe entre ces deux régimes républicains.' },
    ],
  },
  {
    title: 'Lire les traces du chemin de fer',
    subject: 'Histoire et géographie',
    source: ['Musée d’Orsay', 'https://www.musee-orsay.fr/fr/oeuvres/gare-de-chemin-de-fer-du-nord-88107'],
    paragraphs: [
      `Au dix-neuvième siècle, le développement du chemin de fer transforme les déplacements et l’aspect de certaines villes. Une gare relie un quartier à d’autres territoires. Autour des voies peuvent s’installer des entrepôts, des ateliers ou des commerces. Pour étudier ces changements, les élèves comparent des documents de formes différentes. Leur enquête commence par deux plans de la même ville, dessinés à plusieurs années de distance.`,
      `Sur le premier plan, le quartier comporte surtout des rues étroites. Sur le second apparaissent des voies ferrées et une grande place devant une gare. Pour vérifier qu’ils observent bien le même secteur, les élèves repèrent un pont et une rue présents sur les deux plans. Ensuite, ils examinent les dates. Le deuxième plan a été réalisé après l’ouverture de la gare. Ils peuvent donc situer plusieurs transformations dans le temps.`,
      `Une photographie ancienne apporte d’autres indices. Elle montre la façade de la gare et des véhicules qui circulent sur la place. Toutefois, le photographe a choisi son point de vue. Les rues hors de l’image, la fréquentation de la gare au cours d’une semaine ou les conditions de travail des ouvriers restent difficiles à connaître à partir de cette seule photographie. Un horaire, un registre ou des témoignages apporteraient d’autres renseignements.`,
      `Les élèves pourraient conclure que la gare a provoqué à elle seule tous les changements visibles dans le quartier. Cette explication serait trop rapide. La croissance de la population, l’activité économique et les décisions d’aménagement ont aussi pu jouer un rôle. Les documents permettent d’établir certains changements observables et de proposer des hypothèses sur leurs causes. Une conclusion précise indique ce qui a été vérifié et les questions qui restent ouvertes. C’est ainsi que les élèves passent de la comparaison des images à une enquête sur le passé.`,
    ],
    questions: [
      { prompt: 'Comment les élèves vérifient-ils qu’ils regardent le même secteur ?', choices: ['Ils repèrent un pont et une rue présents sur les deux plans', 'Ils comparent seulement la couleur des plans', 'Ils cherchent la gare sur le premier plan'], answer: 0, feedback: 'Le pont et la rue servent de repères communs entre les deux représentations.' },
      { prompt: 'Quelle information la photographie seule permet-elle d’observer directement ?', choices: ['Le nombre total de voyageurs par semaine', 'La durée de travail des ouvriers', 'L’aspect de la façade de la gare'], answer: 2, feedback: 'La façade est dans le cadre. Les autres informations nécessitent des documents complémentaires.' },
      { prompt: 'Quelle conclusion est la mieux justifiée par les documents décrits ?', choices: ['La gare a causé à elle seule toutes les transformations', 'Le quartier a changé et plusieurs causes peuvent être étudiées', 'Les plans établissent à eux seuls les conditions de travail des ouvriers'], answer: 1, feedback: 'Les documents montrent certains changements. Attribuer une cause exige davantage d’indices.' },
    ],
  },
];
