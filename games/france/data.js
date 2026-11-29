const regions = [
  ['53', 'Bretagne', 'Brittany', -2.78, 48.19, 'Rennes'],
  ['28', 'Normandie', 'Normandy', 0.10, 49.03, 'Rouen'],
  ['32', 'Hauts-de-France', 'Hauts-de-France', 2.66, 50.12, 'Lille'],
  ['11', 'Île-de-France', 'Île-de-France', 2.52, 48.70, 'Paris'],
  ['44', 'Grand Est', 'Grand Est', 5.74, 48.82, 'Strasbourg'],
  ['52', 'Pays de la Loire', 'Pays de la Loire', -0.69, 47.50, 'Nantes'],
  ['24', 'Centre-Val de Loire', 'Centre-Val de Loire', 1.64, 47.32, 'Orléans'],
  ['27', 'Bourgogne-Franche-Comté', 'Bourgogne-Franche-Comté', 4.88, 47.19, 'Dijon'],
  ['75', 'Nouvelle-Aquitaine', 'Nouvelle-Aquitaine', 0.18, 45.12, 'Bordeaux'],
  ['84', 'Auvergne-Rhône-Alpes', 'Auvergne-Rhône-Alpes', 4.55, 45.31, 'Lyon'],
  ['76', 'Occitanie', 'Occitanie', 2.01, 43.79, 'Toulouse'],
  ['93', 'Provence-Alpes-Côte d’Azur', 'Provence-Alpes-Côte d’Azur', 6.20, 44.02, 'Marseille'],
  ['94', 'Corse', 'Corsica', 9.06, 42.16, 'Ajaccio'],
].map(([id, fr, en, lon, lat, capital]) => ({ id, fr, en, lon, lat, capital }));

const cities = [
  ['paris', 'Paris', 2.3522, 48.8566, '11'],
  ['lille', 'Lille', 3.0573, 50.6292, '32'],
  ['strasbourg', 'Strasbourg', 7.7521, 48.5734, '44'],
  ['lyon', 'Lyon', 4.8357, 45.7640, '84'],
  ['marseille', 'Marseille', 5.3698, 43.2965, '93'],
  ['toulouse', 'Toulouse', 1.4442, 43.6047, '76'],
  ['bordeaux', 'Bordeaux', -0.5792, 44.8378, '75'],
  ['nantes', 'Nantes', -1.5536, 47.2184, '52'],
  ['rennes', 'Rennes', -1.6778, 48.1173, '53'],
  ['nice', 'Nice', 7.2620, 43.7102, '93'],
  ['montpellier', 'Montpellier', 3.8742, 43.61, '76'],
].map(([id, name, lon, lat, regionCode]) => ({
  id, fr: name, en: name, lon, lat, region: regions.find(region => region.id === regionCode),
}));

const drom = [
  { id: '01', fr: 'Guadeloupe', en: 'Guadeloupe', lon: -61.55, lat: 16.22, offset: [-35, -28],
    detail: { fr: 'Petites Antilles, mer des Caraïbes', en: 'Lesser Antilles, Caribbean Sea' } },
  { id: '02', fr: 'Martinique', en: 'Martinique', lon: -61.02, lat: 14.64, offset: [-43, 10],
    detail: { fr: 'Petites Antilles, mer des Caraïbes', en: 'Lesser Antilles, Caribbean Sea' } },
  { id: '03', fr: 'Guyane', en: 'French Guiana', lon: -53.20, lat: 4.0, offset: [-31, 34],
    detail: { fr: 'Nord-est de l’Amérique du Sud', en: 'Northeast South America' } },
  { id: '04', fr: 'La Réunion', en: 'Réunion', lon: 55.53, lat: -21.13, offset: [32, 30],
    detail: { fr: 'Océan Indien, à l’est de Madagascar', en: 'Indian Ocean, east of Madagascar' } },
  { id: '06', fr: 'Mayotte', en: 'Mayotte', lon: 45.16, lat: -12.83, offset: [30, -23],
    detail: { fr: 'Océan Indien, entre l’Afrique et Madagascar', en: 'Indian Ocean, between Africa and Madagascar' } },
];

const seas = [
  { id: 'channel', fr: 'La Manche', en: 'English Channel', lon: -2.05, lat: 49.88,
    detail: { fr: 'Entre la France et le sud de l’Angleterre.', en: 'Between France and the south of England.' } },
  { id: 'north-sea', fr: 'Mer du Nord', en: 'North Sea', lon: 3.15, lat: 51.38,
    detail: { fr: 'Au nord du détroit du Pas-de-Calais.', en: 'North of the Strait of Dover.' } },
  { id: 'atlantic', fr: 'Océan Atlantique', en: 'Atlantic Ocean', lon: -4.66, lat: 45.42,
    detail: { fr: 'À l’ouest de la France métropolitaine.', en: 'West of mainland France.' } },
  { id: 'mediterranean', fr: 'Mer Méditerranée', en: 'Mediterranean Sea', lon: 5.78, lat: 42.26,
    detail: { fr: 'Au sud-est, entre le continent et la Corse.', en: 'To the southeast, between the mainland and Corsica.' } },
];

export const rounds = {
  regions: { fr: '13 régions', en: '13 regions', icon: '▦', places: regions },
  cities: {
    fr: cities.length + ' villes',
    en: cities.length + ' cities',
    icon: '●',
    places: cities,
    recordId: 'cities-' + cities.length,
    previousRecord: { id: 'cities', total: 10 },
  },
  drom: { fr: '5 DROM', en: '5 overseas territories', icon: '◎', places: drom },
  seas: { fr: '4 mers et océans', en: '4 seas and oceans', icon: '≈', places: seas },
};

export function placeDetail(place, language) {
  if (place.detail) return place.detail[language];
  if (place.capital) return (language === 'fr' ? 'Préfecture régionale · ' : 'Regional capital · ') + place.capital;
  return (language === 'fr' ? 'Région · ' : 'Region · ') + place.region[language];
}
