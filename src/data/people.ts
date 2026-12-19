import type { ImageKey } from '../lib/image-metadata';
import type { Locale } from '../lib/i18n';

type Text = Record<Locale, string>;
type Reading = { label: Text; href: string };
type OriginalEdition = {
  title: string;
  details: { label: Text; value: Text }[];
  pdf: Reading;
};

export interface PersonProfile {
  slugs: Text;
  name: Text;
  period: Text;
  role: Text;
  summary: Text;
  image: ImageKey;
  caption: Text;
  internalLinksOnly?: boolean;
  sections: { id: string; title: Text; paragraphs: Text[]; readings?: Reading[]; originalEdition?: OriginalEdition }[];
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
    en: 'A native of ancient Agyrion, Diodorus Siculus wrote the Bibliotheca historica, a history of the ancient world in forty books. Its pages also preserve myths and accounts of events from his home town.',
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
          en: 'We know more about Diodorus’s writing project than about his life. In the preface to the Bibliotheca historica he introduces himself as a native of Agyrion in Sicily, today’s Agira. He says that contact with Romans on the island made him familiar with Latin, and that in Rome he was able to consult records for his work.',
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
      title: { it: 'La Biblioteca storica, in quaranta libri', en: 'The Bibliotheca historica, in forty books' },
      paragraphs: [
        {
          it: 'L’idea di Diodoro era riunire in un unico racconto vicende che si svolgevano in luoghi e tempi diversi. Scritta in greco, la Biblioteca storica cominciava dalle origini e dai racconti mitici e arrivava all’età di Giulio Cesare. Accanto alla Grecia e a Roma compaiono l’Egitto, la Sicilia e altri popoli del mondo antico.',
          en: 'Diodorus set out to bring events from different places and times into a single account. Written in Greek, the Bibliotheca historica began with origins and myths and reached the age of Julius Caesar. Alongside Greece and Rome, it covers Egypt, Sicily and other peoples of the ancient world.',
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

const l = (it: string, en: string): Text => ({ it, en });
type Section = PersonProfile['sections'][number];
const section = (id: string, title: Text, paragraphs: Text[], ...readings: Reading[]): Section =>
  ({ id, title, paragraphs, readings });
const profile = (slug: string, name: string, image: ImageKey, period: Text, role: Text,
  summary: Text, sections: Section[], options?: Pick<PersonProfile, 'internalLinksOnly'>): PersonProfile => ({
  slugs: l(slug, slug), name: l(name, name), image, period, role, summary,
  caption: l('Ritratto di fantasia', 'Imagined portrait'), sections, ...options,
});

const attardi = 'https://www.agira.org/Biblioteca/bonaventura-attardi-agira-1683-1760.html';
const historia = 'https://www.agira.org/Biblioteca/la-storia-di-agira-tra-sette-e-novecento-negli-scritti-di-bonaventura-attardi-e-giovanni-pietro-sinopoli-di-giunta.html';
const sinopoli = 'https://www.agira.org/Biblioteca/giovanni-pietro-sinopoli-di-giunta.html';
const morina = 'https://www.nuoveedizionibohemien.it/index.php/emilio-morina-un-poeta-tra-due-continenti/';
const valenti = 'https://www.famigliagirinamilano.it/pagine/Biografia%20Valenti%20x%20w.pdf';

people.push(
  profile('fortunato-fedele', 'Fortunato Fedele', 'fedeleImaginedBust',
    l('1550–1630', '1550–1630'), l('Medico e pioniere della medicina legale', 'Physician and pioneer of forensic medicine'),
    l('Come può un medico aiutare un giudice a capire la gravità di una ferita o a riconoscere un avvelenamento? Il medico agirino Fortunato Fedele raccolse domande come queste in uno dei primi trattati di medicina legale.',
      'How can a physician help a judge assess the severity of a wound or recognise poisoning? Fortunato Fedele, a physician from Agira, brought questions like these together in one of the earliest works on forensic medicine.'),
    [
      {
        id: 'origini', title: l('Da Agira a Palermo', 'From Agira to Palermo'),
        paragraphs: [
          l('Fortunato Fedele nacque nel 1550 a San Filippo d’Argirò, l’odierna Agira. Il suo nome compare anche come Fedeli e, nelle edizioni latine, come Fidelis. Studiò medicina, con ogni probabilità a Palermo, dove il medico siciliano Giovanni Filippo Ingrassia fu un riferimento per la sua formazione.',
            'Fortunato Fedele was born in 1550 in San Filippo d’Argirò, now Agira. His name also appears as Fedeli and, in Latin editions, as Fidelis. He most likely studied medicine in Palermo, where the Sicilian physician Giovanni Filippo Ingrassia influenced his training.'),
          l('Esercitò la medicina in Sicilia. Alcune ricostruzioni gli attribuiscono anche un incarico di insegnamento a Palermo, ma le notizie sulla sua attività accademica restano scarse.',
            'He practised medicine in Sicily. Some accounts say he also taught in Palermo, but little is known about his academic career.'),
        ],
      },
      {
        id: 'trattato', title: l('Il trattato che portò la medicina in tribunale', 'The treatise that brought medicine into the courtroom'),
        paragraphs: [
          l('Nel 1602 uscì a Palermo il De relationibus medicorum libri quatuor. Nei quattro libri del trattato, Fedele spiegò come raccogliere e comunicare osservazioni mediche utili nei processi e nelle questioni di interesse pubblico. Si occupò, fra l’altro, di lesioni, avvelenamenti e accertamento delle cause di morte. Il suo contributo fu riunire questi problemi in un’opera organica, alla base della nascente medicina legale.',
            'De relationibus medicorum libri quatuor was published in Palermo in 1602. Across four books, Fedele explained how to record and report medical findings relevant to court cases and matters of public interest. He covered injuries, poisoning and how to determine the cause of death. By bringing these questions together in one systematic work, he helped lay the foundations of forensic medicine.'),
          l('Il trattato fu ristampato a Venezia nel 1617, quando Fedele era ancora in vita, e a Lipsia nel 1674, più di quarant’anni dopo la sua morte. Le due edizioni raccontano fin dove arrivò un’opera nata in Sicilia.',
            'The treatise was reprinted in Venice in 1617, during Fedele’s lifetime, and in Leipzig in 1674, more than forty years after his death. The two editions show how far a work first published in Sicily travelled.'),
        ],
      },
      {
        id: 'eredita', title: l('La memoria di Fedele tra Agira e Palermo', 'Remembering Fedele in Agira and Palermo'),
        paragraphs: [
          l('Fedele morì nel 1630. Le fonti non concordano sul luogo della morte: alcune indicano Palermo, altre Agira. La sua sepoltura è ricordata ad Agira, nella chiesa di Santa Maria degli Angeli.',
            'Fedele died in 1630. Accounts differ on where he died: some name Palermo, others Agira. He is remembered as having been buried in Agira, in the church of Santa Maria degli Angeli.'),
          l('A Palermo gli fu dedicato un busto in marmo nell’antica sede universitaria di via Maqueda. Ad Agira il suo nome è rimasto nella vita quotidiana: lo portano la piazza degli uffici comunali e l’istituto superiore che comprende il liceo delle scienze umane.',
            'In Palermo, a marble bust was dedicated to him at the former university premises on Via Maqueda. In Agira, his name is part of everyday life: it is borne by the square where the municipal offices are located and by the secondary school that teaches human sciences.'),
        ],
      },
    ], { internalLinksOnly: true }),
  profile('raffaele-bonerba', 'Raffaele Bonerba', 'bonerbaImaginedBust',
    l('ca. 1600–1681', 'c. 1600–1681'), l('Agostiniano e teologo', 'Augustinian friar and theologian'),
    l('Raffaele Bonerba si formò nel convento di Sant’Agostino ad Agira. Insegnò nelle scuole dell’Ordine in diverse città italiane e scrisse di filosofia, teologia morale e predicazione.',
      'Raffaele Bonerba began his studies at the convent of Sant’Agostino in Agira. He taught at Augustinian schools in several Italian cities and wrote about philosophy, moral theology and preaching.'),
    [
      {
        id: 'formazione', title: l('Da Sant’Agostino alle scuole dell’Ordine', 'From Sant’Agostino to the Order’s schools'),
        paragraphs: [
          l('La costruzione del convento di Sant’Agostino ad Agira iniziò nel 1512. La comunità degli eremiti agostiniani divenne un centro di studi per la città. Fu qui che Raffaele Bonerba, nato ad Agira intorno al 1600, entrò nell’Ordine verso il 1616.',
            'Work on the convent of Sant’Agostino in Agira began in 1512. Its community of Augustinian Hermits became a centre of learning for the town. Raffaele Bonerba, born in Agira around 1600, joined the Order there around 1616.'),
          l('Studiò teologia a Palermo, Milano, Siena e Bologna. A Bologna, nel 1624, l’Ordine gli affidò l’insegnamento e la formazione degli studenti. Nel 1629 era già reggente, cioè responsabile degli studi dell’Ordine a Pavia. Nel 1633 tornò a Milano come lettore e in seguito divenne reggente anche lì.',
            'He studied theology in Palermo, Milan, Siena and Bologna. In 1624 he was appointed lecturer in Bologna and put in charge of training students. By 1629 he was regent, overseeing the Order’s school in Pavia. In 1633 he returned to Milan as a lecturer and later became regent there too.'),
        ],
      },
      {
        id: 'filosofia', title: l('Gli incarichi e il ritorno in Sicilia', 'His appointments and return to Sicily'),
        paragraphs: [
          l('Nel 1636 Bonerba partecipò al capitolo generale dell’Ordine a Roma come rappresentante della provincia siciliana. Nello stesso anno fu nominato reggente a Siena. Nei suoi scritti cercò di rendere il pensiero di Egidio Romano accessibile agli studenti e vi ricorse per conciliare alcune posizioni di Tommaso d’Aquino e di Duns Scoto.',
            'In 1636 Bonerba represented the Sicilian province at the Order’s general chapter in Rome. That same year he was appointed regent in Siena. In his writings he sought to make the ideas of Giles of Rome accessible to students, drawing on them to reconcile some of the views of Thomas Aquinas and Duns Scotus.'),
          l('Nel 1649 fu nominato provinciale di Sicilia. Trascorse gli ultimi anni ad Agira, dove morì il 5 aprile 1681. Una via del centro storico porta il suo nome.',
            'In 1649 he was appointed provincial superior of Sicily. He spent his final years in Agira, where he died on 5 April 1681. A street in the historic centre bears his name.'),
        ],
      },
      section('libri', l('I libri stampati a Palermo', 'Books printed in Palermo'), [
        l('Nei Sacri problemi, Bonerba commentò i Vangeli della Quaresima e organizzò il materiale perché fosse utile a chi preparava le prediche. Il censimento delle edizioni siciliane registra un’edizione palermitana del 1667. Sempre a Palermo uscirono, nel 1671 e nel 1674, i due volumi del Viridarium, dedicati alle questioni di teologia morale che confessori e sacerdoti incontravano nel loro lavoro.',
          'In Sacri problemi, Bonerba commented on the Lenten Gospels and arranged the material for those preparing sermons. The survey of Sicilian editions records a Palermo edition from 1667. His two volumes of Viridarium also appeared in Palermo, in 1671 and 1674. They address questions of moral theology that confessors and priests encountered in their work.'),
      ], reading('Catalogo delle edizioni siciliane · Biblioteca di Comiso', 'Catalogue of Sicilian editions · Comiso Library', 'https://www2.regione.sicilia.it/beniculturali/dirbenicult/soprintendenze/ragusa/Censimento%20edizioni%20siciliane%20biblio%20RG.pdf')),
    ], { internalLinksOnly: true }),
  profile('bonaventura-attardi', 'Bonaventura Attardi', 'attardiImaginedBust',
    l('1683–1760', '1683–1760'), l('Agostiniano, teologo e storico', 'Augustinian friar, theologian and historian'),
    l('Bonaventura Attardi iniziò a studiare nel convento di Sant’Agostino ad Agira. Insegnò all’Università di Catania, guidò l’Ordine agostiniano in Sicilia e a Malta e prese parte alle discussioni religiose del Settecento.',
      'Bonaventura Attardi began his studies at the convent of Sant’Agostino in Agira. He went on to teach at the University of Catania, lead the Augustinian Order in Sicily and Malta, and take part in the religious debates of the eighteenth century.'),
    [
      section('fra-bonaventura', l('Da Sant’Agostino all’università', 'From Sant’Agostino to the university'), [
        l('Attardi si formò da ragazzo nel convento di Sant’Agostino, nella sua Agira. Proseguì gli studi a Messina e a Palermo, poi a Siena, dove cominciò anche a insegnare. La biografia pubblicata su Agira.org indica il 1683 come anno di nascita, ma altre fonti riportano il 1679.',
          'Attardi received his early education at the convent of Sant’Agostino in his home town of Agira. He continued his studies in Messina and Palermo, then in Siena, where he also began teaching. The biography on Agira.org gives his year of birth as 1683, though other sources give 1679.'),
        l('Tornato in Sicilia, insegnò storia sacra e teologia polemica all’Università di Catania. Nella stessa città fu consultore e qualificatore del Sant’Uffizio, incarichi che comportavano l’esame di questioni di dottrina.',
          'Back in Sicily, he taught sacred history and polemical theology at the University of Catania. He also served as a consultor and qualificator for the Holy Office in the city, advising on and assessing questions of religious doctrine.'),
      ], reading('Note biografiche · Materiali per una storia di Agira', 'Biographical notes · Materials for a history of Agira', attardi)),
      section('sicilia-e-malta', l('Un agostiniano tra Sicilia e Malta', 'An Augustinian in Sicily and Malta'), [
        l('Attardi divenne priore del convento di Sant’Agostino ad Agira. Negli anni Trenta del Settecento fu anche provinciale di Sicilia e Malta: gli spettava il compito di guidare le comunità agostiniane della provincia, che incontrava durante le visite ai conventi.',
          'Attardi became prior of the convent of Sant’Agostino in Agira. In the 1730s he also served as provincial superior for Sicily and Malta, overseeing the Augustinian communities and visiting their convents.'),
        l('Tra i suoi allievi ci fu Pietro Mineo, il sacerdote la cui raccolta di libri contribuì a formare il patrimonio della biblioteca comunale di Agira. Attardi morì nel 1760, nello stesso convento in cui aveva iniziato a studiare.',
          'Among his pupils was Pietro Mineo, the priest whose book collection helped establish Agira’s public library. Attardi died in 1760 in the same convent where he had begun his studies.'),
      ], reading('Agira e i suoi santi · Cenni biografici', 'Agira e i suoi santi · Biographical notes', 'https://www.linguasiciliana.com/wp-content/uploads/2013/03/Agira-e-i-suoi-santi.pdf')),
      section('altri-scritti', l('Gli altri scritti', 'Other writings'), [
        l('Attardi studiò le testimonianze del passaggio di san Paolo a Malta e dedicò ai conventi agostiniani siciliani Il monachismo in Sicilia, pubblicato nel 1741. Scrisse anche testi di intento morale, tra cui il discorso Chi ha merito non ha fortuna.',
          'Attardi examined accounts of Saint Paul’s time in Malta and wrote about Sicilian Augustinian convents in Il monachismo in Sicilia, published in 1741. He also wrote on moral questions, including the discourse Chi ha merito non ha fortuna.'),
        l('Con La risposta senza maschera intervenne in una polemica con lo storico Ludovico Antonio Muratori sulle forme di devozione all’Immacolata Concezione. La disputa mostra un altro aspetto della sua attività: Attardi prendeva posizione nei dibattiti religiosi del suo tempo.',
          'In La risposta senza maschera he challenged the historian Ludovico Antonio Muratori in a dispute over forms of devotion to the Immaculate Conception. The exchange shows how Attardi took an active part in the religious debates of his day.'),
      ]),
      {
        id: 'opera-originale',
        title: l('Consulta l’opera originale del 1742', 'Read the original 1742 edition'),
        paragraphs: [
          l('L’opera di Attardi è una fonte per capire come ad Agira, nel Settecento, si raccontavano la storia della città e le sue tradizioni religiose. Grazie al lavoro di digitalizzazione e pubblicazione di Agira.org, oggi si può leggere l’edizione originale per intero.',
            'Attardi’s work offers a firsthand look at how eighteenth-century Agira told the story of its past and its religious traditions. Thanks to Agira.org’s work digitising and publishing the book, the complete original edition can now be read online.'),
        ],
        originalEdition: {
          title: 'Storia dell’Integra città di Aggira',
          details: [
            { label: l('Autore', 'Author'), value: l('Bonaventura Attardi (1683–1760)', 'Bonaventura Attardi (1683–1760)') },
            { label: l('Pubblicazione', 'Publication'), value: l('Palermo, 1742', 'Palermo, 1742') },
            { label: l('Formato', 'Format'), value: l('PDF integrale, circa 77 MB', 'Complete PDF in the original Italian, approximately 77 MB') },
            { label: l('Provenienza', 'Provenance'), value: l('Biblioteca privata del dott. Mariano La Marca. Volume messo a disposizione da Clelia La Marca Castro ed Enza Giannazzi Castro.',
              'From the private library of Dr Mariano La Marca. The volume was made available by Clelia La Marca Castro and Enza Giannazzi Castro.') },
            { label: l('Progetto Making History', 'Making History project'), value: l('Ideazione e cura scientifica di Rita Loredana Foti e Salvatore Longo Minnolo; progetto curato dall’associazione PuntoOrg.',
              'Conceived by Rita Loredana Foti and Salvatore Longo Minnolo, who led the scholarly work. The project was coordinated by the PuntoOrg association.') },
            { label: l('Digitalizzazione ed editing', 'Digitisation and editing'), value: l('Carmelo Giammona, Salvo Galletta e Angelo Rocca, nell’ambito del progetto dell’associazione PuntoOrg.',
              'Carmelo Giammona, Salvo Galletta and Angelo Rocca, as part of the PuntoOrg association’s project.') },
          ],
          pdf: reading('Consulta l’opera originale (PDF)', 'Read the original work (PDF)', 'https://www.agira.org/Pubblicazioni_Attardi/Storia_Aggira/content/StoriaAggira_Attardi.pdf'),
        },
        readings: [
          reading('Presentazione scientifica', 'Scholarly introduction', historia),
          reading('Progetto Making History', 'Making History project', 'https://www.agira.org/Ultime/making-history-gli-scritti-di-bonaventura-attardi-e-g-pietro-sinopoli-di-giunta-on-line-su-wwwagiraorg.html'),
        ],
      },
    ]),
  profile('pietro-mineo', 'Pietro Mineo', 'mineoImaginedBust',
    l('1734–1799', '1734–1799'), l('Sacerdote e bibliofilo', 'Priest and book collector'),
    l('Allievo di Bonaventura Attardi, Pietro Mineo studiò diritto e lingue antiche prima di diventare sacerdote. Lasciò i suoi libri ad Agira perché fossero a disposizione di tutti: da quel lascito nacque la biblioteca comunale che oggi porta il suo nome.',
      'A pupil of Bonaventura Attardi, Pietro Mineo studied law and ancient languages before becoming a priest. He left his books to Agira so that anyone could read them. His collection laid the foundations for the public library that now bears his name.'),
    [
      {
        id: 'il-sacerdote', title: l('Dagli studi con Attardi alla Collegiata', 'From studying with Attardi to serving at the collegiate church'),
        paragraphs: [
          l('Pietro Mineo nacque ad Agira nel 1734, in una famiglia nobile e benestante. Studiò con gli agostiniani della sua città, dove ebbe per maestro Bonaventura Attardi. Si laureò in giurisprudenza a Catania e si trasferì poi a Napoli. Qui poté dedicarsi alla storia, alla filosofia e alle lingue antiche, tra cui l’ebraico e l’arabo.',
            'Pietro Mineo was born into a wealthy noble family in Agira in 1734. He studied with the town’s Augustinians, where Bonaventura Attardi was his teacher. After graduating in law in Catania, he moved to Naples to pursue his interests in history, philosophy and ancient languages, including Hebrew and Arabic.'),
          l('Dedicò parte dei suoi studi alla teologia, insegnò ebraico per un periodo al seminario di Catania e, una volta sacerdote, fu prevosto della collegiata di Sant’Antonio di Padova ad Agira.',
            'He also took up theology, taught Hebrew for a time at the seminary in Catania and, as a priest, went on to lead the collegiate church of Sant’Antonio di Padova in Agira.'),
        ],
      },
      {
        id: 'la-raccolta', title: l('Una biblioteca in molte lingue', 'A library in many languages'),
        paragraphs: [
          l('Mineo acquistò libri e manoscritti anche a Napoli e a Roma. Il viaggiatore francese Dominique Vivant Denon raccontò che, durante la sua visita ad Agira, il canonico gli mostrò la biblioteca. Denon rimase colpito dalla varietà delle lingue rappresentate e riferì che Mineo aveva speso cinquantamila franchi per arricchire la raccolta.',
            'Mineo acquired books and manuscripts in cities including Naples and Rome. The French traveller Dominique Vivant Denon recalled how Mineo showed him his library during a visit to Agira. Struck by the range of languages represented, Denon reported that Mineo had spent fifty thousand francs expanding the collection.'),
        ],
      },
      section('la-biblioteca', l('Il lascito alla città', 'A gift to the town'), [
        l('Nel testamento del 18 maggio 1799, Mineo destinò la sua raccolta ad Agira e previde fondi per mantenerla, perché fosse accessibile a persone di ogni condizione. La biblioteca aprì al pubblico nel 1826. Ai libri del suo primo nucleo si aggiunsero in seguito quelli di alcuni conventi soppressi della città.',
          'In his will of 18 May 1799, Mineo left his collection to Agira and set aside funds to maintain it so that people from all walks of life could use it. The library opened to the public in 1826. Books from several of the town’s dissolved religious houses later joined the original collection.'),
        l('Oggi la Biblioteca comunale Pietro Mineo custodisce, fra gli altri volumi, manoscritti, incunaboli e libri a stampa del Cinquecento.',
          'Today, the Pietro Mineo Public Library holds manuscripts, incunabula and sixteenth-century printed books among its collections.'),
      ], reading('Scheda della Biblioteca comunale Pietro Mineo · ICCU', 'Pietro Mineo Public Library record · ICCU', 'https://anagrafe.iccu.sbn.it/isil/IT-EN0002')),
    ], { internalLinksOnly: true }),
  profile('giuseppe-giusti-sinopoli', 'Giuseppe Giusti Sinopoli', 'giustiSinopoliImaginedBust',
    l('1866–1923', '1866–1923'), l('Drammaturgo', 'Playwright'),
    l('Maestro a Nissoria e attore a Catania, Giuseppe Giusti Sinopoli portò nel teatro verista le voci dei minatori che incontrava lungo la strada da Agira. La Zolfara divenne la sua opera più nota.',
      'A teacher in Nissoria and an actor in Catania, Giuseppe Giusti Sinopoli brought the voices of miners he met on the road from Agira to Sicily’s realist stage. La Zolfara became his best-known play.'),
    [
      {
        id: 'maestro-e-attore', title: l('Tra scuola e teatro', 'Between school and theatre'),
        paragraphs: [
          l('Nato ad Agira il 24 febbraio 1866, Giusti Sinopoli pubblicò versi fin da giovane. Fu maestro elementare a Nissoria e lavorò come attore e capocomico al Teatro Machiavelli di Catania, prima di affermarsi come drammaturgo del teatro verista siciliano.',
            'Born in Agira on 24 February 1866, Giusti Sinopoli began publishing verse as a young man. He taught primary school in Nissoria and acted and led a company at the Teatro Machiavelli in Catania before making his name as a playwright in Sicily’s realist theatre, known as verismo.'),
        ],
      },
      section('la-zolfara', l('La Zolfara, dalla miniera al palco', 'La Zolfara: from mine to stage'), [
        l('Per raggiungere la scuola di Nissoria, Giusti Sinopoli percorreva un tratto di strada con i minatori diretti alla zolfara di Zimbalìo. I loro racconti ispirarono il suo dramma più noto. Nel clima delle rivendicazioni dei Fasci siciliani, La Zolfara portò in scena la fatica del lavoro sottoterra e la rabbia di chi chiedeva condizioni di vita e di lavoro migliori.',
          'On his way to school in Nissoria, Giusti Sinopoli walked part of the route alongside miners heading to the Zimbalìo sulphur mine. Their stories inspired his best-known play. Against the backdrop of the protests led by the Fasci Siciliani workers’ leagues, La Zolfara put the hardships of working underground and the anger of those demanding better living and working conditions on stage.'),
      ], reading('Lo studio di Sergio Pattavina · Università di Palermo', 'Sergio Pattavina’s study · University of Palermo', 'https://iris.unipa.it/handle/10447/26436')),
      {
        id: 'versioni', title: l('Dal debutto al successo in siciliano', 'From early performances to success in Sicilian'),
        paragraphs: [
          l('Le fonti non concordano sulla data del debutto. L’archivio del Teatro Stabile di Torino indica il 1894 per il testo in due atti; a Catania è documentata una rappresentazione in italiano nel 1895. La prima edizione a stampa uscì nel 1896, seguita nel 1904 da una versione in tre atti.',
            'Sources differ on the date of the premiere. The Teatro Stabile di Torino archive gives 1894 for the two-act play; a performance in Italian is documented in Catania in 1895. The first printed edition appeared in 1896, followed by a three-act version in 1904.'),
          l('Il successo arrivò con la versione in siciliano. La compagnia di Giovanni Grasso, di cui faceva parte Angelo Musco, portò il dramma in tournée. Nel dicembre del 1902 La Zolfara andò in scena al Teatro Argentina e al Metastasio di Roma.',
            'The play found success in Sicilian. Giovanni Grasso’s company, which included Angelo Musco, took it on tour. In December 1902 La Zolfara was staged at the Teatro Argentina and the Metastasio in Rome.'),
        ],
      },
      {
        id: 'roma-e-agira', title: l('Gli ultimi anni e il ricordo ad Agira', 'His final years and legacy in Agira'),
        paragraphs: [
          l('Giusti Sinopoli scrisse anche Calanniredda, Per il vecchio Palermo incoronato e Il liberatore, quest’ultimo in italiano. Trascorse parte della sua carriera a Roma, dove visse gli ultimi anni tra malattia e difficoltà economiche. Morì il 10 luglio 1923 in via Mecenate.',
            'Giusti Sinopoli also wrote Calanniredda, Per il vecchio Palermo incoronato and Il liberatore, the last in Italian. He spent part of his career in Rome, where illness and financial hardship marked his final years. He died on 10 July 1923 in Via Mecenate.'),
          l('Ad Agira oggi portano il suo nome una via e l’istituto comprensivo. Il legame con la città resta anche nel suo teatro, nato dall’ascolto di chi lavorava nelle miniere della zona.',
            'In Agira, a street and the local school bear his name. His ties to the town also live on in his plays, shaped by the stories he heard from people who worked in the local mines.'),
        ],
      },
    ], { internalLinksOnly: true }),
  profile('giovanni-pietro-sinopoli-di-giunta', 'Giovanni Pietro Sinopoli di Giunta', 'sinopoliDiGiuntaImaginedBust',
    l('1871–1940', '1871–1940'), l('Sacerdote, storico e bibliotecario', 'Priest, historian and librarian'),
    l('Missionario nel Michigan e prevosto di Santa Margherita, Giovanni Pietro Sinopoli di Giunta scrisse la biografia del cardinale Rampolla e dedicò gran parte della vita ai documenti e ai libri di Agira.',
      'A missionary in Michigan and parish priest at Santa Margherita, Giovanni Pietro Sinopoli di Giunta wrote the biography of Cardinal Rampolla and devoted much of his life to the records and books of Agira.'),
    [
      {
        id: 'missione', title: l('Da Agira al Michigan, poi a Santa Margherita', 'From Agira to Michigan and back to Santa Margherita'),
        paragraphs: [
          l('Nato ad Agira il 15 gennaio 1871, Sinopoli di Giunta fu ordinato sacerdote a Nicosia nel 1894. A Iron Mountain, nel Michigan, fu missionario tra gli emigrati italiani di una cittadina cresciuta intorno alle miniere di ferro. Seguì la costruzione e la decorazione di una nuova chiesa e nel 1903 raccontò l’esperienza nel Ricordo agli italiani di Iron Mountain.',
            'Born in Agira on 15 January 1871, Sinopoli di Giunta was ordained in Nicosia in 1894. He served as a missionary to Italian immigrants in Iron Mountain, Michigan, a town that grew up around the iron mines. He helped oversee the building and decoration of a new church and wrote about the experience in his 1903 account, Ricordo agli italiani di Iron Mountain.'),
          l('Tornato ad Agira, nel 1914 divenne prevosto e parroco di Santa Margherita, dove si dedicò alla vita della comunità e alla cura della chiesa. Nel 1928 papa Pio XI gli conferì il titolo di protonotaro apostolico.',
            'Back in Agira, he became provost and parish priest at Santa Margherita in 1914, serving the community and caring for the church. In 1928 Pope Pius XI granted him the title of apostolic protonotary.'),
        ],
      },
      {
        id: 'rampolla', title: l('Il cardinale Rampolla e il conclave del 1903', 'Cardinal Rampolla and the conclave of 1903'),
        paragraphs: [
          l('Papa Benedetto XV gli affidò la biografia di Mariano Rampolla del Tindaro, il cardinale siciliano che era stato segretario di Stato di Leone XIII. Il cardinale Mariano Rampolla del Tindaro uscì a Roma nel 1923 e ripercorre la carriera del cardinale e il suo lavoro diplomatico, in particolare nei rapporti della Santa Sede con la Spagna e la Francia.',
            'Pope Benedict XV commissioned him to write the biography of Mariano Rampolla del Tindaro, the Sicilian cardinal who had served as Leo XIII’s secretary of state. Il cardinale Mariano Rampolla del Tindaro was published in Rome in 1923 and traces Rampolla’s career and diplomatic work, particularly the Holy See’s relations with Spain and France.'),
          l('Rampolla era tra i candidati più votati al conclave del 1903. Il cardinale Jan Puzyna comunicò il veto contro la sua elezione in nome dell’imperatore Francesco Giuseppe d’Austria. Il conclave elesse Giuseppe Sarto, che prese il nome di Pio X.',
            'Rampolla was among the leading candidates at the 1903 conclave. Cardinal Jan Puzyna announced a veto against his election on behalf of Emperor Franz Joseph of Austria. The conclave elected Giuseppe Sarto, who took the name Pius X.'),
        ],
      },
      {
        id: 'agyrium', title: l('Agyrium e gli archivi di Agira', 'Agyrium and Agira’s archives'),
        paragraphs: [
          l('Alla storia religiosa della sua città dedicò San Filippo d’Agira e il suo tempo, pubblicato nel 1899. Nel 1911 pubblicò La Badia regia di Santa Maria Latina in Agira. Studiò le pergamene dell’abbazia, nota anche come abbazia di San Filippo, e nel 1926 pubblicò una sintesi dei documenti che aveva riordinato.',
            'He wrote about the religious history of his home town in San Filippo d’Agira e il suo tempo, published in 1899. In 1911 he published La Badia regia di Santa Maria Latina in Agira. He studied the parchments of the abbey, also known as San Filippo Abbey, and in 1926 published summaries of the documents he had organised.'),
          l('Per molti anni lavorò ad Agyrium, una storia di Agira dalle origini al suo tempo. Ne preparò più stesure e il testo rimase inedito durante la sua vita. La biblioteca comunale conserva il dattiloscritto, oggi consultabile anche online.',
            'For many years he worked on Agyrium, a history of Agira from its origins to his own day. He prepared several drafts, and the work remained unpublished in his lifetime. The public library holds the typescript, which can now also be read online.'),
        ],
      },
      section('biblioteca', l('La biblioteca Pietro Mineo e il ricordo ad Agira', 'The Pietro Mineo Library and his legacy in Agira'), [
        l('Dagli anni Venti lavorò come bibliotecario alla comunale Pietro Mineo. Riordinò le raccolte, contribuì ad aprire una nuova sala di lettura e collaborò al catalogo degli incunaboli, i libri stampati nel Quattrocento, pubblicato nel 1936.',
          'From the 1920s he worked as a librarian at the Pietro Mineo Public Library. He reorganised its collections, helped open a new reading room and contributed to the 1936 catalogue of its incunabula, or books printed in the fifteenth century.'),
        l('Morì ad Agira nel 1940. L’Università Popolare del Tempo Libero, nata ad Agira nel 2003, fu intitolata alla sua memoria.',
          'He died in Agira in 1940. The Università Popolare del Tempo Libero, an adult education association founded in Agira in 2003, was named in his memory.'),
      ], reading('Biografia e documenti · Agira.org', 'Biography and documents · Agira.org', sinopoli)),
    ], { internalLinksOnly: true }),
  profile('emilio-morina', 'Emilio Morina', 'morinaImaginedBust',
    l('1888–1981', '1888–1981'), l('Medico e poeta', 'Physician and poet'),
    l('Medico a New York e poeta in dialetto agirino, Emilio Morina raccontò il paese natale attraverso le voci, i lavori e le abitudini di ogni giorno.',
      'A physician in New York and a poet in Agira’s dialect, Emilio Morina wrote about his home town through its everyday voices, trades and habits.'),
    [
      section('due-sponde', l('Tra Agira e New York', 'Between Agira and New York'), [
        l('Morina nacque ad Agira nel 1888. Dopo gli studi di medicina e la specializzazione in pediatria, partì per gli Stati Uniti nel 1922. Esercitò a New York e visse a Brooklyn. Aveva già pubblicato poesie prima di partire: la distanza diede un nuovo contesto a un legame con Agira che era presente fin dai primi versi.',
          'Morina was born in Agira in 1888. After studying medicine and specialising in paediatrics, he left for the United States in 1922. He practised in New York and lived in Brooklyn. He had already published poetry before leaving; distance gave a new setting to a bond with Agira that was there from his earliest verses.'),
      ], reading('Un poeta tra due continenti · Graziella Graziano', 'A poet between two continents · Graziella Graziano', morina)),
      section('poesia', l('Una lingua per la vita del paese', 'A language for everyday life'), [
        l('Da Primintiu a La surgiva, Morina tornò alle parole con cui aveva imparato a conoscere Agira. Nei suoi versi ci sono le feste e le fatiche, i mestieri e i pettegolezzi. La lingua locale permette di cogliere il ritmo di una conversazione e l’ironia con cui si racconta un fatto di paese.',
          'From Primintiu to La surgiva, Morina returned to the words through which he had learned to know Agira. His verses capture celebrations and hardships, trades and gossip. The local dialect preserves the rhythms of conversation and the humour of a story told around town.'),
      ], reading('Le raccolte e la lingua di Morina', 'Morina’s collections and language', morina)),
      section('antologia', l('Da dove cominciare a leggerlo', 'Where to start reading'), [
        l('L’antologia del 2006, promossa dall’Università Popolare di Agira e curata con il contributo di Concetta Brex, riunisce una scelta di liriche. Si può cominciare da La surgiva e poi seguire le scene della vita quotidiana: il lavoro, gli incontri e i piccoli gesti da cui Morina ricavava una poesia.',
          'The 2006 anthology, promoted by Agira’s community education association and prepared with the contribution of Concetta Brex, brings together a selection of poems. A reader might start with La surgiva and then follow the scenes of everyday life: work, encounters and the small gestures from which Morina made poetry.'),
      ], reading('Consulta l’antologia Le poesie di Emilio Morina', 'Explore the anthology Le poesie di Emilio Morina', 'https://diazilla.com/doc/411297/le-poesie-di-emilio-morina--516kb')),
    ]),
  profile('angelo-valenti', 'Angelo Valenti', 'valentiImaginedBust',
    l('1891–1975', '1891–1975'), l('Avvocato e filantropo', 'Lawyer and philanthropist'),
    l('Dalla zolfara di Zimbalìo alla professione di avvocato a Milano, Angelo Valenti conobbe il valore di poter studiare. Con Angela Corazza aiutò molti giovani agirini a formarsi e a trovare il proprio posto nel mondo del lavoro.',
      'From the Zimbalìo sulphur mine to a legal career in Milan, Angelo Valenti learned what a chance to study could mean. With Angela Corazza, he helped young people from Agira gain qualifications and find their footing at work.'),
    [
      {
        id: 'agira-milano', title: l('Dalla zolfara al diritto marittimo', 'From the sulphur mine to maritime law'),
        paragraphs: [
          l('Valenti crebbe ad Agira in una famiglia di poche risorse. Da ragazzo affiancò per breve tempo il padre nella zolfara di Zimbalìo, dove lavoravano anche i carusi, i ragazzi addetti ai lavori di miniera. Riprese poi gli studi e nel 1911 si laureò in giurisprudenza a Catania. Le fonti riportano due anni di nascita: il 1891 e, nella biografia della Famiglia Agirina, il 1890.',
            'Valenti grew up in Agira in a family of modest means. As a boy he briefly worked alongside his father at the Zimbalìo sulphur mine, where children known as carusi worked underground. He went back to school and graduated in law in Catania in 1911. Accounts give two years of birth: 1891, or 1890 in the Famiglia Agirina’s biography.'),
          l('Si arruolò volontario nella Prima guerra mondiale. Sottotenente di artiglieria, fu ferito nel 1916 e ricevette la Croce di Guerra. Nel dopoguerra si trasferì a Milano, dove si specializzò nel diritto marittimo. La professione lo portò a lavorare anche all’estero.',
            'He volunteered for military service in the First World War. An artillery second lieutenant, he was wounded in 1916 and received the Italian War Cross. After the war he moved to Milan and specialised in maritime law, which also took him abroad.'),
        ],
      },
      {
        id: 'formazione', title: l('Dalle borse di studio al primo lavoro', 'From scholarships to a first job'),
        paragraphs: [
          l('Nel 1957 avviò un programma di borse di studio per i giovani agirini che non potevano sostenere da soli le spese della formazione. I primi corsi si tennero in un convitto a Monguzzo, in provincia di Como: vitto e alloggio permettevano ai ragazzi di seguire le lezioni e le esercitazioni fino alla qualifica professionale.',
            'In 1957 he launched a scholarship programme for young people from Agira who could not afford training. The first courses took place at a boarding school in Monguzzo, in the province of Como. With room and board covered, students could attend classes and practical sessions until they earned a vocational qualification.'),
          l('Nel 1971 fondò a Milano la Famiglia Agirina. L’associazione proseguiva il sostegno anche dopo l’assunzione, aiutando i giovani a trovare casa e a inserirsi nella vita milanese.',
            'In 1971 he founded the Famiglia Agirina in Milan. The association continued to help young people after they found work, supporting them as they looked for housing and settled into life in the city.'),
        ],
      },
      section('fondazione', l('La Fondazione Angelo e Angela Valenti', 'The Angelo and Angela Valenti Foundation'), [
        l('Con la moglie Angela Corazza sostenne famiglie, associazioni e parrocchie. I due destinarono parte del patrimonio alla Fondazione Angelo e Angela Valenti, riconosciuta con decreto del 22 novembre 1971. Quando Angelo morì a Sanremo nel 1975, Angela assunse la presidenza e portò avanti il lavoro.',
          'With his wife Angela Corazza, he supported families, associations and parishes. The couple set aside part of their estate for the Angelo and Angela Valenti Foundation, which received legal recognition by decree on 22 November 1971. When Angelo died in Sanremo in 1975, Angela took over as president and carried on the work.'),
        l('Il loro sostegno si estese alla ricerca: grazie a una donazione dei coniugi, nel 1983 l’Istituto Mario Negri aggiunse una torre per i laboratori alla sede milanese di via Eritrea. La loro memoria è legata anche a Corte Valenti, sede della biblioteca comunale di Garbagnate Milanese, e allo stadio comunale di Agira, che porta il nome di Angelo.',
          'Their support extended to scientific research: a donation from the couple enabled the Mario Negri Institute to add a laboratory tower to its Via Eritrea site in Milan in 1983. The couple is also remembered at Corte Valenti, home to Garbagnate Milanese’s public library, and at Agira’s municipal stadium, which bears Angelo’s name.'),
      ], reading('Biografia di Angelo Valenti · Famiglia Agirina di Milano', 'Angelo Valenti’s biography · Famiglia Agirina in Milan', valenti)),
    ], { internalLinksOnly: true }),
);
