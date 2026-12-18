// Fourni (palier 2) : les essais, dans un module. Les mêmes que essais.json.
// Palier 3 : la page les chargera avec fetch depuis essais.json.
// \u00a0 : une espace insécable, pour que "2 180 m" reste sur une seule ligne.
export const trials = [
  {
    id: 'combe-noire',
    title: 'Refuge de la Combe Noire',
    place: 'Massif du Grand Varnet, 2\u00a0180\u00a0m',
    start: '2026-12-12',
    end: '2027-01-10',
    image: 'images/crete.webp',
  },
  {
    id: 'lac-gele',
    title: 'Bivouac du Lac Gelé',
    place: 'Plateau de Vallanche, 1\u00a0940\u00a0m',
    start: '2027-01-09',
    end: '2027-02-14',
    image: 'images/aube.webp',
  },
  {
    id: 'col-des-sources',
    title: 'Chalet du Col des Sources',
    place: "Haute vallée de l'Orbe Blanche, 1\u00a0720\u00a0m",
    start: '2026-12-19',
    end: '2027-01-24',
    image: 'images/nuit.webp',
  },
  {
    id: 'pierre-plate',
    title: 'Cabane de Pierre Plate',
    place: 'Crêtes du Mont Sauret, 2\u00a0040\u00a0m',
    start: '2027-02-06',
    end: '2027-03-14',
    image: 'images/hero.webp',
  },
  {
    id: 'les-arolles',
    title: 'Refuge des Arolles',
    place: 'Massif du Grand Varnet, 2\u00a0310\u00a0m',
    start: '2027-01-23',
    end: '2027-03-07',
    image: 'images/sac.webp',
  },
];
