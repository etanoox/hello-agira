import type { ImageKey } from '../lib/image-metadata';
import type { Locale } from '../lib/i18n';

type Text = Record<Locale, string>;
type Reading = { label: Text; href: string };

export interface PersonProfile {
  slugs: Text;
  name: Text;
  period: Text;
  role: Text;
  summary: Text;
  image: ImageKey;
  caption: Text;
  sections: { id: string; title: Text; paragraphs: Text[]; readings?: Reading[] }[];
}

export const peopleName: Text = { it: 'Personalità di Agira', en: 'People of Agira' };
export const diodorusSlugs: Text = { it: 'diodoro-siculo', en: 'diodorus-siculus' };

const bookOne = 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Diodorus_Siculus/1A%2A.html';
const bookFour = 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Diodorus_Siculus/4B%2A.html';
const bookSixteen = 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Diodorus_Siculus/16D%2A.html';
const reading = (it: string, en: string, href: string): Reading => ({ label: { it, en }, href });

export const people: PersonProfile[] = [{
  slugs: diodorusSlugs,
  name: { it: 'Diodoro Siculo', en: 'Diodorus Siculus' },
  period: { it: 'I secolo a.C.', en: '1st century BCE' },
  role: { it: 'Storico di lingua greca', en: 'Greek-language historian' },
  summary: {
    it: 'Originario dell’antica Agyrion, Diodoro Siculo scrisse la Biblioteca storica, una storia del mondo antico in quaranta libri. Nelle sue pagine trovano spazio anche i miti e le vicende della città da cui proveniva.',
    en: 'A native of ancient Agyrion, Diodorus Siculus wrote the Library of History, a history of the ancient world in forty books. Its pages also preserve myths and accounts of events from his home town.',
  },
  image: 'diodorusImaginedBust',
  caption: { it: 'Ritratto di fantasia', en: 'Imagined portrait' },
  sections: [
    {
      id: 'biography',
      title: { it: 'Da Agyrion a Roma', en: 'From Agyrion to Rome' },
      paragraphs: [
        {
          it: 'Di Diodoro conosciamo meglio il progetto di scrittura che la vita. Nel proemio della Biblioteca storica si presenta come originario di Agyrion, in Sicilia, l’odierna Agira. Racconta che il contatto con i Romani nell’isola gli aveva dato familiarità con il latino e che a Roma aveva potuto consultare documenti utili al suo lavoro.',
          en: 'We know more about Diodorus’s writing project than about his life. In the preface to the Library of History he introduces himself as a native of Agyrion in Sicily, today’s Agira. He says that contact with Romans on the island made him familiar with Latin, and that in Rome he was able to consult records for his work.',
        },
        {
          it: 'Nello stesso libro ricorda un soggiorno in Egitto e afferma di aver dedicato trent’anni all’opera. Sono notizie che ci arrivano dalla sua testimonianza; gli anni esatti della nascita e della morte non sono noti.',
          en: 'In the same book he recalls spending time in Egypt and says he devoted thirty years to the work. These details come from his own account; the exact years of his birth and death are unknown.',
        },
      ],
      readings: [reading('Leggi il proemio · Libro I, 4', 'Read the preface · Book I, 4', bookOne)],
    },
    {
      id: 'library',
      title: { it: 'La Biblioteca storica, in quaranta libri', en: 'The Library of History, in forty books' },
      paragraphs: [
        {
          it: 'L’idea di Diodoro era riunire in un unico racconto vicende che si svolgevano in luoghi e tempi diversi. Scritta in greco, la Biblioteca storica cominciava dalle origini e dai racconti mitici e arrivava all’età di Giulio Cesare. Accanto alla Grecia e a Roma compaiono l’Egitto, la Sicilia e altri popoli del mondo antico.',
          en: 'Diodorus set out to bring events from different places and times into a single account. Written in Greek, the Library of History began with origins and myths and reached the age of Julius Caesar. Alongside Greece and Rome, it covers Egypt, Sicily and other peoples of the ancient world.',
        },
        {
          it: 'Dei quaranta libri sono giunti per intero i primi cinque e quelli dall’XI al XX. Dagli altri restano frammenti. Il testo è prezioso anche perché rielabora opere di autori precedenti, molte delle quali non ci sono pervenute. Confrontarlo con altre testimonianze aiuta a capire dove le versioni concordano e dove divergono.',
          en: 'Of the forty books, the first five and Books XI to XX survive in full, with fragments from the others. The work is especially valuable because it draws on earlier authors, many of whose writings are lost. Comparing it with other evidence helps show where accounts agree and where they differ.',
        },
      ],
      readings: [reading('Approfondisci l’opera · Encyclopaedia Iranica', 'Explore the work · Encyclopaedia Iranica', 'https://www.iranicaonline.org/articles/diodorus-siculus/')],
    },
    {
      id: 'agyrium',
      title: { it: 'Agyrion nelle sue pagine', en: 'Agyrion in his pages' },
      paragraphs: [
        {
          it: 'Nel libro IV Diodoro racconta il passaggio di Eracle presso Agyrion e gli onori che gli abitanti gli riservavano. L’episodio appartiene al mito: aiuta a capire come la comunità spiegava il proprio culto e tramandava la memoria dei suoi luoghi.',
          en: 'In Book IV Diodorus tells of Heracles passing near Agyrion and of the honours the inhabitants paid him. The episode belongs to myth and offers a glimpse of how the community explained its worship and passed down stories about its surroundings.',
        },
        {
          it: 'Nel libro XVI la città compare nel racconto delle campagne di Timoleonte in Sicilia. Diodoro descrive l’arrivo di nuovi coloni e ricorda il teatro, i templi e l’agorà. Le sue parole raccontano l’importanza che attribuiva a quel periodo della storia cittadina; non sono una mappa dei resti che si possono vedere oggi.',
          en: 'In Book XVI the town appears in the account of Timoleon’s campaigns in Sicily. Diodorus describes the arrival of new settlers and mentions the theatre, temples and agora. His words show the importance he gave to this period of the town’s history; they are not a map of the remains visible today.',
        },
      ],
      readings: [
        reading('Eracle ad Agyrion · Libro IV, 24', 'Heracles at Agyrion · Book IV, 24', bookFour),
        reading('Timoleonte e la città · Libro XVI, 82–83', 'Timoleon and the town · Book XVI, 82–83', bookSixteen),
      ],
    },
  ],
}];
