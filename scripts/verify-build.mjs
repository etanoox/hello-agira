import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { eventHasEnded, splitCalendar } from '../src/lib/event-dates.ts';
import { imageMetadata, imageFile } from '../src/lib/image-metadata.ts';
import { people } from '../src/data/people.ts';
import { eventsArchiveUrl, pageUrl, personUrl, sightUrl } from '../src/lib/i18n.ts';
const directory = 'dist';
for (const name of fs.readdirSync(path.join(directory, 'images'))) {
  const file = path.join(directory, 'images', name);
  if (fs.statSync(file).isFile()) assert.ok(fs.statSync(file).size > 0, `Empty image: ${file}`);
}
const read = file => fs.readFileSync(path.join(directory,file),'utf8');
const htmlPages = ['it/index.html','en/index.html','it/itinerari/index.html','en/itineraries/index.html','it/cosa-vedere/index.html','en/things-to-see/index.html','it/mangiare/index.html','en/food-and-drink/index.html','it/dormire/index.html','en/where-to-stay/index.html','it/storia/index.html','en/history/index.html','it/eventi/index.html','en/events/index.html','it/sagra-cassatella/index.html','en/cassatella-festival/index.html'];
const detailPairs = [
  { it: pageUrl('audio','it'), en: pageUrl('audio','en') },
  { it: '/it/eventi/archivio/', en: '/en/events/archive/' },
  { it: '/it/natale-quartiere-rocche/', en: '/en/christmas-in-the-rocche-quarter/' },
  { it: '/it/storia/personaggi/', en: '/en/history/people/' },
  ...people.map(person => ({ it: personUrl(person.slugs.it, 'it'), en: personUrl(person.slugs.en, 'en') })),
  { it: '/it/un-pane-per-la-vita/', en: '/en/un-pane-per-la-vita/' },
  { it: '/it/invecchiare-non-significa-arrendersi/', en: '/en/growing-older-seminar/' },
  { it: '/it/convegno-diodoro-siculo/', en: '/en/diodorus-siculus-conference/' },
  { it: '/it/quiz/', en: '/en/quiz/' },
  { it: '/it/cosa-vedere/palazzo-baronale-zuccaro/', en: '/en/things-to-see/palazzo-baronale-zuccaro/' },
  { it: '/it/cosa-vedere/circolo-degli-operai/', en: '/en/things-to-see/workers-club/' },
  { it: '/it/cosa-vedere/circolo-sociale-argyrium/', en: '/en/things-to-see/argyrium-social-club/' },
  { it: '/it/agira-borghi-piu-belli-italia/', en: '/en/agira-most-beautiful-villages-italy/' },
  { it: '/it/natale-nessun-dorma/', en: '/en/christmas-at-nessun-dorma/' },
  { it: '/it/motor-expo-agira/', en: '/en/motor-expo-agira/' },
  { it: '/it/cosa-vedere/chiesa-santa-margherita/', en: '/en/things-to-see/santa-margherita-church/' },
  { it: '/it/cosa-vedere/collegiata-santa-maria-maggiore/', en: '/en/things-to-see/santa-maria-maggiore-collegiate-church/' },
  { it: '/it/itinerari/i-palazzi-baronali/', en: '/en/itineraries/baronial-palaces/' },
  { it: '/it/itinerari/sicily-divide-tappa-agira/', en: '/en/itineraries/sicily-divide-agira/' },
  { it: '/it/itinerari/sui-passi-di-san-filippo/', en: '/en/itineraries/in-saint-philips-footsteps/' },
  { it: '/it/note-legali/', en: '/en/legal-notice/' },
  { it: '/it/ringraziamenti/', en: '/en/acknowledgements/' },
  { it: '/it/presepe-vivente/', en: '/en/living-nativity/' },
  { it: '/it/cosa-vedere/collegiata-ss-salvatore/', en: '/en/things-to-see/ss-salvatore-collegiate-church/' },
  { it: '/it/cosa-vedere/quartiere-delle-rocche/', en: '/en/things-to-see/rocche-quarter/' },
  { it: '/it/festa-san-filippo/', en: '/en/saint-philip-festival/' },
  { it: '/it/cassatella-di-agira/', en: '/en/cassatella-di-agira/' },
  { it: '/it/cosa-vedere/palazzo-baronale-manmano-gussio/', en: '/en/things-to-see/palazzo-baronale-manmano-gussio/' },
  { it: '/it/cosa-vedere/cimitero-militare-canadese/', en: '/en/things-to-see/agira-canadian-war-cemetery/' },
  { it: '/it/cosa-vedere/aron-memoria-ebraica/', en: '/en/things-to-see/aron-jewish-heritage/' },
  { it: '/it/cosa-vedere/chiesa-sant-antonio-di-padova/', en: '/en/things-to-see/saint-anthony-of-padua-church/' },
  { it: '/it/cosa-vedere/abbazia-san-filippo/', en: '/en/things-to-see/san-filippo-abbey/' },
  { it: '/it/cosa-vedere/castello-di-agira/', en: '/en/things-to-see/agira-castle/' },
  { it: '/it/itinerari/un-primo-incontro/', en: '/en/itineraries/a-first-encounter/' },
  { it: '/it/itinerari/prendila-con-calma/', en: '/en/itineraries/take-your-time/' },
  { it: '/it/itinerari/resta-un-po-di-piu/', en: '/en/itineraries/stay-a-little-longer/' },
];
htmlPages.push(...detailPairs.flatMap(pair => [pair.it, pair.en].map(url => url.slice(1) + 'index.html')));
const titles=[];
let totalAssets=0, totalLinks=0;
for (const file of htmlPages) {
  const lang=file.slice(0,2), html=read(file);
  for (const resource of html.matchAll(/<(?:script|iframe)\b[^>]*\ssrc="([^"]+)"/g)) {
    assert.ok(!/^https?:\/\/[^/]*(?:googletagmanager\.com|google-analytics\.com|google\.com)(?:\/|$)/.test(resource[1]), `${file}: no Google resources before consent`);
  }
  assert.ok(html.includes('data-cc="show-preferencesModal"'), `${file}: cookie preferences remain reachable`);
  assert.match(html,new RegExp(`<html[^>]+lang="${lang}"`),`${lang}: language`);
  assert.equal((html.match(/<h1[\s>]/g)||[]).length,1,`${lang}: one H1`);
  assert.match(html,/<main[^>]*id="main"/,`${lang}: main landmark`);
  const title=html.match(/<title>([^<]+)<\/title>/)?.[1];assert.ok(title);titles.push(title);
  assert.match(html,/<meta name="description" content="[^"]{30,}"/,`${lang}: description`);
  const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length,`${lang}: unique IDs`);
  const pageUrl=`https://test.invalid/${file.replace(/index\.html$/, '')}`;
  for(const match of html.matchAll(/<(?:a|link)\b[^>]*href="([^"]*)"/g)){
    const href=match[1]; if(href.startsWith('http')||href.startsWith('mailto:')||href.startsWith('tel:'))continue;
    assert.ok(href&&href!=='#',`${lang}: no empty links`);
    const url=new URL(href,pageUrl);
    const target=url.pathname.endsWith('/')?url.pathname+'index.html':url.pathname;
    assert.ok(fs.existsSync(path.join(directory,target)),`${lang}: local target ${target}`);
    if(url.hash){const targetHtml=read(target);assert.ok(targetHtml.includes(`id="${url.hash.slice(1)}"`),`${lang}: fragment ${url.hash}`);}
    totalLinks++;
  }
  for(const image of html.matchAll(/<img\b[^>]*>/g)){
    for(const attribute of ['alt','width','height','srcset'])assert.ok(image[0].includes(`${attribute}="`),`${lang}: image ${attribute}`);
    const src=image[0].match(/src="([^"]+)"/)?.[1];assert.ok(src&&fs.existsSync(path.join(directory,src)),`${lang}: image exists`);
    totalAssets++;
  }
  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
  const canonical=html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if(canonical){
    const expectedPath=`/${file.replace(/index\.html$/, '')}`;
    assert.equal(new URL(canonical).pathname,expectedPath,`${lang}: canonical path`);
    const itineraries=file.includes('itinerari')||file.includes('itineraries');
    const sights=file.includes('cosa-vedere')||file.includes('things-to-see');
    const eating=file.includes('mangiare')||file.includes('food-and-drink');
    const stay=file.includes('dormire')||file.includes('where-to-stay');
    const history=file.includes('storia')||file.includes('/history/');
    const festival=file.includes('sagra-cassatella')||file.includes('cassatella-festival');
    const events=file.includes('/eventi/')||file.includes('/events/');
    const detailPair=detailPairs.find(pair=>pair.it===expectedPath||pair.en===expectedPath);
    const alternatePaths=detailPair?{...detailPair,'x-default':detailPair.it}:itineraries?{it:'/it/itinerari/',en:'/en/itineraries/','x-default':'/it/itinerari/'}:sights?{it:'/it/cosa-vedere/',en:'/en/things-to-see/','x-default':'/it/cosa-vedere/'}:eating?{it:'/it/mangiare/',en:'/en/food-and-drink/','x-default':'/it/mangiare/'}:stay?{it:'/it/dormire/',en:'/en/where-to-stay/','x-default':'/it/dormire/'}:history?{it:'/it/storia/',en:'/en/history/','x-default':'/it/storia/'}:events?{it:'/it/eventi/',en:'/en/events/','x-default':'/it/eventi/'}:festival?{it:'/it/sagra-cassatella/',en:'/en/cassatella-festival/','x-default':'/it/sagra-cassatella/'}:{it:'/it/',en:'/en/','x-default':'/it/'};
    for(const code of ['it','en','x-default']){
      const alternate=html.match(new RegExp(`<link rel="alternate" hreflang="${code}" href="([^"]+)"`))?.[1];
      assert.ok(alternate,`${lang}: ${code} alternate`);
      assert.equal(new URL(alternate).pathname,alternatePaths[code],`${lang}: ${code} alternate path`);
    }
    if(detailPair) {
      for(const code of ['it','en']) {
        const visibleLinks=[...html.matchAll(new RegExp(`<a[^>]+href="([^"]+)"[^>]+hreflang="${code}"`, 'g'))];
        assert.equal(visibleLinks.length, 2, `${file}: header and footer language links`);
        for(const link of visibleLinks) assert.equal(link[1],detailPair[code],`${file}: translated itinerary link`);
      }
    }
    assert.ok(!html.includes('noindex,nofollow'));
    assert.ok(read('sitemap.xml').includes(canonical));
    const graph=JSON.parse(html.match(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)?.[1]||'{}');
    const page=graph['@graph']?.find(node=>node['@type']==='WebPage');
    assert.equal(page?.url,canonical,`${lang}: WebPage structured URL`);
  }else assert.ok(html.includes('noindex,nofollow'));
}
for (const file of ['it/cosa-vedere/castello-di-agira/index.html','en/things-to-see/agira-castle/index.html']) {
  const html=read(file);
  assert.ok(html.includes('data-audio-guide'), 'Castle audio guide is available');
  assert.equal((html.match(/<a\b[^>]*\sdata-audio-chapter(?:\s|>)/g) || []).length, 7, 'Castle guide has seven chapters');
  for (const match of html.matchAll(/href="(\/audio\/castello\/en\/[^"]+\.mp3)"/g)) {
    assert.ok(fs.existsSync(path.join(directory, match[1])), `Missing castle audio: ${match[1]}`);
  }
  const iframeSources = [...html.matchAll(/<iframe\b[^>]*\ssrc="([^"]+)"/g)].map(match => match[1]);
  assert.equal(iframeSources.length, 0, 'No Google or map iframe loads before consent');
  if(html.includes('rel="canonical"')) assert.ok(html.includes('TouristAttraction') && html.includes('BreadcrumbList'), 'Place structured data');
}
assert.notEqual(titles[0],titles[1],'Localized titles must differ');
for(const file of ['404.html','robots.txt','sitemap.xml','_redirects','_headers','favicon.svg'])assert.ok(fs.existsSync(path.join(directory,file)),`Required ${file}`);
assert.match(read('_redirects'),/^\/ \/it\/ 301/m);
assert.ok(!read('sitemap.xml').includes('404'));
console.log('PASS: IT/EN home, seven editorial page pairs and six itinerary pairs and three place pairs, ' + totalLinks + ' local links, ' + totalAssets + ' image uses, metadata, JSON-LD, hreflang, sitemap, redirect and 404.');

