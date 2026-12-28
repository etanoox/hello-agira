export const locales = ['it', 'en'] as const;
export type Locale = typeof locales[number];
export const homeUrl = (lang: Locale) => `/${lang}/`;
export const otherLocale = (lang: Locale): Locale => lang === 'it' ? 'en' : 'it';
export const sectionIds = {
  discover: { it: 'scopri', en: 'discover' },
  sights: { it: 'cosa-vedere', en: 'sights' },
  pastry: { it: 'cassatella', en: 'cassatella' },
  routes: { it: 'itinerari', en: 'itineraries' },
  eat: { it: 'mangiare', en: 'food' },
  stay: { it: 'dormire', en: 'stay' },
  events: { it: 'eventi', en: 'events' },
  map: { it: 'mappa', en: 'map' },
  history: { it: 'storia', en: 'history' },
  info: { it: 'informazioni', en: 'information' },
  about: { it: 'progetto', en: 'about' },
} satisfies Record<string, Record<Locale, string>>;
export type Section = keyof typeof sectionIds;
export const anchor = (key: Section, lang: Locale) => `#${sectionIds[key][lang]}`;
// Future page translations are mapped by entityId, never inferred by replacing slugs.
export const clusters = {
  quiz: { it: 'quiz', en: 'quiz' },
  beautifulVillages: { it: 'agira-borghi-piu-belli-italia', en: 'agira-most-beautiful-villages-italy' },
  agingSeminar: { it: 'invecchiare-non-significa-arrendersi', en: 'growing-older-seminar' },
  diodorusConference: { it: 'convegno-diodoro-siculo', en: 'diodorus-siculus-conference' },
  breadForLife: { it: 'un-pane-per-la-vita', en: 'un-pane-per-la-vita' },
  roccheChristmas: { it: 'natale-quartiere-rocche', en: 'christmas-in-the-rocche-quarter' },
  nessunDormaChristmas: { it: 'natale-nessun-dorma', en: 'christmas-at-nessun-dorma' },
  motorExpo: { it: 'motor-expo-agira', en: 'motor-expo-agira' },
  legal: { it: 'note-legali', en: 'legal-notice' },
  thanks: { it: 'ringraziamenti', en: 'acknowledgements' },
  nativity: { it: 'presepe-vivente', en: 'living-nativity' },
  cassatella: { it: 'cassatella-di-agira', en: 'cassatella-di-agira' },
  services: { it: 'servizi-utili', en: 'useful-services' },
  audio: { it: 'audioguide', en: 'audio-guides' },
  sights: { it: 'cosa-vedere', en: 'things-to-see' },
  eat: { it: 'mangiare', en: 'food-and-drink' },
  stay: { it: 'dormire', en: 'where-to-stay' },
  routes: { it: 'itinerari', en: 'itineraries' },
  history: { it: 'storia', en: 'history' },
  events: { it: 'eventi', en: 'events' },
  festival: { it: 'sagra-cassatella', en: 'cassatella-festival' },
  saintFestival: { it: 'festa-san-filippo', en: 'saint-philip-festival' },
  info: { it: 'informazioni', en: 'visitor-information' },
} as const;
export const pageUrl = (key: keyof typeof clusters, lang: Locale) => `/${lang}/${clusters[key][lang]}/`;
export const eventsArchiveSegments = { it: 'archivio', en: 'archive' } as const;
export const eventsArchiveUrl = (lang: Locale) => `${pageUrl('events', lang)}${eventsArchiveSegments[lang]}/`;

export const itinerarySlugs = {
  saintPhilip: { it: 'sui-passi-di-san-filippo', en: 'in-saint-philips-footsteps' },
  first: { it: 'un-primo-incontro', en: 'a-first-encounter' },
  day: { it: 'prendila-con-calma', en: 'take-your-time' },
  weekend: { it: 'resta-un-po-di-piu', en: 'stay-a-little-longer' },
  baronialPalaces: { it: 'i-palazzi-baronali', en: 'baronial-palaces' },
  sicilyDivide: { it: 'sicily-divide-tappa-agira', en: 'sicily-divide-agira' },
} as const;
export type ItineraryId = keyof typeof itinerarySlugs;
export const itineraryUrl = (id: ItineraryId, lang: Locale) => `${pageUrl('routes', lang)}${itinerarySlugs[id][lang]}/`;

export const sightSlugs = {
  vallone: { it: 'vallone-di-piano-della-corte', en: 'vallone-di-piano-della-corte' },
  workersClub: { it: 'circolo-degli-operai', en: 'workers-club' },
  argyrium: { it: 'circolo-sociale-argyrium', en: 'argyrium-social-club' },
  materialCultureMuseum: { it: 'museo-della-cultura-materiale', en: 'museum-of-material-culture' },
  zuccaro: { it: 'palazzo-baronale-zuccaro', en: 'palazzo-baronale-zuccaro' },
  saintPhilipCave: { it: 'grotta-di-san-filippo', en: 'cave-of-san-filippo' },
  santaMargherita: { it: 'chiesa-santa-margherita', en: 'santa-margherita-church' },
  santaMariaMaggiore: { it: 'collegiata-santa-maria-maggiore', en: 'santa-maria-maggiore-collegiate-church' },
  salvatore: { it: 'collegiata-ss-salvatore', en: 'ss-salvatore-collegiate-church' },
  rocche: { it: 'quartiere-delle-rocche', en: 'rocche-quarter' },
  manmanoGussio: { it: 'palazzo-baronale-manmano-gussio', en: 'palazzo-baronale-manmano-gussio' },
  canadianCemetery: { it: 'cimitero-militare-canadese', en: 'agira-canadian-war-cemetery' },
  aron: { it: 'aron-memoria-ebraica', en: 'aron-jewish-heritage' },
  saintAnthony: { it: 'chiesa-sant-antonio-di-padova', en: 'saint-anthony-of-padua-church' },
  abbey: { it: 'abbazia-san-filippo', en: 'san-filippo-abbey' },
  castle: { it: 'castello-di-agira', en: 'agira-castle' },
} as const;
export type SightId = keyof typeof sightSlugs;
export const sightUrl = (id: SightId, lang: Locale) => `${pageUrl('sights', lang)}${sightSlugs[id][lang]}/`;


export const peopleSegments = { it: 'personaggi', en: 'people' } as const;
export const peopleUrl = (lang: Locale) => `${pageUrl('history', lang)}${peopleSegments[lang]}/`;
export const personUrl = (slug: string, lang: Locale) => `${peopleUrl(lang)}${slug}/`;
