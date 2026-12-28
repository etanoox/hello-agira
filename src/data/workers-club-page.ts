import { sightUrl, type Locale } from '../lib/i18n';
import type { SightPage } from './sight-pages';

import englishAudio from './workers-club-audio-en.json';
import italianAudio from './workers-club-audio-it.json';

const officialSite = 'https://www.circolooperaiagira.it/operai/';
const streetAddress = 'Via Vittorio Emanuele 338/340';

export function getWorkersClubPage(lang: Locale): SightPage {
  const l = (it: string, en: string) => lang === 'it' ? it : en;
  const name = 'Circolo degli Operai di Agira';

  return {
    id: 'workersClub',
    audio: {
      publishedOn: '2026-12-28',
      language: lang,
      title: l('Il Circolo degli Operai di Agira', 'The Workers’ Club of Agira'),
      introduction: l(
        'Che cosa scrisse Garibaldi agli operai di Agira? Dalla lettera di Caprera alle elezioni del 2026, ascolta la storia del Circolo in sei tracce.',
        'What did Garibaldi write to the workers of Agira? Follow the club’s story in six tracks, from his letter from Caprera to the elections of 2026.',
      ),
      chapters: (lang === 'it' ? italianAudio : englishAudio).chapters,
      credit: l('Audioguida gratuita realizzata e curata da Giuseppe Ricceri per Hello Agira.', 'Free audio guide created and curated by Giuseppe Ricceri for Hello Agira.'),
    },
    name,
    category: l('Storia del lavoro e vita associativa', 'Labour history and community life'),
    title: l('Circolo degli Operai di Agira: storia e sede | Hello Agira', 'Circolo degli Operai: Agira’s historic workers’ club | Hello Agira'),
    description: l(
      'La storia del Circolo degli Operai di Agira, fondato nel 1865: il mutuo soccorso, la lettera di Garibaldi, gli zolfatai e gli incontri culturali.',
      'Discover Agira’s workers’ club, founded in 1865: mutual aid, Garibaldi’s letter, the town’s sulphur miners and the cultural life of the club.',
    ),
    introduction: l(
      'Fondato nel 1865 come società di mutuo soccorso, il Circolo racconta la storia del lavoro, della solidarietà e della vita associativa ad Agira.',
      'Founded in 1865 as a mutual aid society, Agira’s workers’ club tells the story of labour, solidarity and community life in the town.',
    ),
    storyIntroduction: l(
      'Una lettera arrivata da Caprera, le targhe consegnate ai soci dopo quarantacinque anni di iscrizione, le elezioni del dicembre 2026. Sono episodi di epoche diverse che raccontano il ruolo del Circolo nella vita di Agira, dalla nascita della società operaia agli incontri culturali di oggi.',
      'A letter from Caprera, plaques for members of forty-five years and the December 2026 elections. These episodes from different eras tell the story of the club’s place in the life of Agira, from the founding of the workers’ society to today’s cultural gatherings.',
    ),
    image: 'workersClubFacade',
    coverCaption: l('La facciata del Circolo degli Operai', 'The façade of the Circolo degli Operai'),
    schemaType: 'Place',
    streetAddress,
    location: `${streetAddress} · Agira`,
    mapQuery: `${name}, ${streetAddress}, Agira`,
    virtualTour: {
      embedUrl: 'https://www.google.com/maps/embed?pb=!4v1796140122176!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJRGNpOGE0YWc.!2m2!1d37.65670678868445!2d14.52174082914431!3f188.16!4f-15!5f0.7820865974627469',
      description: l(
        'Due fotografie panoramiche a 360° di Giuseppe Ricceri, scattate al Circolo degli Operai nel 2017.',
        'Two 360° panoramic photographs taken at the Circolo degli Operai by Giuseppe Ricceri in 2017.',
      ),
    },
    visitorNote: l(
      'La sede è un circolo associativo. Per gli incontri, controlla nel programma quali sono aperti al pubblico.',
      'This is a members’ club. Check the programme to see which events are open to the public.',
    ),
    visitorContacts: [{ label: l('Sito ufficiale del Circolo', 'Official club website'), href: officialSite }],
    facts: [
      { label: l('Audioguida', 'Audio guide'), value: l('Italiano · 6 tracce', 'English · 6 tracks') },
      { label: l('Indirizzo', 'Address'), value: `${streetAddress}, Agira` },
      { label: l('Fondazione', 'Founded'), value: l('19 febbraio 1865', '19 February 1865') },
      { label: l('Origine', 'Origins'), value: l('Società operaia di mutuo soccorso', 'Workers’ mutual aid society') },
    ],
    story: [
      { title: l('1. Il 19 febbraio 1865: nasce il Circolo', '1. The club is founded: 19 February 1865'), paragraphs: [
        l('Il Circolo degli Operai di Agira fu fondato il 19 febbraio 1865. Le ricostruzioni locali ricordano Mauro Zuccaro alla presidenza del sodalizio, nato pochi anni dopo l’Unità d’Italia, quando le società operaie si diffondevano anche nei centri siciliani.', 'Agira’s workers’ club was founded on 19 February 1865. Local accounts name Mauro Zuccaro as its president. It was set up just a few years after Italian unification, as workers’ societies were spreading to towns across Sicily.'),
        l('Il principio del mutuo soccorso era semplice: associarsi per affrontare insieme difficoltà che pesavano sulle singole famiglie. I soci organizzavano l’aiuto reciproco dandosi regole e impegni comuni.', 'The principle of mutual aid was simple: families could face hardships together that would be difficult to manage alone. Members agreed on rules and responsibilities so they could support one another.'),
      ] },
      { title: l('2. Il mutuo soccorso, dalle carte alla vita dei soci', '2. Mutual aid in the archives and in everyday life'), paragraphs: [
        l('Il Circolo compare negli studi di Cettina Laudani sulle società di mutuo soccorso, basati anche su documenti d’archivio e sul regolamento del sodalizio agirino. Quelle carte mostrano come i soci si assumessero impegni che andavano oltre il ritrovo quotidiano.', 'The club appears in Cettina Laudani’s research on mutual aid societies, which draws on archival documents and the Agira society’s rules. These records show that the members took on responsibilities that went beyond their daily gatherings.'),
        l('Una traccia concreta di questa storia è il rapporto con il cimitero. Nel settembre 2026 il Circolo ha pubblicato un avviso ai soci sui lavori di completamento del sepolcreto della cappella cimiteriale n. 5. È un esempio di come la vita associativa coinvolga anche la memoria dei soci e delle loro famiglie.', 'The club’s ties to the local cemetery offer a tangible example. In September 2026 it published a notice for members about work to complete the burial area in cemetery chapel no. 5. It is one way the club keeps the memory of its members and their families alive.'),
      ] },
      { title: l('3. La lettera di Garibaldi agli operai di Agira', '3. Garibaldi’s letter to the workers of Agira'), paragraphs: [
        l('Il 25 febbraio 1865, a pochi giorni dalla fondazione, la Società Operaia di Agira indirizzò un messaggio a Giuseppe Garibaldi, firmato dal segretario Epifanio Cucchiara. Nel testo gli operai ricordavano il suo passaggio ad Agira del 16 agosto 1862.', 'On 25 February 1865, just days after it was founded, the Agira Workers’ Society sent a message to Giuseppe Garibaldi, signed by its secretary, Epifanio Cucchiara. In it the workers recalled his visit to Agira on 16 August 1862.'),
        l('Garibaldi rispose da Caprera il 2 maggio 1865. Si rivolse ai destinatari con le parole «Miei cari fratelli operai», ricordò Agira con affetto e li incoraggiò ad avere fiducia nell’avvenire. Il giornale Il Precursore pubblicò lo scambio il 13 maggio. La risposta è consultabile nell’Edizione nazionale dell’Epistolario di Giuseppe Garibaldi.', 'Garibaldi replied from Caprera on 2 May 1865. Addressing them as “my dear fellow workers”, he remembered Agira fondly and urged them to have faith in the future. The newspaper Il Precursore published the exchange on 13 May. His reply can be read in the national edition of Giuseppe Garibaldi’s correspondence.'),
        l('Una lapide sulla facciata di Palazzo Zuccaro ricorda il passaggio di Garibaldi ad Agira nel 1862.', 'A plaque on the façade of Palazzo Zuccaro commemorates Garibaldi’s visit to Agira in 1862.'),
      ], link: { href: sightUrl('zuccaro', lang), label: l('Scopri Palazzo Zuccaro', 'Explore Palazzo Zuccaro') } },
      { title: l('4. Il Circolo e la memoria degli zolfatai', '4. The club and the memory of the sulphur miners'), paragraphs: [
        l('La storia del lavoro ad Agira comprende anche quella delle miniere di zolfo e delle associazioni nate attorno a quel mestiere. Tra queste c’era la Lega Miglioramento Zolfatai, di cui la storiografia locale fa risalire la nascita al 1904.', 'The labour history of Agira includes its sulphur mines and the associations that grew up around them. One was the Lega Miglioramento Zolfatai, a league for sulphur miners that local historians date to 1904.'),
        l('Nel novembre 2023 il Circolo ha pubblicato il progetto di fusione con la Lega, insieme alla documentazione assembleare. La proposta ha riportato l’attenzione su due associazioni nate in epoche diverse e legate entrambe alla storia del lavoro agirino.', 'In November 2023 the club published a proposal to merge with the league, along with documents from its members’ meeting. The proposal brought renewed attention to two associations founded at different times with shared roots in Agira’s working life.'),
      ] },
      { title: l('5. Gli eventi e gli incontri culturali', '5. Events and cultural gatherings'), paragraphs: [
        l('Nel marzo 2022 il Circolo ha ospitato una tappa di DOC – Rassegna del cinema itinerante, con cortometraggi siciliani proposti in collaborazione con il comitato delle donne del Circolo. Nello stesso mese ha organizzato un concerto per l’8 marzo.', 'In March 2022 the club hosted a stop on the DOC touring film programme, with Sicilian short films presented in collaboration with the club’s women’s committee. That same month it organised a concert for International Women’s Day.'),
        l('Nel dicembre 2026 i soci hanno eletto Enzo Torcetta presidente del Circolo, con Rino Granata e Bartolo Timpanaro come vicepresidenti.', 'In December 2026, members elected Enzo Torcetta as president of the club, with Rino Granata and Bartolo Timpanaro as vice presidents.'),
        l('Nel corso degli anni la sede ha ospitato conferenze e dibattiti ed è ancora oggi un luogo d’incontro culturale ad Agira. Per feste come il Carnevale, i soci continuano a ritrovarsi per ballare e passare una serata insieme.', 'Over the years the club has hosted talks and debates and it remains a place for cultural gatherings in Agira. On occasions such as Carnival, members still get together for an evening of dancing.'),
      ] },
      { title: l('6. La memoria del Circolo, raccontata dai soci', '6. The story of the club, told by its members'), paragraphs: [
        l('Nel 2015, per i centocinquant’anni dalla fondazione, il socio Filippo Imbusta ha presentato un volume sulla storia del Circolo e sul suo rapporto con Agira. Durante le celebrazioni sono state consegnate targhe ai soci che avevano raggiunto quarantacinque anni di iscrizione, una consuetudine documentata anche negli anniversari successivi.', 'In 2015, on the club’s 150th anniversary, member Filippo Imbusta presented a book about its history and its relationship with Agira. During the celebrations, plaques went to members of forty-five years, a tradition also documented at later anniversaries.'),
        l('Il libro e le fotografie delle cerimonie offrono due modi per ripercorrere la stessa storia: attraverso le iniziative del Circolo e attraverso le persone che lo hanno frequentato nel tempo.', 'The book and the photographs of the ceremonies tell the same story in two ways: through the club’s activities and through the people who have gathered there over the years.'),
      ] },
      { title: l('7. Dove si trova', '7. Where to find it'), paragraphs: [
        l('La sede del Circolo degli Operai è in via Vittorio Emanuele 338/340, ad Agira. Sul sito ufficiale si possono consultare gli avvisi, la galleria fotografica e le notizie sulle iniziative.', 'The club is at Via Vittorio Emanuele 338/340 in Agira. Its official website has notices, photographs and news about its activities.'),
        l('Prima di partecipare a un incontro, verifica se è aperto al pubblico. Per visitare la sede o chiedere informazioni sui documenti storici, contatta direttamente il Circolo.', 'Before attending an event, check whether it is open to the public. To arrange a visit or ask about historical documents, contact the club directly.'),
      ], link: { href: officialSite, label: l('Consulta il sito ufficiale del Circolo', 'Visit the club’s official website') } },
    ],
    highlights: [
      { title: l('La risposta da Caprera', 'The reply from Caprera'), text: l('Nell’Epistolario di Garibaldi è la lettera n. 3980, indirizzata alla Società Operaia di Agira.', 'Look for letter no. 3980 in Garibaldi’s published correspondence, addressed to the Agira Workers’ Society.') },
      { title: l('Le fotografie degli anniversari', 'Anniversary photographs'), text: l('Nella galleria del Circolo, le cerimonie e le targhe raccontano la storia dei soci.', 'The club’s photo gallery records the ceremonies and plaques that mark decades of membership.') },
    ],
    practical: [
      { title: l('Visite e accesso', 'Visits and access'), text: l('Contatta il Circolo per concordare una visita o chiedere informazioni sui documenti storici.', 'Contact the club to arrange a visit or ask about historical documents.') },
      { title: l('Incontri aperti al pubblico', 'Events open to the public'), text: l('Verifica nel programma di ciascuna iniziativa se è aperta anche a chi non è socio.', 'Check the details of each event to see whether non-members can attend.') },
    ],
    gallery: [
      { key: 'workersClubAnello6480', title: l('La facciata vista dalla strada', 'The façade from the street') },
      { key: 'workersClubAnello6433', title: l('Il salone del Circolo', 'The club’s main hall') },
      { key: 'workersClubAnello6436', title: l('Il salone visto di lato', 'A side view of the hall') },
      { key: 'workersClubAnello6438', title: l('Il soffitto decorato', 'The decorated ceiling') },
      { key: 'workersClubAnello6443', title: l('Il salone verso i portoni', 'The hall facing the doors') },
      { key: 'workersClubAnello6476', title: l('Giornali e riviste', 'Newspapers and magazines') },
      { key: 'workersClubAnello6450', title: l('La sala con i tavoli verdi', 'The room with green tables') },
      { key: 'workersClubAnello6459', title: l('La sala verso le porte a vetri', 'The room facing the glazed doors') },
      { key: 'workersClubAnello6463', title: l('Il pavimento a scacchi', 'The chequered floor') },
      { key: 'workersClubAnello6455', title: l('La sala del biliardo', 'The billiards room') },
      { key: 'workersClubAnello6458', title: l('Stecche e segnapunti', 'Billiard cues and scoreboard') },
    ],
    sources: [],
  };
}
