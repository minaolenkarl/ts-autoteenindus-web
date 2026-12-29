import type { Lang } from '../data/business';

export type WorkshopState =
  | 'open_today'
  | 'closed_opens_today'
  | 'closed_opens_tomorrow'
  | 'closed_opens_monday';

export interface WorkshopStatus {
  isOpen: boolean;
  state: WorkshopState;
  tallinnTime: string;
  weekday: string;
}

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

const TALLINN_FMT = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Tallinn',
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

export function getWorkshopStatus(now: Date = new Date()): WorkshopStatus {
  const parts = TALLINN_FMT.formatToParts(now);
  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourRaw = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const hour = hourRaw === 24 ? 0 : hourRaw;
  const day = WEEKDAY_MAP[weekdayStr] ?? 1;
  const minutesOfDay = hour * 60 + minute;

  const openMinutes = 9 * 60;
  const closeMinutes = 18 * 60;
  const isWeekday = day >= 1 && day <= 5;
  const tallinnTime = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;

  if (isWeekday && minutesOfDay >= openMinutes && minutesOfDay < closeMinutes) {
    return {
      isOpen: true,
      state: 'open_today',
      tallinnTime,
      weekday: weekdayStr,
    };
  }

  if (isWeekday && minutesOfDay < openMinutes) {
    return {
      isOpen: false,
      state: 'closed_opens_today',
      tallinnTime,
      weekday: weekdayStr,
    };
  }

  // Monday-Thursday after 18:00 opens tomorrow; Friday after 18:00, Saturday, Sunday opens Monday.
  if (day >= 1 && day <= 4 && minutesOfDay >= closeMinutes) {
    return {
      isOpen: false,
      state: 'closed_opens_tomorrow',
      tallinnTime,
      weekday: weekdayStr,
    };
  }

  return {
    isOpen: false,
    state: 'closed_opens_monday',
    tallinnTime,
    weekday: weekdayStr,
  };
}

export const STATUS_COPY: Record<
  Lang,
  {
    openBadge: string;
    closedBadge: string;
    detail: Record<WorkshopState, string>;
    tzLabel: string;
  }
> = {
  et: {
    openBadge: 'Avatud',
    closedBadge: 'Suletud',
    detail: {
      open_today: 'Avatud täna kuni 18:00',
      closed_opens_today: 'Suletud, avame täna kell 09:00',
      closed_opens_tomorrow: 'Suletud, avame homme kell 09:00',
      closed_opens_monday: 'Suletud, avame esmaspäeval kell 09:00',
    },
    tzLabel: 'Tallinna aeg',
  },
  en: {
    openBadge: 'Open',
    closedBadge: 'Closed',
    detail: {
      open_today: 'Open today until 18:00',
      closed_opens_today: 'Closed, opens today at 09:00',
      closed_opens_tomorrow: 'Closed, opens tomorrow at 09:00',
      closed_opens_monday: 'Closed, opens Monday at 09:00',
    },
    tzLabel: 'Tallinn time',
  },
  ru: {
    openBadge: 'Открыто',
    closedBadge: 'Закрыто',
    detail: {
      open_today: 'Открыто сегодня до 18:00',
      closed_opens_today: 'Закрыто, откроемся сегодня в 09:00',
      closed_opens_tomorrow: 'Закрыто, откроемся завтра в 09:00',
      closed_opens_monday: 'Закрыто, откроемся в понедельник в 09:00',
    },
    tzLabel: 'Время в Таллинне',
  },
};
