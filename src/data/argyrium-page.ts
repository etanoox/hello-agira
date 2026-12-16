import { sightUrl, type Locale } from '../lib/i18n';
import type { SightPage } from './sight-pages';

export function getArgyriumPage(lang: Locale): SightPage {
  const l = (it: string, en: string) => lang === 'it' ? it : en;
  const name = 'Circolo Sociale Argyrium';
  const streetAddress = 'Via Vittorio Emanuele 323, 325, 327';

  return {
    id: 'argyrium',
    name,
    category: l('Mutuo soccorso e vita associativa', 'Mutual aid and community life'),
    title: l('Circolo Sociale Argyrium ad Agira: storia e foto | Hello Agira', 'Circolo Sociale Argyrium in Agira: history and photos | Hello Agira'),
    description: l(
      'Le quattro società che hanno dato vita al Circolo Sociale Argyrium di Agira, il suo stendardo e il salone di via Vittorio Emanuele nelle foto di Filippo Anello.',
      'Discover the four societies behind Agira’s Circolo Sociale Argyrium and explore its hall on Via Vittorio Emanuele in photographs by Filippo Anello.',
    ),
    introduction: l(
      'Sul nastro azzurro dello stendardo si leggono tre parole: «Solidarietà e Lavoro». Sotto questo motto si sono riunite quattro società di Agira.',
      'The blue ribbon on the club’s banner reads “Solidarietà e Lavoro” – solidarity and work. Four societies in Agira came together under this motto.',
    ),
    storyIntroduction: l(
      'Sul tavolo del salone, uno accanto all’altro, ci sono i quotidiani. Nel vetro si riflettono le volte bianche e, accanto alla porta, il tricolore. Per conoscere la storia del Circolo Sociale Argyrium si può cominciare proprio da quella bandiera.',
      'Newspapers lie side by side on the long table. Its glass top reflects the white vaults and the Italian flag by the door. That flag is a good starting point for the story of the Circolo Sociale Argyrium.',
    ),
    image: 'argyriumAnello6486',
    coverCaption: l('Il salone del Circolo Sociale Argyrium', 'The main hall of the Circolo Sociale Argyrium'),
    schemaType: 'Place',
    streetAddress,
    location: streetAddress + ' · Agira',
    mapQuery: name + ', Via Vittorio Emanuele 325, Agira',
    visitorNote: l('Per visitare la sede, contatta prima il Circolo.', 'Please contact the club before visiting.'),
    visitorContacts: [{ label: l('Sito ufficiale del Circolo', 'Official club website'), href: 'https://www.circolosocialeargyrium.it/new/' }],
    facts: [
      { label: l('Indirizzo', 'Address'), value: streetAddress },
      { label: l('Anniversario', 'Anniversary'), value: l('Prima domenica di febbraio', 'First Sunday in February') },
    ],
    story: [
      { title: l('1. Quattro società, un solo Circolo', '1. Four societies, one club'), paragraphs: [
        l('Lo stendardo di seta tricolore è l’emblema che accomuna i soci di quattro associazioni un tempo distinte. Dalla fusione della Società Cattolica, della Società Democratica, della Società SS. Crocifisso e della Società Terz’Ordine Francescano nacque il Circolo Sociale Argyrium.', 'The silk tricolour is the shared emblem of four formerly independent associations. The Società Cattolica, Società Democratica, Società SS. Crocifisso and Società Terz’Ordine Francescano merged to form the Circolo Sociale Argyrium.'),
        l('Ogni anno, la prima domenica di febbraio, i soci celebrano insieme l’anniversario della fondazione.', 'Every year on the first Sunday in February, members gather to celebrate the club’s anniversary.'),
      ] },
      { title: l('2. Il mutuo soccorso ad Agira', '2. Mutual aid in Agira'), paragraphs: [
        l('Per i soci, solidarietà significa anzitutto aiutarsi a vicenda. Il Circolo, che non ha carattere politico, estende il suo impegno anche a chi non ne fa parte, promuovendo iniziative di beneficenza, istruzione, formazione e assistenza sociale e sociosanitaria per gli agirini.', 'For members, solidarity begins with helping one another. The non-political club also supports the wider community through charitable work, education, training and health and social care initiatives.'),
        l('Lungo la stessa via, ai numeri 338 e 340, si incontra un’altra storia di mutuo soccorso: quella del Circolo degli Operai, fondato nel 1865.', 'Further along the same street, at numbers 338 and 340, another chapter in Agira’s history of mutual aid began in 1865 with the founding of the Circolo degli Operai.'),
      ], link: { href: sightUrl('workersClub', lang), label: l('Scopri il Circolo degli Operai', 'Explore the Circolo degli Operai') } },
      { title: l('3. Dentro il salone di via Vittorio Emanuele', '3. Inside the hall on Via Vittorio Emanuele'), paragraphs: [
        l('Nelle fotografie di Filippo Anello lo sguardo attraversa il grande arco decorato e arriva fino alle due porte di legno e vetro. Fra le porte, sopra una vetrina, c’è una radio. Più in alto, un orologio a pendolo. Attraverso i battenti aperti si intravedono i tavoli verdi della sala accanto.', 'In Filippo Anello’s photographs, the ornate arch frames two glazed wooden doors. Between them a radio sits on a display cabinet, with a pendulum clock above it. Through the open doors you can glimpse the green tables in the next room.'),
      ] },
    ],
    highlights: [
      { title: l('Il nastro azzurro', 'The blue ribbon'), text: l('Accanto alla bacheca, cerca le lettere dorate del motto sul nastro dello stendardo.', 'Beside the noticeboard, look for the club motto in gold lettering on the ribbon.') },
      { title: l('Le decorazioni dell’arco', 'The arch'), text: l('Segui la curva dell’arco: una serie di rosette in rilievo spicca sulle pareti gialle.', 'Follow the curve of the arch to see the white rosettes in relief against the yellow walls.') },
    ],
    practical: [
      { title: l('Dove si trova', 'Where to find it'), text: l('La sede occupa i civici 323, 325 e 327 di via Vittorio Emanuele ad Agira.', 'The club occupies numbers 323, 325 and 327 on Via Vittorio Emanuele in Agira.') },
      { title: l('Partecipare a un incontro', 'Attending an event'), text: l('Se non sei socio, chiedi al Circolo quali iniziative sono aperte al pubblico.', 'If you are not a member, ask the club which events are open to the public.') },
    ],
    gallery: [
      { key: 'argyriumAnello6488', title: l('Il tavolo dei quotidiani', 'The newspaper table') },
      { key: 'argyriumAnello6505', title: l('La luce dalla strada', 'Light from the street') },
      { key: 'argyriumAnello6492', title: l('Lo stendardo del Circolo', 'The club banner') },
      { key: 'argyriumAnello6495', title: l('La radio tra le due porte', 'The radio between the doors') },
    ],
    sources: [],
  };
}
