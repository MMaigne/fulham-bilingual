# Fulham Bilingual

Jeux et ressources pédagogiques interactives pour Reception à Year 6. Le site est bilingue, en libre accès et sans compte.

[Ouvrir le site sur GitHub Pages](https://mmaigne.github.io/fulham-bilingual/)

## Explore la France

Le jeu Year 6 propose les 13 régions de métropole, 11 villes, les 5 DROM et 4 espaces maritimes. Il se joue au clic, au toucher ou au clavier.

| Mode | Fonctionnement |
| --- | --- |
| Découverte | Sélectionner un lieu sur la carte ou dans la liste et lire son nom et un repère géographique. |
| Entraînement | Les questions sont mélangées. L’élève peut réessayer, demander un indice et consulter son score au premier essai. |
| Défi | Un essai par question. Les étoiles dépendent du score. À score égal, le temps départage les records. |

Les favoris, la langue et les records sont conservés dans le navigateur.

## Géographie de l’Europe

- **Capitales d’Europe et Drapeaux d’Europe** proposent une découverte pour les Year 5/CM1 et trois niveaux pour les Year 6/CM2. Chaque manche contient dix questions, puis les erreurs peuvent être rejouées.
- **Défi Europe** associe un drapeau à son pays puis demande de repérer sa capitale sur la carte. Le point est gagné si les deux réponses sont justes au premier essai.
- Le périmètre suit les 44 États de la région Europe de la [classification M49 de l’ONU](https://unstats.un.org/unsd/methodology/m49/overview), auxquels s’ajoute Chypre pour inclure tous les États de l’Union européenne.
- La carte exploite les [contours Natural Earth au 1:50 millions](https://www.naturalearthdata.com/downloads/50m-cultural-vectors/50m-admin-0-countries-2/) et les drapeaux viennent de [Flagpedia](https://flagpedia.net/download). Les fichiers sont hébergés avec le jeu.
- Pour régénérer la carte, télécharger le [GeoJSON Natural Earth v5.1.2](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_50m_admin_0_countries.geojson) puis lancer `python3 tools/build_europe_map.py ne_50m_admin_0_countries.geojson`.

## Ajouter un jeu

1. Créer la page d’entrée du jeu, puis placer ses scripts, ses styles et ses données dans un dossier dédié sous `games/`.
2. Ajouter une entrée dans [catalogue.js](catalogue.js) avec un identifiant stable, ses niveaux, sa matière, son URL relative et ses libellés français et anglais.
3. Utiliser [preferences.js](lib/preferences.js) si le jeu propose des records. Déclarer les manches dans le catalogue pour y afficher les étoiles gagnées.

Le site repose sur des fichiers statiques et des modules JavaScript natifs. Pour l’essayer en local, lancer `python3 -m http.server 8000` à la racine et ouvrir `http://localhost:8000/`. GitHub Pages sert les fichiers du dépôt sans étape de compilation.

## Cartographie

- Les frontières des 13 régions et les 5 contours ultramarins proviennent des [contours administratifs 2026 d’IGN / Etalab](https://www.data.gouv.fr/datasets/contours-administratifs), généralisation à 100 m. Le jeu projette et arrondit ces contours pour les afficher en SVG. Jeu source et données régionales transformées disponibles sous [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). [Télécharger le GeoJSON source](https://etalab-datasets.geo.data.gouv.fr/contours-administratifs/2026/geojson/regions-100m.geojson).
- Le fond du planisphère utilise [Natural Earth, terres émergées au 1:110 millions](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/), dans le [domaine public](https://www.naturalearthdata.com/about/terms-of-use/). [Télécharger le GeoJSON source](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_land.geojson).
- Les contours agrandis des DROM sont ajustés individuellement à leur vignette. Les points sur le planisphère donnent leur emplacement relatif.

Régénérer la géométrie du jeu après téléchargement des deux fichiers GeoJSON avec `python3 tools/build_france_map.py regions-100m.geojson ne_110m_land.geojson`. La géométrie livrée est locale au site.
