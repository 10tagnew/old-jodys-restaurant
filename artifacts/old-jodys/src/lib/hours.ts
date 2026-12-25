/** Posted hours: Monday to Saturday, 10 AM to 9 PM, restaurant local time. */
const OPEN = 10 * 60;
const CLOSE = 21 * 60;
/** Days when posted hours may not hold: show a call-ahead message instead. */
function isHoliday(month: string, date: number, weekday: string) {
  const fixed = ['1/1', '7/4', '12/24', '12/25', '12/31'].includes(`${month}/${date}`);
  const thanksgiving = month === '11' && weekday === 'Thu' && date >= 22 && date <= 28;
  return fixed || thanksgiving;
}
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export type HoursStatus = { day: number; open: boolean; message: string };

export function hoursStatus(now = new Date()): HoursStatus {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago',
    weekday: 'short',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const day = DAYS.indexOf(get('weekday'));
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));

  if (isHoliday(get('month'), Number(get('day')), get('weekday'))) {
    return { day, open: false, message: 'Holiday today, call for hours' };
  }
  if (day !== 0 && minutes >= OPEN && minutes < CLOSE) {
    return { day, open: true, message: 'Open now, until 9 PM' };
  }
  if (day !== 0 && minutes < OPEN) {
    return { day, open: false, message: 'Closed now, opens at 10 AM' };
  }
  const next = day === 6 || day === 0 ? 'Monday' : 'tomorrow';
  return { day, open: false, message: `Closed now, opens ${next} at 10 AM` };
}
