import test from 'node:test';
import assert from 'node:assert/strict';

const WEEKDAY_MAP = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
const TALLINN_FMT = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Tallinn',
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

function getWorkshopStatus(now) {
  const parts = TALLINN_FMT.formatToParts(now);
  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourRaw = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const hour = hourRaw === 24 ? 0 : hourRaw;
  const day = WEEKDAY_MAP[weekdayStr] ?? 1;
  const mins = hour * 60 + minute;
  const isWeekday = day >= 1 && day <= 5;
  if (isWeekday && mins >= 540 && mins < 1080) return { isOpen: true, state: 'open_today' };
  if (isWeekday && mins < 540) return { isOpen: false, state: 'closed_opens_today' };
  if (day >= 1 && day <= 4 && mins >= 1080) return { isOpen: false, state: 'closed_opens_tomorrow' };
  return { isOpen: false, state: 'closed_opens_monday' };
}

test('Weekday open during winter time (EET, UTC+2)', () => {
  // Tuesday 2026-12-29 10:30 Tallinn = 08:30Z
  const res = getWorkshopStatus(new Date('2026-12-29T08:30:00Z'));
  assert.deepEqual(res, { isOpen: true, state: 'open_today' });
});

test('Weekday open during summer time (EEST, UTC+3)', () => {
  // Wednesday 2026-07-15 09:00 Tallinn = 06:00Z
  const res = getWorkshopStatus(new Date('2026-07-15T06:00:00Z'));
  assert.deepEqual(res, { isOpen: true, state: 'open_today' });
});

test('Weekday closed before 09:00 Tallinn', () => {
  // Tuesday 2026-12-29 08:59 Tallinn = 06:59Z
  const res = getWorkshopStatus(new Date('2026-12-29T06:59:00Z'));
  assert.deepEqual(res, { isOpen: false, state: 'closed_opens_today' });
});

test('Weekday closed at 18:00 Tallinn (Mon-Thu opens tomorrow)', () => {
  // Tuesday 2026-12-29 18:00 Tallinn = 16:00Z
  const res = getWorkshopStatus(new Date('2026-12-29T16:00:00Z'));
  assert.deepEqual(res, { isOpen: false, state: 'closed_opens_tomorrow' });
});

test('Friday after 18:00 Tallinn opens Monday', () => {
  // Friday 2026-12-25 18:05 Tallinn = 16:05Z
  const res = getWorkshopStatus(new Date('2026-12-25T16:05:00Z'));
  assert.deepEqual(res, { isOpen: false, state: 'closed_opens_monday' });
});

test('Saturday and Sunday closed, opens Monday', () => {
  const sat = getWorkshopStatus(new Date('2026-12-26T10:00:00Z'));
  const sun = getWorkshopStatus(new Date('2026-12-27T10:00:00Z'));
  assert.deepEqual(sat, { isOpen: false, state: 'closed_opens_monday' });
  assert.deepEqual(sun, { isOpen: false, state: 'closed_opens_monday' });
});
