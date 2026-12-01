import { pageUrl, sightUrl, type Locale } from '../lib/i18n';
import type { Itinerary } from './itineraries';

const checkpointMap = 'https://sicilydivide.it/checkpoint-sulla-sicily-divide/';
const jollyMap = 'https://www.google.com/maps/search/?api=1&query=Bar+Jolly%2C+Piazza+Giuseppe+Garibaldi+22%2C+Agira';
const classicStage = 'https://sicilydivide.it/tappe-e-traccia-sicily-divide/da-enna-a-regalbuto-in-bici/';

export function getSicilyDivideItinerary(lang: Locale): Itinerary {
  const l = (it: string, en: string) => lang === 'it' ? it : en;
  const tracks = l('https://sicilydivide.it/tappe-e-traccia-sicily-divide/', 'https://sicilydivide.it/en/sicily-divide-tracks-and-maps/');
  const pass = l('https://sicilydivide.it/richiedi-il-pass-sicily-divide/', 'https://sicilydivide.it/en/request-your-dividers-pass/');

  return {
    id: 'sicilyDivide',
    title: l('Sicily Divide — Tappa Agira', 'Sicily Divide — The Agira stop'),
    description: l(
      'Fai tappa ad Agira lungo la Sicily Divide: timbro al Bar Jolly, tracce GPX ufficiali, una sosta nel centro storico e consigli per dormire e ripartire.',
      'Plan your Sicily Divide stop in Agira: stamp your pass at Bar Jolly, find official GPX tracks, explore the historic centre and plan your overnight stay.',
    ),
    intro: l(
      'Arrivi ad Agira in bicicletta? Fermati in Piazza Garibaldi per il timbro, poi scegli se prenderti il tempo per una cassatella, una passeggiata o una notte in paese prima di proseguire verso Catania.',
      'Riding into Agira? Stop in Piazza Garibaldi for your stamp, then make time for a cassatella, a short walk or a night in town before continuing towards Catania.',
    ),
    photo: 'agiraEtnaPanorama',
    duration: l('Da una sosta breve a una notte', 'From a short stop to an overnight stay'),
    pace: l('In bici · sosta nel centro storico', 'By bike · stop in the historic centre'),
    heading: l('Un timbro.\nPoi, tempo per Agira.', 'Get your stamp.\nThen take your time.'),
    accessLabel: l('Terreno e orientamento', 'Terrain and navigation'),
    walking: l(
      'Il percorso alterna asfalto e sterrato. Per pedalare usa il GPX ufficiale; in centro puoi proseguire a piedi se preferisci evitare le salite e i vicoli in sella.',
      'The route mixes paved and unpaved roads. Ride with the official GPX track; you can explore the centre on foot if you’d rather avoid narrow lanes and climbs in the saddle.',
    ),
    routeTitle: l('Dalla traccia alla piazza, e poi di nuovo in sella.', 'From the trail to the square, then back on the bike.'),
    routeIntro: l(
      'La Sicily Divide attraversa l’entroterra siciliano da Trapani a Catania, con una variante che parte da Palermo. Qui trovi come organizzare il passaggio ad Agira, sia che tu prosegua in giornata sia che tu scelga di fermarti per la notte.',
      'The Sicily Divide crosses inland Sicily from Trapani to Catania, with an alternative start in Palermo. Here’s how to plan your time in Agira, whether you’re riding on the same day or staying the night.',
    ),
    steps: [
      {
        label: l('Prima di arrivare', 'Before you arrive'),
        title: l('Dove entra Agira nella tua tappa', 'Where Agira fits into your ride'),
        text: l('Nella classica in 7 giorni passi da Agira nella sesta tappa, Enna → Regalbuto. Se vuoi finire la giornata ad Agira, due delle proposte ufficiali prevedono proprio questa sosta.', 'On the classic seven-day ride, you pass through Agira on stage six, from Enna to Regalbuto. Two of the official plans make Agira an overnight stop.'),
        paragraphs: [
          l('5 giorni: arrivi da San Cataldo il quarto giorno (101,2 km e 2.159 m di salita). L’ultimo giorno vai da Agira a Catania (84,3 km e 1.152 m di salita).', '5 days: ride from San Cataldo on day four (101.2 km, 2,159 m of climbing). On the final day, ride from Agira to Catania (84.3 km, 1,152 m of climbing).'),
          l('9 giorni: arrivi da Enna l’ottavo giorno (41,7 km e 891 m di salita) e riparti il giorno dopo per Catania, sulla stessa tappa finale da 84,3 km.', '9 days: ride from Enna on day eight (41.7 km, 891 m of climbing), then take the same 84.3 km final stage to Catania the next day.'),
          l('Nelle proposte in 4 e 6 giorni, Agira è lungo la tappa Leonforte → Catania; in quella da 8 giorni, lungo Leonforte → Centuripe.', 'On the four- and six-day plans, Agira lies on the ride from Leonforte to Catania; on the eight-day plan, it lies on the ride from Leonforte to Centuripe.'),
        ],
        time: l('Distanze e dislivelli pubblicati da Sicily Divide', 'Distances and elevation gain published by Sicily Divide'),
        tip: l('Scarica il GPX dal sito ufficiale prima di partire. Se trovi una chiusura o una deviazione, segui la segnaletica sul posto.', 'Download the GPX from the official site before you set off. If you encounter a closure or diversion, follow the signs on the ground.'),
        link: { href: tracks, label: l('Tappe e GPX ufficiali della Sicily Divide', 'Official Sicily Divide stages and GPX tracks') },
      },
      {
        label: l('Il timbro ad Agira', 'Your Agira stamp'),
        title: l('Bar Jolly, in Piazza Garibaldi', 'Bar Jolly on Piazza Garibaldi'),
        text: l('Per il timbro di Agira porta il tuo Divider’s Pass al Bar Jolly, in Piazza Giuseppe Garibaldi 22. Puoi approfittarne per bere qualcosa e fare una pausa prima di riprendere la strada.', 'For your Agira stamp, take your Divider’s Pass to Bar Jolly at Piazza Giuseppe Garibaldi 22. It’s a good moment for a drink and a rest before getting back on the road.'),
        time: l('Piazza Giuseppe Garibaldi 22 · Centro storico', 'Piazza Giuseppe Garibaldi 22 · Historic centre'),
        tip: l('Verifica l’apertura prima di arrivare, soprattutto la mattina presto o nei festivi. Se non hai ancora il pass, puoi richiederlo sul sito della Sicily Divide.', 'Check opening times before you arrive, especially early in the morning or on public holidays. If you don’t have a pass yet, you can request one through the Sicily Divide website.'),
        link: { href: jollyMap, label: l('Trova il Bar Jolly su Google Maps', 'Find Bar Jolly on Google Maps') },
      },
      {
        label: l('Se hai ancora un po’ di tempo', 'If you have time to spare'),
        title: l('Una pausa in piazza', 'A break in the square'),
        text: l('Da Piazza Garibaldi puoi vedere Palazzo Zuccaro senza aggiungere una salita alla tua giornata. Se hai voglia di assaggiare qualcosa di locale, chiedi una cassatella di Agira: è un dolce al forno con ripieno di cacao e mandorle.', 'You can see Palazzo Zuccaro from Piazza Garibaldi without adding another climb to your day. For something local, try a cassatella di Agira, a baked pastry filled with cocoa and almonds.'),
        time: l('Una sosta da fare anche a piedi', 'An easy stop to make on foot'),
        tip: l('Se ti aspetta ancora molta strada, resta nei dintorni della piazza. Puoi tenere il Castello e le sue salite per una visita con più tempo.', 'If you still have a long ride ahead, stay near the square. Save the castle and its climbs for a visit when you have more time.'),
        link: { href: sightUrl('zuccaro', lang), label: l('Scopri Palazzo Zuccaro', 'Explore Palazzo Zuccaro') },
      },
      {
        label: l('Se ti fermi per la notte', 'If you stay the night'),
        title: l('Una notte ad Agira', 'A night in Agira'),
        text: l('Se Agira è il tuo arrivo di giornata, concorda il check-in prima di partire. Chiedi se la struttura ha un locale chiuso dove lasciare la bici, se ci sono scale da fare con i bagagli e, se viaggi in e-bike, dove puoi ricaricare la batteria.', 'If Agira is the end of your riding day, arrange check-in before setting off. Ask about secure indoor bike storage, any stairs you’ll need to manage with luggage and where you can charge your battery if you ride an e-bike.'),
        time: l('Una notte · Pernottamento da organizzare', 'One night · Arrange accommodation'),
        tip: l('Se sali in paese nel tardo pomeriggio, controlla prima dove potrai cenare e fare rifornimento per l’indomani.', 'If you’re arriving in the late afternoon, find out where you can have dinner and stock up for the next morning.'),
        link: { href: pageUrl('stay', lang), label: l('Dove dormire ad Agira', 'Where to stay in Agira') },
      },
      {
        label: l('Di nuovo in sella', 'Back in the saddle'),
        title: l('Riparti verso il lago Pozzillo', 'Ride on towards Lake Pozzillo'),
        text: l('Nella classica in 7 giorni, dopo Agira il percorso costeggia il lago Pozzillo prima di raggiungere Regalbuto. Se il tuo piano prevede di proseguire fino a Catania, ragiona sui chilometri e sul dislivello ancora da fare prima di lasciare il paese.', 'On the classic seven-day ride, the route follows the shore of Lake Pozzillo after Agira before reaching Regalbuto. If you’re riding all the way to Catania, check how much distance and climbing you still have ahead before leaving town.'),
        time: l('Prosegui sulla traccia della tua tappa', 'Follow the track for your stage'),
        tip: l('Riempi le borracce e controlla fondo e meteo prima di ripartire. Tieni il GPX disponibile offline.', 'Refill your bottles and check the weather and trail conditions before leaving. Keep the GPX available offline.'),
        link: { href: pageUrl('eat', lang), label: l('Dove mangiare e fare una pausa ad Agira', 'Where to eat or take a break in Agira') },
      },
    ],
    tips: [
      { title: l('Tieni il pass a portata di mano', 'Keep your pass handy'), text: l('Il Divider’s Pass è il libretto dove raccogli i timbri ai checkpoint. Consulta la mappa ufficiale per pianificare le soste lungo il resto del percorso.', 'The Divider’s Pass is the booklet where you collect checkpoint stamps. Use the official map to plan your stops along the rest of the ride.') },
      { title: l('Fai rifornimento in paese', 'Stock up in town'), text: l('Approfitta della sosta per acqua e qualcosa da mangiare. Prima di lasciare Agira, controlla dove potrai fermarti di nuovo sulla tua tappa.', 'Use your stop to pick up water and something to eat. Before leaving Agira, check where you can next stop on your stage.') },
      { title: l('Per lo sterrato', 'For the unpaved sections'), text: l('Porta una pompa e il necessario per una foratura. Verifica le condizioni del percorso dopo la pioggia e pianifica un margine di luce se riparti nel pomeriggio.', 'Carry a pump and a puncture kit. Check trail conditions after rain and leave plenty of daylight if you’re riding on in the afternoon.') },
    ],
    sources: [
      { title: l('Sicily Divide · Tracce e tappe ufficiali', 'Sicily Divide · Official tracks and stages'), url: tracks },
      { title: l('Sicily Divide · Tappa Enna–Regalbuto', 'Sicily Divide · Enna to Regalbuto stage (Italian)'), url: classicStage },
      { title: l('Sicily Divide · Mappa dei checkpoint', 'Sicily Divide · Checkpoint map'), url: checkpointMap },
      { title: l('Sicily Divide · Richiedi il Divider’s Pass', 'Sicily Divide · Request a Divider’s Pass'), url: pass },
    ],
  };
}