const htmlAt = url => read(url.slice(1) + 'index.html');
for (const lang of ['it', 'en']) {
  const calendarUrl = pageUrl('events', lang);
  const archiveUrl = eventsArchiveUrl(lang);
  const calendar = htmlAt(calendarUrl);
  const archive = htmlAt(archiveUrl);
  assert.ok(calendar.includes(`href="${archiveUrl}"`) && archive.includes(`href="${calendarUrl}"`), `${lang}: calendar and archive are linked`);
}

const verifyEventListing = (lang, key, through, archiveFragment = '') => {
  const href = pageUrl(key, lang);
  const past = eventHasEnded(through);
  const calendar = htmlAt(pageUrl('events', lang));
  const archive = htmlAt(eventsArchiveUrl(lang));
  assert.equal(calendar.includes(`href="${href}"`), !past, `${lang}/${key}: listed in the calendar through the end`);
  assert.equal(archive.includes(`href="${href}${archiveFragment}"`), past, `${lang}/${key}: archived after the end`);
};
for (const lang of ['it', 'en']) {
  verifyEventListing(lang, 'festival', '2026-11-15', '#edizione-2026');
  verifyEventListing(lang, 'agingSeminar', '2026-11-28');
  verifyEventListing(lang, 'nativity', '2026-12-25', '#edizione-2026');
  verifyEventListing(lang, 'breadForLife', '2027-01-05');
  verifyEventListing(lang, 'saintFestival', '2027-05-12');
}

const testEvents = [
  { id: 'confirmed', date: '2026-11-21' },
  { id: 'tentative', date: '2026-11', tentative: true },
  { id: 'multi-day', date: '2026-11-13', through: '2026-11-15' },
];
const beforeMidnight = splitCalendar(testEvents, new Date('2026-11-15T22:59:59Z'));
assert.deepEqual(beforeMidnight.upcoming.map(event => event.id), ['multi-day', 'confirmed']);
assert.equal(beforeMidnight.past.length, 0, 'Multi-day event remains listed for the entire final day in Rome');
const afterMidnight = splitCalendar(testEvents, new Date('2026-11-15T23:00:00Z'));
assert.deepEqual(afterMidnight.past.map(event => event.id), ['multi-day']);
assert.deepEqual(afterMidnight.tentative.map(event => event.id), ['tentative']);
assert.equal(eventHasEnded('2026-12-25T05:00:00+01:00', new Date('2026-12-25T03:59:59Z')), false);
assert.equal(eventHasEnded('2026-12-25T05:00:00+01:00', new Date('2026-12-25T04:00:00Z')), true);
console.log('PASS: Event archive IT/EN, existing detail links, tentative dates, and event endings in Europe/Rome.');

