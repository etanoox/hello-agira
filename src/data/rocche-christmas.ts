import { pageUrl, sightUrl, type Locale } from '../lib/i18n';
import { imageReference } from '../lib/schema';

export const roccheChristmas = {
  startDate: '2026-12-19',
  organizer: 'Associazione Quartiere Rocche di Agira',
  image: 'roccheChristmas2026Poster',
} as const;

export function getRoccheChristmas(lang: Locale) {
  const l = (it: string, en: string) => lang === 'it' ? it : en;
  return {
    title: l('Natale al Quartiere Rocche 2026 ad Agira | Hello Agira', 'Christmas in the Rocche Quarter 2026 in Agira | Hello Agira'),
    name: l('Natale al Quartiere Rocche', 'Christmas in the Rocche Quarter'),
    heading: l('Natale al\nQuartiere Rocche.', 'Christmas in the\nRocche Quarter.'),
    description: l(
      'Sabato 19 dicembre 2026, XII edizione di Natale al Quartiere Rocche ad Agira: presepi nelle antiche stalle, sapori locali, Casa Museo e zampognari. Ingresso gratuito, senza prenotazione.',
      'On Saturday 19 December 2026, the Rocche Quarter in Agira hosts its 12th Christmas event, with nativity scenes, local food, a house museum and bagpipers. Free entry; no booking required.',
    ),
    intro: l(
      'Tra i vicoli delle Rocche, le antiche stalle ospitano i presepi. Le nenie degli zampognari accompagnano la visita, tra le degustazioni di prodotti locali e la Casa Museo di arte contadina.',
      'Along the lanes of the Rocche Quarter, old stables house nativity scenes. The bagpipers’ Christmas melodies accompany a visit that takes in local food tastings and the rural life museum.',
    ),
    date: l('Sabato 19 dicembre 2026', 'Saturday 19 December 2026'),
    venue: l('Quartiere Rocche, Agira', 'Rocche Quarter, Agira'),
    admission: l('Ingresso gratuito, senza prenotazione.', 'Free admission. No booking required.'),
    category: l('Tradizioni natalizie', 'Christmas traditions'),
    edition: l('XII edizione', '12th edition'),
    activities: [
      { title: l('Presepi nelle antiche stalle', 'Nativity scenes in old stables'),
        detail: l('I presepi sono allestiti negli ambienti storici lungo i vicoli del quartiere.', 'Nativity displays are set up in historic spaces along the quarter’s lanes.') },
      { title: l('Degustazioni di prodotti locali', 'Local food tastings'),
        detail: l('Una sosta per assaggiare le specialità del territorio e conoscere i sapori di Agira.', 'Stop to taste local specialities and discover the flavours of Agira.') },
      { title: l('Casa Museo di arte contadina', 'Rural life museum'),
        detail: l('Una visita alla casa museo aiuta a conoscere la storia quotidiana e le tradizioni contadine del quartiere.', 'The house museum tells the story of everyday life and rural traditions in the quarter.') },
      { title: l('Nenie natalizie degli zampognari', 'Christmas music from the bagpipers'),
        detail: l('Gruppi di zampognari in abiti pastorali eseguono melodie tradizionali di Natale.', 'Groups of bagpipers in traditional shepherds’ dress play Christmas melodies.') },
    ],
  };
}

export function getRoccheChristmasGraph(origin: URL, lang: Locale) {
  const c = getRoccheChristmas(lang);
  const page = new URL(pageUrl('roccheChristmas', lang), origin).href;
  const eventId = new URL(pageUrl('roccheChristmas', 'it') + '#edizione-2026', origin).href;
  const image = imageReference(origin, roccheChristmas.image);
  const breadcrumbId = `${page}#breadcrumb`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Event', '@id': eventId, name: c.name, description: c.description, url: page,
        startDate: roccheChristmas.startDate,
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        isAccessibleForFree: true, image,
        organizer: { '@type': 'Organization', name: roccheChristmas.organizer },
        location: { '@type': 'Place', name: 'Quartiere Rocche', url: new URL(sightUrl('rocche', lang), origin).href,
          address: { '@type': 'PostalAddress', addressLocality: 'Agira', addressRegion: 'Sicilia', postalCode: '94011', addressCountry: 'IT' },
        },
        mainEntityOfPage: { '@id': `${page}#page` },
      },
      { '@type': 'BreadcrumbList', '@id': breadcrumbId, itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Hello Agira', item: new URL(`/${lang}/`, origin).href },
        { '@type': 'ListItem', position: 2, name: lang === 'it' ? 'Eventi' : 'Events', item: new URL(pageUrl('events', lang), origin).href },
        { '@type': 'ListItem', position: 3, name: c.name, item: page },
      ] },
      { '@type': 'WebPage', '@id': `${page}#page`, mainEntity: { '@id': eventId }, breadcrumb: { '@id': breadcrumbId }, primaryImageOfPage: image },
    ],
  };
}
