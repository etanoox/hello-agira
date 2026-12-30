import { pageUrl, type Locale } from '../lib/i18n';
import { imageReference } from '../lib/schema';

export const breadForLifeHero = 'breadForLifeOven';
export const breadForLifeDate = '2027-01-05';

export function getBreadForLife(lang: Locale) {
 const l = (it: string, en: string) => lang === 'it' ? it : en;
 return {
 title: l('Un Pane per la Vita 2027 ad Agira | Hello Agira', 'Un Pane per la Vita 2027 in Agira | Hello Agira'),
 name: 'Un Pane per la Vita 2027',
 heading: l('Un Pane\nper la Vita.', 'Un Pane\nper la Vita.'),
 description: l('Il 5 gennaio 2027, la 35ª edizione di Un Pane per la Vita nei quartieri alti di Agira: tradizioni, sapori e solidarietà per l’UNICEF. Ingresso gratuito.', 'On 5 January 2027, the 35th Un Pane per la Vita in Agira’s upper historic quarters brings together local food, traditions and fundraising for UNICEF. Free admission.'),
 intro: l('Il 5 gennaio Agira si ritrova tra i suoi quartieri alti: forni a legna, sapori della tradizione e il piacere di stare insieme diventano un aiuto concreto per i bambini, attraverso una raccolta fondi interamente destinata all’UNICEF.', 'On 5 January, Agira gathers in its upper historic quarters: wood-fired ovens, traditional food and the pleasure of being together become practical support for children, through fundraising entirely devoted to UNICEF.'),
 sections: [
 {id:'comunita',label:l('01 / UNA FESTA DI COMUNITÀ','01 / A COMMUNITY CELEBRATION'),title:l('Mani al lavoro,\nporte aperte.','Working together,\nopening doors.'),paragraphs:[
 l('Un Pane per la Vita è organizzata dall’Associazione Amici del Presepe e si rinnova ogni anno il 5 gennaio. I preparativi iniziano subito dopo la conclusione del Presepe Vivente: i soci dedicano tempo ed energie all’organizzazione e realizzano e allestiscono a mano gli stand.', 'Organised by the Associazione Amici del Presepe, Un Pane per la Vita returns every year on 5 January. Preparations begin as soon as the Living Nativity ends: members give their time and energy to organising the event and building and decorating the stands by hand.'),
 l('Anche gli abitanti della zona partecipano, mettendo a disposizione i propri forni a legna per preparare le tradizionali fruate. È un lavoro condiviso che racconta la disponibilità delle persone e il calore del paese.', 'Local residents also take part, making their wood-fired ovens available to prepare traditional fruate. This shared effort reflects the generosity of the people and the warmth of the town.') ]},
 {id:'sapori',label:l('02 / SAPORI E SOLIDARIETÀ','02 / FOOD AND SOLIDARITY'),title:l('Le cose semplici.\nUn gesto che conta.','Simple pleasures.\nA gesture that matters.'),paragraphs:[
 l('Dai forni a legna del quartiere usciranno le fruate. Agli stand troverai panini con salsiccia, vino, maccheroni al sugo tradizionale, ceci, fagioli e dolci tipici agirini.', 'Local wood-fired ovens will turn out freshly baked fruate. The stalls will serve sausage sandwiches, wine, macaroni with traditional sauce, chickpeas, beans and sweets from Agira.'),
 l('Il cuore della manifestazione è ritrovarsi, condividere qualche ora di festa e riscoprire il valore delle cose semplici. I fondi raccolti vengono destinati interamente all’UNICEF, a sostegno dei bambini. Nella precedente edizione sono stati donati 3.000 €', 'At the heart of the event is the opportunity to come together, share a few hours of celebration and rediscover the value of simple things. All funds raised are donated to UNICEF to support children. At the previous edition, €3,000 was donated.') ]},
 {id:'programma',label:l('03 / EDIZIONE 2027','03 / THE 2027 EDITION'),title:l('Il programma del 5 gennaio 2027','Programme for 5 January 2027'),paragraphs:[
 l('Ore 18:00 – Saluto istituzionale della Fanfara dei Bersaglieri di Zafferana Etnea al Monumento ai Caduti.', '18:00 – The Bersaglieri brass band from Zafferana Etnea will give a ceremonial salute at the war memorial (Monumento ai Caduti).'),
 l('Dalle 19:00 alle 23:59 – Un Pane per la Vita nella zona alta del borgo di Agira. La fanfara accompagnerà la serata con la sua musica.', '19:00–23:59 – Un Pane per la Vita in the upper part of Agira’s old town. The band will play throughout the evening.'),
 l('Per i bambini torna la Befana Domitilla con dolci sorprese. Chi le scriverà una poesia riceverà la «calza della meraviglia».', 'La Befana Domitilla returns with sweet surprises for children. Those who write her a poem will receive a special stocking, the “calza della meraviglia”.'),
 l('Saranno disponibili bus navetta gratuiti.', 'Free shuttle buses will be available.') ]},
 ],
 faqs:[
 {q:l('L’ingresso è gratuito? Serve prenotare?','Is admission free? Do I need to book?'),a:l('L’ingresso alla manifestazione è gratuito e non è richiesta la prenotazione.', 'Admission to the event is free and no booking is required.')},
 {q:l('Sono previste navette?','Will shuttle buses be available?'),a:l('Sì, per la manifestazione saranno disponibili bus navetta gratuiti.', 'Yes, free shuttle buses will be available for the event.')},
 {q:l('A chi sono destinati i fondi raccolti?','Who benefits from the fundraising?'),a:l('I fondi raccolti sono destinati interamente all’UNICEF, a sostegno dei bambini. Nella precedente edizione sono stati donati 3.000 €', 'All funds raised are donated to UNICEF to support children. At the previous edition, €3,000 was donated.')},
 ]
 };
}
export function getBreadForLifeGraph(origin: URL, lang: Locale) {
 const c=getBreadForLife(lang), root=origin.origin;
 const page=new URL(pageUrl('breadForLife',lang),root).href;
 const id=new URL(pageUrl('breadForLife','it')+'#edizione-2027',root).href;
 return {'@context':'https://schema.org','@graph':[
 {'@type':'Event','@id':id,name:c.name,description:c.description,url:page,startDate:breadForLifeDate + 'T19:00:00+01:00',
 endDate:breadForLifeDate + 'T23:59:00+01:00',
 performer:{'@type':'PerformingGroup',name:'Fanfara dei Bersaglieri di Zafferana Etnea'},
 offers:{'@type':'Offer',price:0,priceCurrency:'EUR'},
 eventStatus:'https://schema.org/EventScheduled',eventAttendanceMode:'https://schema.org/OfflineEventAttendanceMode',isAccessibleForFree:true,image:imageReference(origin, breadForLifeHero),organizer:{'@type':'Organization',name:'Associazione Amici del Presepe',url:'https://www.facebook.com/AmicidelPresepeAgiraOfficialPage'},location:{'@type':'Place',name:lang==='it'?'Quartieri alti del centro storico di Agira':'Upper quarters of Agira’s historic centre',address:{'@type':'PostalAddress',addressLocality:'Agira',addressRegion:'Sicilia',postalCode:'94011',addressCountry:'IT'}},mainEntityOfPage:{'@id':page+'#page'}},
 {'@type':'BreadcrumbList','@id':page+'#breadcrumb',itemListElement:[{'@type':'ListItem',position:1,name:'Hello Agira',item:root+'/'+lang+'/'},{'@type':'ListItem',position:2,name:lang==='it'?'Eventi':'Events',item:new URL(pageUrl('events',lang),root).href},{'@type':'ListItem',position:3,name:c.name,item:page}]},
 {'@type':'WebPage','@id':page+'#page',mainEntity:{'@id':id},breadcrumb:{'@id':page+'#breadcrumb'},primaryImageOfPage:imageReference(origin, breadForLifeHero)}
 ]};
}