const roccheEventIds = [];
for (const lang of ['it', 'en']) {
  const eventUrl = pageUrl('roccheChristmas', lang);
  const districtUrl = sightUrl('rocche', lang);
  const html = htmlAt(eventUrl);
  const events = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap(([, json]) => JSON.parse(json)['@graph'] ?? []).filter(item => item['@type'] === 'Event');
  assert.equal(events.length, 1, `${lang}: one Rocche Christmas event`);
  const event = events[0];
  assert.equal(event.startDate, '2026-12-19', `${lang}: exact date without an invented time`);
  assert.equal(event.isAccessibleForFree, true);
  assert.equal(event.organizer.name, 'Associazione Quartiere Rocche di Agira');
  assert.equal(new URL(event.location.url).pathname, districtUrl);
  assert.ok(html.includes(`href="${districtUrl}"`) && htmlAt(districtUrl).includes(`href="${eventUrl}"`), `${lang}: event and quarter link to each other`);
  verifyEventListing(lang, 'roccheChristmas', event.startDate, '#edizione-2026');
  roccheEventIds.push(event['@id']);
}
assert.equal(roccheEventIds[0], roccheEventIds[1], 'Both languages identify the same 2026 Rocche Christmas edition');
console.log('PASS: Rocche Christmas event IT/EN, date, free admission, organiser, calendar, archive and district links.');

for (const file of ['it/cosa-vedere/aron-memoria-ebraica/index.html', 'en/things-to-see/aron-jewish-heritage/index.html']) {
  const html = read(file);
  assert.ok(html.includes('data-audio-guide'));
  assert.equal((html.match(/<a\b[^>]*\sdata-audio-chapter(?:\s|>)/g) || []).length, 3);
}

