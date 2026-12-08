import { splitCalendar } from '../lib/event-dates';
import { pageUrl, type Locale } from '../lib/i18n';
import { seminar, seminarCopy } from './aging-seminar';
import { breadForLifeDate } from './bread-for-life';
import { cassatellaEvent } from './cassatella-event';
import { conference, conferenceCopy } from './diodorus-conference';
import { nessunDormaChristmas } from './nessun-dorma-christmas';
import photos from './photos.json';
import { nativityEvent, saintPhilipMainEvent } from './religious-events';
import { getRoccheChristmas, roccheChristmas } from './rocche-christmas';

export interface CalendarEvent {
  id: string;
  date: string;
  through?: string;
  tentative?: boolean;
  schedule?: { start: string; label: string; venue: string; admission: string };
  image: keyof typeof photos;
  poster?: boolean;
  caption?: string;
  credit: string;
  creditUrl?: string;
  category: string;
  title: string;
  paragraphs?: string[];
  href: string;
  archiveHref?: string;
  action: string;
  badge: { label: string; top: string; number: string; month: string; year?: string; kind?: 'range' | 'month' };
}

export function getEventCalendar(lang: Locale) {
  const l = (it: string, en: string) => lang === 'it' ? it : en;
  const diodorus = conferenceCopy(lang);
  const aging = seminarCopy(lang);
  const rocche = getRoccheChristmas(lang);
  const events: CalendarEvent[] = [
    {
      id: 'events-cassatella', date: cassatellaEvent.startDate.slice(0, 10), through: cassatellaEvent.endDate, image: 'pastry',
      caption: l('La cassatella di Agira', 'Cassatella di Agira'), credit: photos.pastry.credit[lang],
      category: l('Sapori e tradizioni', 'Flavours and traditions'),
      title: l('La Sagra della Cassatella.', 'The Cassatella Festival.'),
      paragraphs: [l(
        'La 14ª edizione della Sagra della Cassatella e le vie dei sapori, dal 13 al 15 novembre 2026, ha celebrato il dolce simbolo di Agira con stand, musica dal vivo, folklore, street food e attività per bambini. La sagra si è svolta in Piazza Europa, con ingresso gratuito.',
        'The 14th Cassatella Festival, held from 13 to 15 November 2026, celebrated Agira’s signature pastry with stands, live music, folklore, street food and children’s activities. Admission to the festival in Piazza Europa was free.',
      )],
      href: pageUrl('festival', lang), archiveHref: pageUrl('festival', lang) + '#edizione-2026', action: l('Vai alla pagina della Sagra', 'Explore the festival page'),
      badge: { label: l('Dal 13 al 15 novembre 2026', '13–15 November 2026'), top: l('14ª EDIZIONE', '14TH EDITION'), number: '13–15', month: l('NOVEMBRE', 'NOVEMBER'), year: '2026', kind: 'range' },
    },
    {
      id: 'events-conference', date: conference.start.slice(0, 10), schedule: { start: conference.start, label: diodorus.date, venue: diodorus.venue, admission: diodorus.admission },
      image: conference.image, poster: true, credit: diodorus.credit,
      category: diodorus.category, title: diodorus.name,
      href: pageUrl('diodorusConference', lang), action: l('Scopri il convegno', 'Explore the conference'),
      badge: { label: diodorus.date, top: l('SABATO', 'SATURDAY'), number: '21', month: l('NOVEMBRE', 'NOVEMBER'), year: '2026' },
    },
    {
      id: 'events-aging', date: seminar.start.slice(0, 10), schedule: { start: seminar.start, label: aging.date, venue: aging.venue, admission: aging.admission },
      image: seminar.image, poster: true, credit: aging.credit,
      category: aging.category, title: aging.name,
      href: pageUrl('agingSeminar', lang), action: l('Scopri il seminario', 'Explore the seminar'),
      badge: { label: aging.date, top: l('SABATO', 'SATURDAY'), number: '28', month: l('NOVEMBRE', 'NOVEMBER'), year: '2026' },
    },
    {
      id: 'events-rocche-christmas', date: roccheChristmas.startDate.slice(0, 10),
      schedule: { start: roccheChristmas.startDate, label: rocche.date, venue: rocche.venue, admission: rocche.admission },
      image: roccheChristmas.image, poster: true, credit: photos[roccheChristmas.image].credit[lang],
      category: rocche.category, title: rocche.name, paragraphs: [rocche.intro],
      href: pageUrl('roccheChristmas', lang), archiveHref: pageUrl('roccheChristmas', lang) + '#edizione-2026',
      action: l('Scopri Natale al Quartiere Rocche', 'Explore Christmas in the Rocche Quarter'),
      badge: { label: rocche.date, top: l('SABATO', 'SATURDAY'), number: '19', month: l('DICEMBRE', 'DECEMBER'), year: '2026' },
    },
    {
      id: 'presepe-vivente', date: nativityEvent.startDate.slice(0, 10), through: nativityEvent.lastDay, image: 'nativity2026HelloPoster', poster: true,
      caption: l('Presepe Vivente di Agira · 2026', 'Agira Living Nativity · 2026'), credit: photos.nativity2026HelloPoster.credit[lang],
      category: l('La notte di Natale', 'Christmas Eve'),
      title: l('Il Presepe Vivente di Agira.', 'Agira’s Living Nativity.'),
      paragraphs: [
        l('La notte del 24 dicembre il centro storico si anima di figuranti, botteghe e antichi mestieri. Il percorso attraversa la parte alta di Agira e accompagna Maria e Giuseppe fino alla Natività, tra i ruderi del Castello medievale.', 'On the night of 24 December, Agira’s historic centre comes alive with costumed performers, workshops and traditional crafts. The route winds through the upper town, following Mary and Joseph towards the Nativity among the ruins of the medieval castle.'),
        l('Il Presepe ha ricevuto il riconoscimento di “Miglior Presepe Vivente d’Italia” per il 2025/2026, nell’ambito del 33° Geraci Eventus Praesepium Meeting.', 'The event received the “Best Living Nativity in Italy” award for 2025/2026 at the 33rd Geraci Eventus Praesepium Meeting.'),
      ],
      href: pageUrl('nativity', lang), archiveHref: pageUrl('nativity', lang) + '#edizione-2026', action: l('Scopri il Presepe Vivente', 'Explore the Living Nativity'),
      badge: { label: l('Giovedì 24 dicembre 2026', 'Thursday 24 December 2026'), top: l('GIOVEDÌ', 'THURSDAY'), number: '24', month: l('DICEMBRE', 'DECEMBER'), year: '2026' },
    },
    {
      id: 'natale-nessun-dorma', date: nessunDormaChristmas.startDate.slice(0, 10), through: nessunDormaChristmas.endDate, image: 'nessunDormaChristmas',
      caption: l('Una serata al Nessun Dorma', 'An evening at Nessun Dorma'), credit: photos.nessunDormaChristmas.credit[lang],
      category: l('La notte continua', 'The night continues'),
      title: l('Natale al Nessun Dorma.', 'Christmas at Nessun Dorma.'),
      paragraphs: [l('Dalle 00:01 alle 05:00 del 25 dicembre 2026, l’appuntamento annuale al Pub Nessun Dorma, in Via Cairoli 21. Ingresso gratuito per continuare la notte di Natale ad Agira, anche dopo la visita al Presepe Vivente.', 'From 00:01 to 05:00 on 25 December 2026, the annual gathering at Pub Nessun Dorma, Via Cairoli 21. Free admission to continue Christmas night in Agira, including after a visit to the Living Nativity.')],
      href: pageUrl('nessunDormaChristmas', lang), archiveHref: pageUrl('nessunDormaChristmas', lang) + '#edizione-2026', action: l('Scopri Natale al Nessun Dorma', 'Explore Christmas at Nessun Dorma'),
      badge: { label: l('Venerdì 25 dicembre 2026', 'Friday 25 December 2026'), top: l('VENERDÌ', 'FRIDAY'), number: '25', month: l('DICEMBRE', 'DECEMBER'), year: '2026' },
    },
    {
      id: 'un-pane-per-la-vita', date: breadForLifeDate, image: 'bread2027HelloPoster', poster: true,
      caption: 'Un Pane per la Vita · 2027', credit: photos.bread2027HelloPoster.credit[lang],
      category: l('Sapori e solidarietà', 'Food and solidarity'), title: 'Un Pane per la Vita.',
      paragraphs: [l('Il 5 gennaio 2027 torna nella parte alta del centro storico la 35ª edizione di Un Pane per la Vita: una serata di incontro e solidarietà a favore dell’UNICEF e dei bambini colpiti da guerre e carestie.', 'On 5 January 2027, the upper historic centre hosts the 35th edition of Un Pane per la Vita — Bread for Life: an evening supporting UNICEF and children affected by war and famine.')],
      href: pageUrl('breadForLife', lang), action: l('Scopri Un Pane per la Vita', 'Explore Un Pane per la Vita'),
      badge: { label: l('Martedì 5 gennaio 2027', 'Tuesday 5 January 2027'), top: l('MARTEDÌ', 'TUESDAY'), number: '5', month: l('GENNAIO', 'JANUARY'), year: '2027' },
    },
    {
      id: 'events-motor', date: '2027-03', tentative: true, image: 'motorExpoHall',
      caption: l('Motor Expo Agira · Edizione precedente', 'Motor Expo Agira · Previous edition'),
      credit: photos.motorExpoHall.credit[lang], creditUrl: 'https://www.facebook.com/agiraclub',
      category: l('Motori e passioni', 'Motoring and passion'), title: 'Motor Expo Agira 2027.',
      paragraphs: [
        l('La 27ª edizione del Motor Expo Agira riunisce appassionati, collezionisti e curiosi al Padiglione Fieristico di Agira. Una mostra-scambio dedicata ad auto, moto, oggettistica e memorabilia d’epoca, organizzata dal Club Motori d’Epoca Agira.', 'The 27th Motor Expo Agira brings enthusiasts, collectors and curious visitors together at Agira’s Exhibition Pavilion. Organised by the Club Motori d’Epoca Agira, this swap meet celebrates classic cars, motorcycles, vintage objects and memorabilia.'),
        l('L’appuntamento è previsto a marzo 2027, con ingresso gratuito. Le giornate esatte e il programma saranno pubblicati non appena confermati.', 'The event is planned for March 2027, with free admission. Exact dates and the programme will be published once confirmed.'),
      ],
      href: pageUrl('motorExpo', lang), action: l('Scopri il Motor Expo Agira', 'Explore Motor Expo Agira'),
      badge: { label: l('Marzo 2027, date da confermare', 'March 2027, dates to be confirmed'), top: l('DATE DA CONFERMARE', 'DATES TO BE CONFIRMED'), number: '2027', month: l('MARZO', 'MARCH'), kind: 'month' },
    },
    {
      id: 'events-saint', date: saintPhilipMainEvent.startDate, image: 'abbeyAnelloPanorama',
      caption: l('La Reale Abbazia di San Filippo ad Agira', 'The Royal Abbey of San Filippo in Agira'), credit: photos.abbeyAnelloPanorama.credit[lang],
      category: l('Fede e tradizione', 'Faith and tradition'), title: l('La festa di San Filippo.', 'The feast of Saint Philip.'),
      paragraphs: [l('Il 12 maggio Agira celebra San Filippo, patrono del paese. La prossima festa sarà il 12 maggio 2027. La ricorrenza estiva è dedicata soprattutto agli emigrati che tornano ad Agira.', 'On 12 May, Agira celebrates Saint Philip, the town’s patron saint. The next feast will take place on 12 May 2027. The summer celebration is mainly for emigrants returning to Agira.')],
      href: pageUrl('saintFestival', lang), action: l('Scopri la festa di San Filippo', 'Discover the feast of Saint Philip'),
      badge: { label: l('Mercoledì 12 maggio 2027', 'Wednesday 12 May 2027'), top: l('MERCOLEDÌ', 'WEDNESDAY'), number: '12', month: l('MAGGIO', 'MAY'), year: '2027' },
    },
  ];
  return splitCalendar(events);
}
