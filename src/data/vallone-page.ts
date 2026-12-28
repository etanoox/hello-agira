import type { Locale } from '../lib/i18n';
import type { SightPage } from './sight-pages';

import italianAudio from './vallone-audio-it.json';
import englishAudio from './vallone-audio-en.json';

export function getVallonePage(lang: Locale): SightPage {
  const l = (it: string, en: string) => lang === 'it' ? it : en;
  const site = 'https://www.cutgana.unict.it';
  const reserve = site + '/aree-protette/vallone-di-piano-della-corte';
  const route = site + '/sites/cutgana.unict.it/files/files/SAVallone2019-2020.pdf';
  return {
    id: 'vallone', name: 'Vallone di Piano della Corte',
    audio: {
      publishedOn: '2026-12-28',
      language: lang,
      title: l('Lungo il torrente Brace', 'Along the Brace stream'),
      introduction: l('Ascolta il bosco e segui il corso del Brace, dal pioppo monumentale ai calanchi. Sette tracce con trascrizione.', 'Listen to the woodland and follow the Brace from towering poplars to clay ridges. Seven tracks with transcripts.'),
      chapters: (lang === 'it' ? italianAudio : englishAudio).chapters,
      credit: l('Audioguida gratuita realizzata e curata da Giuseppe Ricceri per Hello Agira.', 'Free audio guide created and curated by Giuseppe Ricceri for Hello Agira.'),
    },
    category: l('Natura · Riserva naturale orientata', 'Nature · Nature reserve'),
    title: l('Vallone di Piano della Corte ad Agira | Hello Agira', 'Vallone di Piano della Corte Nature Reserve, Agira | Hello Agira'),
    description: l('Scopri la riserva di Agira lungo il torrente Brace, il pioppo monumentale e i calanchi. Percorso guidato, punto di ritrovo e contatti del CUTGANA.', 'Explore the Brace stream, a monumental black poplar and eroded clay slopes near Agira. Plan a guided visit with CUTGANA.'),
    image: 'historyHero', coverCaption: l('Agira tra campi e ulivi', 'Agira among fields and olive trees'),
    location: l('Monti Erei · Agira, Sicilia', 'Erei hills · Agira, Sicily'),
    mapQuery: 'Via Zebugg, Agira, Enna, Sicilia',
    introduction: l('Tra le colline di Agira, il torrente Brace attraversa un bosco di salici e pioppi. Più a valle, dalle rive umide basta alzare lo sguardo per incontrare i solchi profondi dei versanti di argilla.', 'In the hills around Agira, the Brace stream runs beneath willows and poplars. Further downstream, look up from the damp banks to see deep grooves in the clay slopes.'),
    facts: [
      {label:l('Audioguida','Audio guide'),value:l('Italiano · 7 tracce','English · 7 tracks')},
      {label:l('Ritrovo','Meeting point'),value:'Via Zebugg, Agira'},
      {label:l('In riserva','In the reserve'),value:l('Circa 1 ora e 30 minuti','About 90 minutes')},
      {label:l('Difficoltà indicata','Route rating'),value:l('Lieve','Easy')},
      {label:l('Gestione','Managed by'),value:l('CUTGANA · Università di Catania','CUTGANA · University of Catania')},
    ],
    visitorNote:l('Concorda la visita con il CUTGANA. Conferma orario, punto esatto in via Zebugg, disponibilità della navetta e condizioni del percorso.', 'Arrange your visit with CUTGANA. Confirm the time, exact spot on Via Zebugg, shuttle availability and trail conditions.'),
    visitorContacts:[
      {label:'visite.cutgana@unict.it',href:'mailto:visite.cutgana@unict.it'},
      {label:'+39 095 6139260',href:'tel:+390956139260'},
      {label:l('Contatta il CUTGANA','Contact CUTGANA'),href:site+'/contatti'},
    ],
    story:[
      {title:l('1. Cinque chilometri lungo il Brace','1. Five kilometres along the Brace'),paragraphs:[
        l('Il 25 luglio 2000 nasce la riserva naturale orientata Vallone di Piano della Corte. I suoi 146 ettari seguono il torrente per circa cinque chilometri, comprendendo una fascia di terreno su ciascuna sponda. Questa misura descrive l’estensione della riserva. La lunghezza della passeggiata dipende dal percorso concordato.', 'Established on 25 July 2000, the reserve covers 146 hectares along roughly five kilometres of the stream, including land on either bank. This is the extent of the reserve. Your walking distance depends on the route agreed with your guide.'),
        l('Per capire perché si proteggono entrambe le rive, segui il corso del Brace con lo sguardo. Dove cambiano i terreni che il torrente attraversa, cambiano anche le piante che riescono a crescere lungo le sue sponde.', 'Look along the stream to see why both banks matter. As the ground beneath the water changes, so do the plants that thrive along its edges.')
      ]},
      {title:l('2. Un tetto di foglie','2. A roof of leaves'),paragraphs:[
        l('Nel tratto alto i rami dei salici si protendono da una riva verso l’altra. In alcuni punti le chiome si incontrano sopra il letto del torrente. È la forma del bosco a suggerire il nome di “foresta a galleria”. Fra gli alberi crescono anche olmi, sambuchi e pioppi bianchi.', 'Upstream, willow branches reach across the water from opposite banks. Where their crowns meet over the stream bed, they form a natural tunnel known as a gallery forest. Elms, elders and white poplars grow here too.'),
        l('Fra i pioppi neri del Vallone spiccano esemplari di grandi dimensioni e di notevole età. Uno è stato censito come albero monumentale. Chiedi alla guida se il percorso del giorno permette di osservarlo.', 'Several black poplars stand out for their age and size. One has been recorded as a monumental tree. Ask your guide whether you can see it on the day’s route.')
      ]},
      {title:l('3. L’acqua disegna i calanchi','3. How water shapes the slopes'),paragraphs:[
        l('Più a valle, sul fondo umido crescono fitte tamerici. Sui fianchi della valle l’acqua che scorre sull’argilla scava solchi ramificati, separati da creste sottili. Sono i calanchi. Qui trovano spazio lo sparto steppico e il malvone di Agrigento.', 'Further down the valley, tamarisks grow in dense stands on damp ground. Water running over the clay slopes cuts branching channels divided by narrow ridges. These eroded formations are called calanchi. Esparto grass and the Agrigento mallow grow on these slopes.')
      ]},
      {title:l('4. Il Vallone nelle stagioni','4. The valley through the seasons'),paragraphs:[
        l('Il Brace ha un regime torrentizio. Dopo le piogge e nei periodi asciutti, la quantità d’acqua può cambiare molto. Sul fondo della valle alcune piccole raccolte d’acqua persistono anche nei mesi secchi. Sono ambienti preziosi per anfibi e rettili.', 'The flow of the Brace varies considerably between wet and dry spells. Some small pools on the valley floor hold water even in dry months, providing valuable habitat for amphibians and reptiles.'),
        l('Dal 2015 il Vallone è una Zona Speciale di Conservazione della rete europea Natura 2000, identificata dal codice ITA060007.', 'In 2015 the valley was designated a Special Area of Conservation in the European Natura 2000 network, under code ITA060007.')
      ]},
      {title:l('5. Dal paese alla riserva e ritorno','5. From town to the reserve and back'),paragraphs:[
        l('L’itinerario guidato del CUTGANA parte da via Zebugg, ad Agira. Una navetta accompagna il gruppo all’ingresso della riserva. Dopo le indicazioni della guida, l’escursione prevede circa dieci soste di osservazione.', 'The CUTGANA itinerary starts on Via Zebugg in Agira. A shuttle takes the group to the reserve entrance. After a briefing, the guided walk includes around ten observation stops.'),
        l('Il programma prosegue in via Diodorea 31, a Palazzo Giunta. Nel Laboratorio naturalistico ambientale Diodoro Siculo, i reperti geologici e paleontologici aiutano a leggere la storia dei Monti Erei. Il trasferimento e la visita al laboratorio si aggiungono al tempo trascorso nella riserva.', 'The programme continues at Palazzo Giunta, 31 Via Diodorea. Geological specimens and fossils at the Diodoro Siculo natural history centre tell the story of the Erei hills. Allow extra time for transfers and this visit.')
      ], link:{label:l('Itinerario CUTGANA · PDF 2019–2020','CUTGANA itinerary · 2019–2020 PDF in Italian'),href:route}}
    ],
    highlights:[
      {title:l('Le chiome','The canopy'),text:l('Guarda dove i rami delle due sponde si incontrano sopra il torrente.', 'Look for branches meeting above the stream from opposite banks.')},
      {title:l('Le creste di argilla','Clay ridges'),text:l('Segui con gli occhi i solchi più piccoli fino al punto in cui confluiscono.', 'Trace the smallest channels with your eyes to where they join.')},
    ],
    practical:[
      {title:l('Prima di partire','Before you set out'),text:l('Indossa scarpe da trekking e abiti da escursione. Il percorso dipende dal meteo. Segui le indicazioni della guida.', 'Wear hiking shoes and outdoor clothing. The route depends on the weather. Follow your guide’s instructions.')},
      {title:l('Osservare a distanza','Watch from a distance'),text:l('Porta un binocolo. Lascia piante e animali indisturbati e resta sul percorso indicato.', 'Bring binoculars. Leave wildlife and plants undisturbed and stay on the designated route.')}
    ],
    gallery:[], sources:[{title:l('CUTGANA · Scheda della riserva','CUTGANA · Reserve profile'),url:reserve},{title:l('CUTGANA · Programma della visita','CUTGANA · Visit programme'),url:route}]
  };
}