for (const file of ['it/cosa-vedere/cimitero-militare-canadese/index.html', 'en/things-to-see/agira-canadian-war-cemetery/index.html']) {
  const html = read(file);
  const lang = file.startsWith('it/') ? 'it' : 'en';
  const expectedChapters = lang === 'it' ? 6 : 5;
  assert.ok(html.includes('data-audio-guide'), 'Cemetery audio is available');
  assert.equal((html.match(/<a\b[^>]*\sdata-audio-chapter(?:\s|>)/g) || []).length, expectedChapters, 'Cemetery chapter count matches the language');
  assert.equal((html.match(/<details\b[^>]*id="audioguida-transcript-/g) || []).length, expectedChapters, 'Every cemetery chapter has a transcript');
  assert.ok(html.includes(`/audio/cimitero-canadese/${lang}/`), 'Cemetery audio matches the page language');
}

for (const lang of ['it', 'en']) {
  const palaceAudio = JSON.parse(fs.readFileSync(`src/data/manmano-gussio-audio-${lang}.json`, 'utf8'));
  assert.equal(palaceAudio.language, lang);
  assert.equal(palaceAudio.chapters.length, 8, 'Palace introduction, six chapters and closing');
  const palaceDuration = Math.floor(palaceAudio.chapters.reduce((total, chapter) => total + chapter.durationSeconds, 0));
  for (const chapter of palaceAudio.chapters) {
    assert.ok(chapter.transcript.length > 0 && chapter.transcript.every(text => text.trim()), 'Palace transcript paragraphs are present');
    assert.ok(!/\[(?:warmly|thoughtfully)\]/.test(chapter.transcript.join(' ')), 'Voice directions are not part of the transcript');
    assert.ok(chapter.durationSeconds > 0, 'Measured palace track duration');
    assert.ok(chapter.src.startsWith(`/audio/manmano-gussio/${lang}/`));
    assert.ok(fs.statSync(path.join(directory, chapter.src)).size > 0, `Palace audio exists: ${chapter.src}`);
  }
  const folder = lang === 'it' ? 'cosa-vedere' : 'things-to-see';
  const html = read(`${lang}/${folder}/palazzo-baronale-manmano-gussio/index.html`);
  assert.ok(html.includes('data-audio-guide'), 'Palace audio is available in the page language');
  assert.equal((html.match(/<a\b[^>]*\sdata-audio-chapter(?:\s|>)/g) || []).length, 8, 'Eight palace audio tracks');
  assert.equal((html.match(new RegExp(`<details\\b[^>]*lang="${lang}"[^>]*id="audioguida-transcript-`, 'g')) || []).length, 8, 'Palace transcripts match the page language');
  assert.ok(html.includes(lang === 'it' ? 'Audio in italiano' : 'Audio in English'), 'Visible palace audio language');
  assert.ok(html.includes(`${Math.floor(palaceDuration / 60)}:${String(palaceDuration % 60).padStart(2, '0')}`), 'Total palace listening duration');
  const other = lang === 'it' ? 'en' : 'it';
  assert.ok(!html.includes(`/audio/manmano-gussio/${other}/`), 'Palace does not mix audio languages');
  for (const chapter of palaceAudio.chapters) assert.ok(html.includes(`href="${chapter.src}"`), 'Palace chapter link');
}
console.log('PASS: Manmano Gussio IT/EN audio, eight tracks per language, transcripts and measured durations.');

// The Saint Philip map must work as a stop directory before map/GPS activation.
for (const [lang, folder, slug] of [['it', 'itinerari', 'sui-passi-di-san-filippo'], ['en', 'itineraries', 'in-saint-philips-footsteps']]) {
  const html = read(`${lang}/${folder}/${slug}/index.html`);
  const mapData = JSON.parse(html.match(/<script[^>]*data-route-map-data[^>]*>([\s\S]*?)<\/script>/)?.[1] || '[]');
  assert.equal(mapData.length, 6, 'Saint Philip itinerary has six map stops');
  assert.deepEqual(mapData.map(stop => stop.mode), ['walking', 'walking', 'walking', 'walking', 'walking', 'driving'], 'Fountain is a separate driving stop');
  assert.deepEqual(mapData[5].coordinates, [14.508555, 37.6545727], 'Fountain uses the supplied pin');
  assert.deepEqual(mapData[3].coordinates, [14.530211, 37.6551686], 'Castle chapel uses the supplied pin');
  assert.deepEqual(mapData[4].coordinates, [14.518169, 37.657765], 'Piazza Europa chapel uses the supplied pin');
  assert.match(html, /data-route-map-load[^>]*hidden/, 'Map loads only after activation');
  assert.match(html, /data-route-map-locate[^>]*disabled/, 'GPS starts inactive');
  assert.equal((html.match(/travelmode=walking/g) || []).length, 5, 'Five walking directions links');
  assert.equal((html.match(/travelmode=driving/g) || []).length, 1, 'One driving directions link');
  assert.ok(!html.includes('maps.googleapis.com/maps/api/streetview'), 'No extracted Street View imagery');
}
assert.match(read('_headers'), /geolocation=\(self\)/, 'Same-origin geolocation is permitted');

// Check every localized page, including pages added outside htmlPages.
let socialPages = 0;
for (const locale of ['it', 'en']) {
  for (const relative of fs.readdirSync(path.join(directory, locale), { recursive: true })) {
    if (!relative.endsWith('.html')) continue;
    const file = path.join(locale, relative);
    const html = read(file);
    if (!html.includes('rel="canonical"')) continue;
    const meta = name => html.match(new RegExp(`<meta (?:property|name)="${name}" content="([^"]+)"`))?.[1];
    const image = meta('og:image');
    assert.ok(image, `${file}: social image`);
    const url = new URL(image);
    assert.equal(url.protocol, 'https:', `${file}: HTTPS social image`);
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
    assert.equal(url.origin, new URL(canonical).origin, `${file}: absolute image on site origin`);
    const imagePath = path.join(directory, url.pathname);
    assert.ok(fs.existsSync(imagePath) && fs.statSync(imagePath).size > 0, `${file}: social image exists`);
    assert.equal(meta('twitter:image'), image, `${file}: matching social images`);
    assert.equal(meta('twitter:card'), 'summary_large_image', `${file}: large X card`);
    assert.ok(meta('og:image:alt') && meta('twitter:image:alt'), `${file}: localized image descriptions`);
    const hero = [...html.matchAll(/<img\b[^>]*>/g)].find(match => match[0].includes('fetchpriority="high"'))?.[0];
    if (hero) {
      const heroSrc = hero.match(/src="([^"]+)"/)?.[1];
      const photoKey = src => src.replace(/-\d+\.webp$/, '');
      assert.equal(photoKey(url.pathname), photoKey(heroSrc), `${file}: social photo matches hero`);
    }
    socialPages++;
  }
}
console.log(`PASS: social metadata and hero images on ${socialPages} localized pages.`);

// Cover every rendered editorial image, including nested schema and repeated thumbnails.
const photoMetadata = JSON.parse(fs.readFileSync('src/data/photos.json', 'utf8'));
function collectImageObjects(value) {
  if (!value || typeof value !== 'object') return [];
  return [
    ...(value['@type'] === 'ImageObject' ? [value] : []),
    ...Object.values(value).flatMap(collectImageObjects),
  ];
}
const imageKeysByPath = new Map(Object.entries(photoMetadata).flatMap(([key, photo]) =>
  photo.widths.map(width => [imageFile(key, width), key])));
const coveredKeys = new Set();
let imageObjects = 0, pagesWithImageMetadata = 0;
for (const [locale, legalPath] of [['it', '/it/note-legali/#diritti-immagini'], ['en', '/en/legal-notice/#image-rights']]) {
  for (const relative of fs.readdirSync(path.join(directory, locale), { recursive: true })) {
    if (!relative.endsWith('.html')) continue;
    const file = path.join(locale, relative), html = read(file);
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
    if (!canonical) continue;
    const images = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
      .flatMap(match => collectImageObjects(JSON.parse(match[1])));
    assert.equal(new Set(images.map(image => image['@id'])).size, images.length, `${file}: no duplicate ImageObjects`);
    const visibleKeys = new Set([...html.matchAll(/<img\b[^>]*>/g)].flatMap(([tag]) => {
      if (tag.includes('data-decorative')) {
        assert.ok(tag.includes('alt=""'), `${file}: decorative images have empty alt text`);
        return [];
      }
      const src = tag.match(/\bsrc="([^"]+)"/)?.[1];
      assert.ok(src, `${file}: image has a crawlable src`);
      const key = imageKeysByPath.get(new URL(src, canonical).pathname);
      assert.ok(key, `${file}: every editorial image must use the shared catalogue (${src})`);
      return [key];
    }));
    const markedKeys = new Set(images.map(image => imageKeysByPath.get(new URL(image.contentUrl).pathname)));
    assert.deepEqual(markedKeys, visibleKeys, `${file}: schema covers exactly the images on this page`);
    const ids = new Set(images.map(image => image['@id']));
    for (const match of html.matchAll(/"@id":"([^"]*#image-[^"]+)"/g)) {
      assert.ok(ids.has(match[1]), `${file}: image reference resolves on this page`);
    }
    if (images.length) pagesWithImageMetadata++;
    for (const image of images) {
      const url = new URL(image.contentUrl);
      const key = imageKeysByPath.get(url.pathname);
      const photo = key && imageMetadata(key);
      assert.ok(photo, `${file}: image comes from the shared photo catalogue`);
      assert.equal(image.url, image.contentUrl);
      assert.equal(image['@id'], `${new URL(canonical).origin}/#image-${key}`);
      assert.equal(url.origin, new URL(canonical).origin);
      assert.ok(fs.existsSync(path.join(directory, url.pathname)), `${file}: image file exists`);
      assert.ok(photo.widths.includes(image.width) && image.height > 0, `${file}: valid image dimensions`);
      assert.equal(image.height, photo.variantHeights?.[image.width] ?? Math.round(photo.height * image.width / photo.width));
      assert.equal(url.pathname, imageFile(key, image.width), `${file}: an existing rendition of the same asset`);
      assert.equal(image.caption, photo.alt[locale], `${file}: localized description`);
      assert.equal(image.creditText, photo.credit?.[locale]?.trim() || undefined, `${file}: original credit`);
      assert.deepEqual(image.creator, photo.author?.trim()
        ? { '@type': photo.authorType ?? 'Person', name: photo.author.trim() } : undefined, `${file}: no invented creator`);
      assert.equal(image.copyrightNotice, photo.copyrightHolder?.trim()
        ? `© ${photo.copyrightHolder.trim()}` : undefined, `${file}: copyright only from an explicit holder`);
      assert.equal(image.acquireLicensePage, photo.licenseContactUrl?.trim()
        ? new URL(photo.licenseContactUrl.trim()).href : undefined, `${file}: contact only from an explicit URL`);
      assert.equal(image.license, photo.licenseUrl?.trim()
        ? new URL(photo.licenseUrl.trim()).href : new URL(legalPath, canonical).href, `${file}: specific licence or localized notice`);
      for (const href of [image.license, image.acquireLicensePage].filter(Boolean)) {
        const target = new URL(href);
        assert.ok(['http:', 'https:'].includes(target.protocol) && !target.username && !target.password, `${file}: absolute public-page URL`);
        if (target.origin === new URL(canonical).origin) {
          const targetFile = target.pathname.endsWith('/') ? `${target.pathname}index.html` : target.pathname;
          assert.ok(fs.existsSync(path.join(directory, targetFile)), `${file}: rights page exists`);
          if (target.hash) assert.ok(read(targetFile).includes(`id="${target.hash.slice(1)}"`), `${file}: rights section exists`);
        }
      }
      coveredKeys.add(key);
      imageObjects++;
    }
  }
}
assert.ok(imageObjects > 0, 'Image metadata was emitted');
console.log(`PASS: ${imageObjects} ImageObjects on ${pagesWithImageMetadata} pages, ${coveredKeys.size} unique images, full per-page coverage and explicit rights/contact data.`);

// One confirmed festival edition, described consistently in both languages.
const cassatellaEventIds = [];
for (const file of ['it/sagra-cassatella/index.html', 'en/cassatella-festival/index.html']) {
  const html = read(file);
  const nodes = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap(match => { const data = JSON.parse(match[1]); return data['@graph'] || [data]; });
  const events = nodes.filter(node => node['@type'] === 'FoodEvent');
  assert.equal(events.length, 1, `${file}: one festival event`);
  const event = events[0];
  cassatellaEventIds.push(event['@id']);
  assert.equal(event.startDate, '2026-11-13T19:00:00+01:00', 'Confirmed opening in Italian standard time');
  assert.equal(event.endDate, '2026-11-15', 'End date without an invented closing time');
  assert.equal(event.isAccessibleForFree, true, 'Free festival admission');
  assert.ok(!event.offers, 'No fictitious ticket offer');
  const organizer = nodes.find(node => node['@id'] === event.organizer['@id']);
  assert.equal(organizer?.name, 'Etna Eventi Management', 'Actual organizer');
  assert.equal(organizer?.url, 'https://etnaeventimanagement.it/');
  const venue = nodes.find(node => node['@id'] === event.location['@id']);
  assert.equal(venue?.name, 'Piazza Europa');
  assert.deepEqual([venue?.geo.latitude, venue?.geo.longitude], [37.658005, 14.518352], 'Supplied venue pin');
  assert.equal(venue?.address.addressLocality, 'Agira');
  assert.ok(html.includes(venue.hasMap) && html.includes(organizer.url), 'Venue and organizer links are visible');
  const page = nodes.find(node => node['@type'] === 'WebPage' && node.mainEntity);
  assert.equal(page?.mainEntity['@id'], event['@id'], 'The festival is the page’s main entity');
  const breadcrumb = nodes.find(node => node['@type'] === 'BreadcrumbList');
  assert.equal(breadcrumb?.itemListElement.length, 3, 'Home, events and festival breadcrumb');
  const image = nodes.find(node => node['@id'] === event.image['@id']);
  assert.equal(image?.['@type'], 'ImageObject');
  assert.ok(image.creator.name && image.creditText, 'Event photograph has author and credit');
  assert.ok(fs.existsSync(path.join(directory, new URL(image.contentUrl).pathname)), 'Event photo exists');
}
assert.equal(cassatellaEventIds[0], cassatellaEventIds[1], 'Translations identify the same festival edition');
console.log('PASS: Cassatella FoodEvent, confirmed dates, venue, organizer, free admission, photograph and breadcrumbs in IT/EN.');

// Event editions must describe the same real-world occurrence in both languages.
for (const edition of [
  { paths: ['it/festa-san-filippo/index.html', 'en/saint-philip-festival/index.html'], type: 'Festival', date: '2027-05-12', suffix: '#edizione-2027', image: 'abbeyFestivalAnello', author: 'Filippo Anello', organizer: undefined },
  { paths: ['it/presepe-vivente/index.html', 'en/living-nativity/index.html'], type: 'Event', date: '2026-12-24T20:00:00+01:00', suffix: '#edizione-2026', image: 'nativitySanfilippo7586', author: 'Filippo Sanfilippo', organizer: 'Associazione Amici del Presepe' },
]) {
  const ids = [];
  for (const file of edition.paths) {
    const html = read(file);
    const nodes = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
      .flatMap(match => { const value = JSON.parse(match[1]); return value['@graph'] ?? [value]; });
    const events = nodes.filter(node => ['Event', 'Festival'].includes(node['@type']));
    assert.equal(events.length, 1, `${file}: one event edition`);
    const event = events[0];
    assert.equal(event['@type'], edition.type);
    assert.equal(event.startDate, edition.date, 'Only the confirmed date, without invented times');
    assert.ok(event['@id'].endsWith(edition.suffix));
    assert.ok(!event.endDate && !event.offers && !Object.hasOwn(event, 'isAccessibleForFree'), 'Unconfirmed finish and admission omitted');
    assert.equal(event.eventStatus, 'https://schema.org/EventScheduled');
    assert.equal(event.eventAttendanceMode, 'https://schema.org/OfflineEventAttendanceMode');
    const resolve = ref => {
      const matches = nodes.filter(node => ref?.['@id'] && node['@id'] === ref['@id']);
      return matches.length ? Object.assign({}, ...matches) : undefined;
    };
    const venue = resolve(event.location);
    assert.equal(venue?.address.addressLocality, 'Agira');
    assert.equal(venue?.address.postalCode, '94011');
    const image = resolve(event.image);
    assert.equal(image?.creator.name, edition.author);
    assert.ok(image?.creditText && image.contentUrl.includes(`/images/${edition.image}-`));
    assert.ok(fs.existsSync(path.join(directory, new URL(image.contentUrl).pathname)));
    const page = resolve(event.mainEntityOfPage);
    assert.equal(page?.mainEntity?.['@id'], event['@id']);
    const breadcrumbs = nodes.filter(node => node['@type'] === 'BreadcrumbList');
    assert.equal(breadcrumbs.length, 1, 'No duplicate breadcrumbs');
    assert.equal(resolve(page.breadcrumb)?.itemListElement.length, 3);
    if (edition.organizer) assert.equal(resolve(event.organizer)?.name, edition.organizer);
    else assert.ok(!event.organizer, 'Do not infer the May festival organizer');
    assert.ok(html.includes(`datetime="${edition.date}"`) || html.includes(edition.date.slice(0, 4)), 'Edition is also visible on the page');
    ids.push(event['@id']);
  }
  assert.equal(ids[0], ids[1], 'IT and EN share one event identity');
}
console.log('PASS: Saint Philip May 2027 and Living Nativity 2026 editions, photographs, venue, linked pages and breadcrumbs in IT/EN.');

for (const [lang, listing] of [['it', 'eventi'], ['en', 'events']]) {
  const html = read(`${lang}/motor-expo-agira/index.html`);
  assert.equal((html.match(/data-gallery-slide=/g) || []).length, 7, 'Motor Expo has seven gallery photographs');
  assert.ok(html.includes('https://www.facebook.com/agiraclub'), 'Photo source and organiser are linked');
  assert.ok(html.includes('motorExpoHall-1200.webp'), 'Motor Expo uses the supplied hall photograph');
  const structured = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap(match => { const value = JSON.parse(match[1]); return value['@graph'] ?? [value]; });
  assert.ok(!structured.some(node => ['Event', 'Festival', 'ExhibitionEvent'].includes(node['@type'])), 'No Event until an exact date is confirmed');
  assert.equal(structured.filter(node => node['@type'] === 'BreadcrumbList').length, 1);
  assert.ok(read(`${lang}/${listing}/index.html`).includes(`href="/${lang}/motor-expo-agira/"`), 'Calendar links to the Motor Expo page');
}
console.log('PASS: Motor Expo IT/EN pages, seven gallery photos, source attribution, calendar links and no invented event date.');

const christmasEventIds = [];
for (const [lang, slug, nativity] of [
  ['it', 'natale-nessun-dorma', 'presepe-vivente'],
  ['en', 'christmas-at-nessun-dorma', 'living-nativity'],
]) {
  const html = read(`${lang}/${slug}/index.html`);
  const nodes = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap(match => { const value = JSON.parse(match[1]); return value['@graph'] ?? [value]; });
  const events = nodes.filter(node => node['@type'] === 'Event');
  assert.equal(events.length, 1, 'One Christmas event');
  const event = events[0];
  assert.equal(event.startDate, '2026-12-25T00:01:00+01:00');
  assert.equal(event.endDate, '2026-12-25T05:00:00+01:00');
  assert.equal(event.isAccessibleForFree, true);
  assert.ok(!event.performer && !event.offers && !event.superEvent, 'Do not invent performers, tickets or a formal link with the Nativity');
  const resolve = ref => Object.assign({}, ...nodes.filter(node => node['@id'] === ref?.['@id']));
  assert.equal(resolve(event.organizer).url, 'https://nessundormapub.it/');
  assert.equal(resolve(event.location).address.streetAddress, 'Via Cairoli 21');
  assert.equal(resolve(event.mainEntityOfPage).mainEntity['@id'], event['@id']);
  assert.match(html, /datetime="2026-12-25T00:01:00\+01:00"/);
  assert.match(html, /datetime="2026-12-25T05:00:00\+01:00"/);
  verifyEventListing(lang, 'nessunDormaChristmas', event.endDate, '#edizione-2026');
  assert.ok(read(`${lang}/${nativity}/index.html`).includes(`href="/${lang}/${slug}/"`));
  christmasEventIds.push(event['@id']);
}
assert.equal(christmasEventIds[0], christmasEventIds[1], 'Christmas event identity shared across IT/EN');
console.log('PASS: Nessun Dorma Christmas event IT/EN, confirmed CET times, free admission, venue, organiser and contextual links.');

const villagePages = ['it/agira-borghi-piu-belli-italia/index.html', 'en/agira-most-beautiful-villages-italy/index.html'];
for (const file of villagePages) {
  const html = read(file);
  assert.equal((html.match(/class="borghi-milestone(?:\s|\")/g) || []).length, 3, 'Three historical milestones');
  for (const date of ['2023-11-09', '2023-12-30']) assert.ok(html.includes(`datetime="${date}"`));
  for (const section of ['riconoscimento', 'associazione', 'festa-della-bandiera', 'centro-storico', 'chiese-arte-memorie', 'castello-paesaggio', 'cassatella-sapori', 'organizza-la-visita']) assert.ok(html.includes(`id="${section}"`), 'All eight chapters are present');
  const nodes = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap(match => { const value = JSON.parse(match[1]); return value['@graph'] ?? [value]; });
  assert.ok(!nodes.some(node => ['Event', 'Festival', 'FoodEvent'].includes(node['@type'])), 'Historical recognition is not an upcoming event');
}
for (const [lang, slug] of [['it', 'agira-borghi-piu-belli-italia'], ['en', 'agira-most-beautiful-villages-italy']]) {
  const target = `/${lang}/${slug}/`;
  assert.ok(read(`${lang}/index.html`).includes(`href="${target}"`), 'Home links to the Borghi page');
  const html = read(`${lang}/${slug}/index.html`);
  assert.equal((html.match(/data-gallery-slide=/g) || []).length, 4, 'Four flag celebration photographs');
  assert.ok(html.includes('borghiAnello33-1200.webp'), 'Hero uses the new portrait photograph');
  assert.ok(html.includes('Filippo Anello'));
}
console.log('PASS: Borghi IT/EN pages, timeline, four Anello photographs and links from home, sights and sitemap.');

for (const [lang, sights, palaces, first, villages] of [
  ['it', 'cosa-vedere', 'itinerari/i-palazzi-baronali', 'itinerari/un-primo-incontro', 'agira-borghi-piu-belli-italia'],
  ['en', 'things-to-see', 'itineraries/baronial-palaces', 'itineraries/a-first-encounter', 'agira-most-beautiful-villages-italy'],
]) {
  const target = `/${lang}/${sights}/palazzo-baronale-zuccaro/`;
  const html = read(`${lang}/${sights}/palazzo-baronale-zuccaro/index.html`);
  assert.equal((html.match(/data-gallery-slide=/g) || []).length, 8, 'Eight Zuccaro exhibition photographs');
  assert.ok(html.includes('Filippo Anello') && html.includes('2024'), 'Zuccaro photo credit and exhibition year');
  for (const date of ['1677', '1714', '1862', '2001', '2003']) assert.ok(html.includes(date), `Zuccaro historical date: ${date}`);
  for (const source of [sights, palaces, first, villages]) assert.ok(read(`${lang}/${source}/index.html`).includes(`href="${target}"`), `Zuccaro link from ${source}`);
}
console.log('PASS: Palazzo Zuccaro IT/EN, eight Anello exhibition photographs and contextual links.');

const quizHtml = read('it/quiz/index.html');
const quizPayload = quizHtml.match(/<script[^>]*data-quiz-data[^>]*>([\s\S]*?)<\/script>/)?.[1];
assert.ok(quizPayload, 'Italian quiz question payload');
const quizBank = JSON.parse(quizPayload);
assert.ok(quizBank.length >= 10, 'Quiz has at least ten eligible questions');
assert.equal(new Set(quizBank.map(question => question.id)).size, quizBank.length, 'Unique quiz question IDs');
for (const key of ['data-quiz-start', 'data-quiz-next', 'data-quiz-restart', 'data-quiz-result']) assert.ok(quizHtml.includes(key), `Quiz control: ${key}`);
assert.ok(quizHtml.includes('<noscript>'), 'Quiz has a no-JavaScript explanation');
assert.ok(read('en/quiz/index.html').includes('currently available in Italian'), 'English page explains quiz language');
for (const lang of ['it', 'en']) assert.ok(read(`${lang}/index.html`).includes(`href="/${lang}/quiz/"`), 'Footer links to quiz');
console.log(`PASS: quiz IT/EN pages, ${quizBank.length} eligible questions, game controls and footer links.`);

for (const [lang, folder] of [['it', 'cosa-vedere'], ['en', 'things-to-see']]) {
  const zuccaroAudio = JSON.parse(fs.readFileSync(`src/data/zuccaro-audio-${lang}.json`, 'utf8'));
  assert.equal(zuccaroAudio.language, lang);
  assert.equal(zuccaroAudio.chapters.length, 8, 'Zuccaro introduction, six chapters and closing');
  const zuccaroDuration = Math.floor(zuccaroAudio.chapters.reduce((total, chapter) => total + chapter.durationSeconds, 0));
  for (const chapter of zuccaroAudio.chapters) {
    assert.ok(chapter.transcript.length > 0 && chapter.transcript.every(text => text.trim()), 'Zuccaro transcript paragraphs');
    assert.ok(chapter.durationSeconds > 0, 'Measured Zuccaro track duration');
    assert.ok(chapter.src.startsWith(`/audio/zuccaro/${lang}/`));
    assert.ok(fs.statSync(path.join(directory, chapter.src)).size > 0, `Zuccaro audio exists: ${chapter.src}`);
  }
  const html = read(`${lang}/${folder}/palazzo-baronale-zuccaro/index.html`);
  assert.ok(html.includes('data-audio-guide'), 'Zuccaro audio guide in the page language');
  assert.equal((html.match(/<a\b[^>]*\sdata-audio-chapter(?:\s|>)/g) || []).length, 8, 'Eight Zuccaro audio tracks');
  assert.equal((html.match(new RegExp(`<details\\b[^>]*lang="${lang}"[^>]*id="audioguida-transcript-`, 'g')) || []).length, 8, 'Zuccaro transcripts match the page language');
  assert.ok(html.includes(lang === 'it' ? 'Audio in italiano' : 'Audio in English'), 'Visible Zuccaro audio language');
  assert.ok(html.includes(`${Math.floor(zuccaroDuration / 60)}:${String(zuccaroDuration % 60).padStart(2, '0')}`), 'Zuccaro total listening duration');
  const other = lang === 'it' ? 'en' : 'it';
  assert.ok(!html.includes(`/audio/zuccaro/${other}/`), 'Zuccaro does not mix audio languages');
  for (const chapter of zuccaroAudio.chapters) assert.ok(html.includes(`href="${chapter.src}"`), 'Zuccaro track link');
}
console.log('PASS: Zuccaro IT/EN audio, eight tracks per language, transcripts and measured durations.');

for (const [lang, folder, slug] of [['it', 'cosa-vedere', 'collegiata-ss-salvatore'], ['en', 'things-to-see', 'ss-salvatore-collegiate-church']]) {
  const salvatoreAudio = JSON.parse(fs.readFileSync(`src/data/salvatore-audio-${lang}.json`, 'utf8'));
  assert.equal(salvatoreAudio.language, lang);
  assert.equal(salvatoreAudio.chapters.length, 8, 'SS. Salvatore introduction, six chapters and closing');
  const salvatoreDuration = Math.floor(salvatoreAudio.chapters.reduce((total, chapter) => total + chapter.durationSeconds, 0));
  for (const chapter of salvatoreAudio.chapters) {
    assert.ok(chapter.transcript.length > 0 && chapter.transcript.every(text => text.trim()), 'SS. Salvatore transcript paragraphs');
    assert.ok(!chapter.transcript.join(' ').includes('[short pause]'), 'Voice directions are not published');
    assert.ok(chapter.durationSeconds > 0, 'Measured SS. Salvatore track duration');
    assert.ok(chapter.src.startsWith(`/audio/ss-salvatore/${lang}/`));
    assert.ok(fs.statSync(path.join(directory, chapter.src)).size > 0, `SS. Salvatore audio exists: ${chapter.src}`);
  }
  const html = read(`${lang}/${folder}/${slug}/index.html`);
  assert.ok(html.includes('data-audio-guide'), 'SS. Salvatore audio guide in the page language');
  assert.equal((html.match(/<a\b[^>]*\sdata-audio-chapter(?:\s|>)/g) || []).length, 8, 'Eight SS. Salvatore audio tracks');
  assert.equal((html.match(new RegExp(`<details\\b[^>]*lang="${lang}"[^>]*id="audioguida-transcript-`, 'g')) || []).length, 8, 'SS. Salvatore transcripts match the page language');
  assert.ok(html.includes(lang === 'it' ? 'Audio in italiano' : 'Audio in English'), 'Visible SS. Salvatore audio language');
  assert.ok(html.includes(`${Math.floor(salvatoreDuration / 60)}:${String(salvatoreDuration % 60).padStart(2, '0')}`), 'SS. Salvatore total listening duration');
  const other = lang === 'it' ? 'en' : 'it';
  assert.ok(!html.includes(`/audio/ss-salvatore/${other}/`), 'SS. Salvatore does not mix audio languages');
  for (const chapter of salvatoreAudio.chapters) assert.ok(html.includes(`href="${chapter.src}"`), 'SS. Salvatore track link');
  const aronSlug = lang === 'it' ? 'aron-memoria-ebraica' : 'aron-jewish-heritage';
  assert.ok(html.includes(`href="/${lang}/${folder}/${aronSlug}/"`), 'Dedicated Aron guide remains linked');
}
console.log('PASS: SS. Salvatore IT/EN audio, eight tracks per language, transcripts and measured durations.');

for (const [lang, folder, slug] of [['it', 'cosa-vedere', 'chiesa-santa-margherita'], ['en', 'things-to-see', 'santa-margherita-church']]) {
  const margheritaAudio = JSON.parse(fs.readFileSync(`src/data/santa-margherita-audio-${lang}.json`, 'utf8'));
  assert.equal(margheritaAudio.language, lang);
  assert.equal(margheritaAudio.chapters.length, 8, 'Santa Margherita introduction, six chapters and closing');
  const margheritaDuration = Math.floor(margheritaAudio.chapters.reduce((total, chapter) => total + chapter.durationSeconds, 0));
  for (const chapter of margheritaAudio.chapters) {
    assert.ok(chapter.transcript.length > 0 && chapter.transcript.every(text => text.trim()), 'Santa Margherita transcript paragraphs');
    assert.ok(!/\[(?:warmly|thoughtfully)\]/.test(chapter.transcript.join(' ')), 'Voice directions are not published');
    assert.ok(chapter.durationSeconds > 0, 'Measured Santa Margherita track duration');
    assert.ok(chapter.src.startsWith(`/audio/santa-margherita/${lang}/`));
    assert.ok(fs.statSync(path.join(directory, chapter.src)).size > 0, `Santa Margherita audio exists: ${chapter.src}`);
  }
  const html = read(`${lang}/${folder}/${slug}/index.html`);
  assert.ok(html.includes('data-audio-guide'), 'Santa Margherita guide in the page language');
  assert.equal((html.match(/<a\b[^>]*\sdata-audio-chapter(?:\s|>)/g) || []).length, 8, 'Eight Santa Margherita audio tracks');
  assert.equal((html.match(new RegExp(`<details\\b[^>]*lang="${lang}"[^>]*id="audioguida-transcript-`, 'g')) || []).length, 8, 'Santa Margherita transcripts match the page language');
  assert.ok(html.includes(lang === 'it' ? 'Audio in italiano' : 'Audio in English'), 'Visible Santa Margherita audio language');
  assert.ok(html.includes(`${Math.floor(margheritaDuration / 60)}:${String(margheritaDuration % 60).padStart(2, '0')}`), 'Santa Margherita total listening duration');
  const other = lang === 'it' ? 'en' : 'it';
  assert.ok(!html.includes(`/audio/santa-margherita/${other}/`), 'Santa Margherita does not mix audio languages');
  for (const chapter of margheritaAudio.chapters) assert.ok(html.includes(`href="${chapter.src}"`), 'Santa Margherita track link');
}
console.log('PASS: Santa Margherita IT/EN audio, eight tracks per language, transcripts and measured durations.');

for (const file of ['it/sagra-cassatella/index.html', 'en/cassatella-festival/index.html']) {
  const html = read(file);
  assert.ok(html.includes('id="visite-e-navetta"'), 'Festival visitor information anchor');
  for (const phone of ['+393381302639', '+393287797235', '+393801881164', '+393701205284', '+393888037673']) assert.ok(html.includes(`href="tel:${phone}"`), `Official festival contact: ${phone}`);
  for (const label of ['CassatellArt', 'Ecomuseo di Cultura Materiale', 'Piazza Emanuele Basile', 'I Castelli di Enna']) assert.ok(html.includes(label), `Official festival visitor detail: ${label}`);
  assert.ok(html.includes(file.startsWith('it/') ? '/it/cosa-vedere/aron-memoria-ebraica/' : '/en/things-to-see/aron-jewish-heritage/'), 'Festival Aron detail link');
  assert.ok(html.includes(file.startsWith('it/') ? '/it/cosa-vedere/palazzo-baronale-manmano-gussio/' : '/en/things-to-see/palazzo-baronale-manmano-gussio/'), 'Festival palace detail link');
}
console.log('PASS: Cassatella official visitor contacts, exhibition, shuttle departure and localized detail links.');

for (const file of ['it/sagra-cassatella/index.html', 'en/cassatella-festival/index.html']) {
  const html = read(file);
  const menus = html.match(/<section\b[^>]*id="menu-della-sagra"[\s\S]*?<\/section>/)?.[0];
  assert.ok(menus, `${file}: festival menus section`);
  assert.equal((menus.match(/<article\b/g) || []).length, 11, `${file}: eleven venue cards with their own menus`);
  assert.ok(menus.includes('Sale &amp; Pepe'), `${file}: Sale & Pepe venue`);
  assert.ok(menus.includes('Agorà') && menus.includes('Crystal Pub'), `${file}: Agora and Crystal Pub venues`);
  assert.ok(menus.includes('Malucchiffari RistoPub e Jolly Bar'), `${file}: joint Malucchiffari and Jolly card`);
  assert.ok(menus.includes(file.startsWith('it/') ? '15 novembre 2026 · solo domenica' : '15 November 2026 · Sunday only'), `${file}: joint menu is Sunday only`);
  assert.equal((menus.match(/datetime="2026-11-15"/g) || []).length, 2, `${file}: Sunday-only validity on the joint menu and Nessun Dorma`);
  const dormaCard = (menus.match(/<article\b[\s\S]*?<\/article>/g) || []).find(card => card.includes('menu-nessun-dorma'));
  assert.ok(dormaCard?.includes('datetime="2026-11-15"') && dormaCard.includes('Via Cairoli 21, Agira') && dormaCard.includes(file.startsWith('it/') ? 'solo domenica a pranzo' : 'Sunday lunch only'), `${file}: Nessun Dorma address and Sunday lunch only`);
  const bunCard = (menus.match(/<article\b[\s\S]*?<\/article>/g) || []).find(card => card.includes('The Bun Stop'));
  assert.ok(bunCard?.includes('datetime="2026-11-13"') && bunCard.includes(file.startsWith('it/') ? '13, 14 e 15 novembre 2026' : '13–15 November 2026'), `${file}: The Bun Stop offers cover all three days`);
  const gaetanoCard = (menus.match(/<article\b[\s\S]*?<\/article>/g) || []).find(card => card.includes('Da Gaetano'));
  assert.ok(gaetanoCard?.includes('datetime="2026-11-13"') && gaetanoCard.includes(file.startsWith('it/') ? '13, 14 e 15 novembre 2026' : '13–15 November 2026'), `${file}: Da Gaetano offers cover all three days`);
  assert.ok(menus.includes('Ètoile'), `${file}: Etoile menu`);
  assert.equal((menus.match(/datetime="2026-11-14"/g) || []).length, 7, `${file}: offer dates on every venue`);
  assert.equal((menus.match(new RegExp(`<time[^>]*>${file.startsWith('it/') ? '14 e 15 novembre 2026' : '14–15 November 2026'}</time>`, 'g')) || []).length, 7, `${file}: localized offer dates on every venue`);
  assert.ok(menus.includes('Number One') && menus.includes('25'), `${file}: Number One festival menu`);
  assert.ok(menus.includes('N’do Sicilianu') && menus.includes('2026-11-14'), `${file}: venue and offer dates`);
  for (const key of ['sagra2026NdoRosticceria', 'sagra2026NdoCucina', 'sagra2026NumberOne', 'sagra2026Etoile', 'sagra2026SalePepeRosticceria', 'sagra2026SalePepeCucina', 'sagra2026AgoraCompleto', 'sagra2026AgoraAsporto', 'sagra2026CrystalPub', 'sagra2026MalucchiffariJolly', 'sagra2026TheBunStop', 'sagra2026DaGaetano', 'sagra2026BarEuropa', 'sagra2026NessunDorma']) {
    assert.ok(menus.includes(`/images/${key}-1122.webp`), `${file}: full-size menu link`);
    assert.ok(menus.includes(`/images/${key}-480.webp`), `${file}: responsive menu image`);
  }
  assert.ok(html.includes('href="#menu-della-sagra"'), `${file}: menu jump link`);
}
console.log('PASS: Cassatella menus IT/EN, eleven venue cards with fourteen responsive menus, offer dates on every venue and full-size links.');

for (const [lang, slug, venue, admission] of [
  ['it', 'convegno-diodoro-siculo', '/it/cosa-vedere/collegiata-ss-salvatore/', 'Ingresso gratuito, senza prenotazione.'],
  ['en', 'diodorus-siculus-conference', '/en/things-to-see/ss-salvatore-collegiate-church/', 'Free admission. No booking required.'],
]) {
  const file = `${lang}/${slug}/index.html`;
  const html = read(file);
  verifyEventListing(lang, 'diodorusConference', '2026-11-21');
  assert.equal(html.includes(lang === 'it' ? 'Evento concluso' : 'Past event'), eventHasEnded('2026-11-21'), `${file}: visible past event label`);
  assert.ok(html.includes(`href="${venue}"`) && html.includes(admission), `${file}: localized venue and admission`);
  for (const time of ['16:00', '18:00', '19:30']) assert.ok(html.includes(`datetime="${time}"`), `${file}: programme ${time}`);
  assert.ok(html.includes('/images/diodorusConferenceHelloAgira-1080.webp'), `${file}: full-size poster`);
  const events = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap(([, json]) => JSON.parse(json)['@graph'] ?? []).filter(item => item['@type'] === 'Event');
  assert.equal(events.length, 1, `${file}: one conference event`);
  assert.equal(events[0].startDate, '2026-11-21T16:00:00+01:00');
  assert.equal(events[0].isAccessibleForFree, true);
  assert.equal(events[0].organizer.name, 'Fondazione Franzone');
}
console.log('PASS: Diodorus conference IT/EN, calendar cards, venue, admission, programme, poster and Event markup.');

for (const lang of ['it', 'en']) {
  const html = htmlAt(sightUrl('materialCultureMuseum', lang));
  assert.ok(html.includes('data-audio-guide'), lang + ': museum audio guide');
  assert.equal((html.match(/<a\b[^>]*\sdata-audio-chapter(?:\s|>)/g) || []).length, 8, lang + ': museum chapters');
  assert.equal((html.match(/<details\b[^>]*id="audioguida-transcript-/g) || []).length, 8, lang + ': museum transcripts');
  for (let i = 0; i < 8; i++) {
    const src = '/audio/museo-cultura-materiale/' + lang + '/0' + i + '.mp3';
    assert.ok(html.includes('href="' + src + '"') && fs.statSync(path.join(directory, src)).size > 0, src);
  }
}
console.log('PASS: Museum IT/EN, 16 audio tracks and transcripts.');

for (const lang of ['it', 'en']) {
  const html = htmlAt(sightUrl('workersClub', lang));
  assert.ok(html.includes('data-audio-guide'), lang + ': workers club audio guide');
  assert.equal((html.match(/<a\b[^>]*\sdata-audio-chapter(?:\s|>)/g) || []).length, 6, lang + ': workers club chapters');
  assert.equal((html.match(/<details\b[^>]*id="audioguida-transcript-/g) || []).length, 6, lang + ': workers club transcripts');
  for (let i = 0; i < 6; i++) {
    const src = '/audio/circolo-degli-operai/' + lang + '/0' + i + '.mp3';
    assert.ok(html.includes('href="' + src + '"') && fs.statSync(path.join(directory, src)).size > 0, src);
  }
  for (const name of ['Enzo Torcetta', 'Rino Granata', 'Bartolo Timpanaro']) assert.ok(html.includes(name), lang + ': ' + name);
  const valleyUrl = sightUrl('vallone', lang);
  const valley = htmlAt(valleyUrl);
  assert.ok(htmlAt(pageUrl('sights', lang)).includes('href="' + valleyUrl + '"'));
  assert.ok(valley.includes('id="atlante"') && valley.includes('data-audio-guide'));
  assert.equal((valley.match(/id="audioguida-transcript-/g) || []).length, 7);
  for (let i = 0; i < 7; i++) {
    const src = '/audio/vallone-di-piano-della-corte/' + lang + '/0' + i + '.mp3';
    assert.ok(valley.includes('href="' + src + '"') && fs.statSync(path.join(directory, src)).size > 0, src);
  }
  const catalogue = htmlAt(pageUrl('audio', lang));
  assert.ok(catalogue.includes('data-group="nature"'));
  const links = [...catalogue.matchAll(/<template [^>]*data-guide [^>]*data-url="([^"]+)"/g)].map(m => m[1]);
  assert.ok(links.length >= 15 && new Set(links).size === links.length, lang + ': unique audio guides');
  assert.equal((catalogue.match(/<article data-group=/g) || []).length, links.length);
  assert.ok(links.includes(valleyUrl + '#audioguida'));
  assert.ok(links.includes(sightUrl('workersClub', lang) + '#audioguida'), lang + ': workers club in catalogue');
  for (const link of links) {
    const [url, id] = link.split('#');
    assert.ok(htmlAt(url).includes('id="' + id + '"'), link);
  }
}
console.log('PASS: IT/EN audio guide collections and player links.');
