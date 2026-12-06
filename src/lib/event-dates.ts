const romeDate = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit',
});
const buildTime = new Date();

export function eventHasEnded(lastDate: string, now = buildTime): boolean {
  // Keep the entire local day when the end time is not known.
  if (lastDate.includes('T')) return now.getTime() >= Date.parse(lastDate);
  const parts = romeDate.formatToParts(now);
  const today = ['year', 'month', 'day'].map(type => parts.find(part => part.type === type)?.value).join('-');
  return lastDate < today;
}

interface CalendarDates {
  date: string;
  through?: string;
  tentative?: boolean;
}

export function splitCalendar<T extends CalendarDates>(events: readonly T[], now = buildTime) {
  const upcoming: T[] = [];
  const tentative: T[] = [];
  const past: T[] = [];
  for (const event of [...events].sort((a, b) => a.date.localeCompare(b.date))) {
    if (event.tentative) tentative.push(event);
    else if (eventHasEnded(event.through ?? event.date, now)) past.push(event);
    else upcoming.push(event);
  }
  return { upcoming, tentative, past: past.reverse() };
}
