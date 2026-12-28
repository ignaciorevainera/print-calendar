import { CalendarLocale, MarkedDaysMap, MonthInfo } from '../types';

export interface HolidayLegendItem {
  dayKey: string;
  monthIndex: number;
  day: number;
  dateLabel: string;
  name: string;
  color: string;
}

const LOCALE_TAG: Record<CalendarLocale, string> = {
  es: 'es-ES',
  en: 'en-US',
  pt: 'pt-BR',
  fr: 'fr-FR',
};

export function formatLegendDate(
  year: number,
  monthIndex: number,
  day: number,
  locale: CalendarLocale,
): string {
  const formatter = new Intl.DateTimeFormat(LOCALE_TAG[locale], {
    day: 'numeric',
    month: 'short',
  });
  return formatter.format(new Date(year, monthIndex, day, 12, 0, 0));
}

export function collectHolidayLegend(
  months: MonthInfo[],
  markedDays: MarkedDaysMap,
  year: number,
  locale: CalendarLocale,
): HolidayLegendItem[] {
  const items: HolidayLegendItem[] = [];

  for (const month of months) {
    for (let day = 1; day <= month.daysInMonth; day += 1) {
      const dayKey = `${month.monthIndex + 1}-${day}`;
      const mark = markedDays[dayKey];
      const name = mark?.label?.trim();
      if (!mark || !name) continue;

      items.push({
        dayKey,
        monthIndex: month.monthIndex,
        day,
        dateLabel: formatLegendDate(year, month.monthIndex, day, locale),
        name,
        color: mark.color,
      });
    }
  }

  return items.sort((a, b) => a.monthIndex - b.monthIndex || a.day - b.day);
}
