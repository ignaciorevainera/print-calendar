import React from 'react';
import { HolidayLegendItem } from '../utils/holidayLegend';

interface HolidayLegendProps {
  items: HolidayLegendItem[];
}

export const HolidayLegend: React.FC<HolidayLegendProps> = ({ items }) => {
  if (items.length === 0) return null;

  return (
    <div
      className="holiday-legend mt-1.5 pt-1 border-t border-[var(--cal-border)] shrink-0 px-1"
      data-testid="holiday-legend"
    >
      <p className="text-[8px] font-bold uppercase tracking-wider text-[var(--cal-muted)] mb-0.5 leading-none">
        Festivos y etiquetas
      </p>
      <ul className="holiday-legend-list grid grid-cols-4 gap-x-2 gap-y-0.5 list-none m-0 p-0">
        {items.map((item) => (
          <li
            key={item.dayKey}
            className="flex items-start gap-1 min-w-0 text-[8px] leading-tight text-[var(--cal-text)]"
          >
            <span
              className="mt-0.5 size-1.5 rounded-full shrink-0 print:border print:border-black/20"
              style={{ backgroundColor: item.color }}
              aria-hidden="true"
            />
            <span className="min-w-0">
              <span className="font-semibold whitespace-nowrap">{item.dateLabel}</span>
              {' '}
              <span className="break-words">{item.name}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
