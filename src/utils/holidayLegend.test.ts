import { describe, expect, it } from 'vitest';
import { collectHolidayLegend } from './holidayLegend';
import { generateYearData } from './calendarHelper';

describe('collectHolidayLegend', () => {
  it('ordena festivos y etiquetas por fecha y omite marcas sin nombre', () => {
    const months = generateYearData(2027, 'monday', 'es');
    const items = collectHolidayLegend(
      months,
      {
        '5-1': { color: '#dc2626', label: 'Día del Trabajador', isHoliday: true },
        '1-1': { color: '#dc2626', label: 'Año Nuevo', isHoliday: true },
        '3-24': { color: '#2563eb' },
        '7-9': { color: '#059669', label: '  Independencia  ' },
      },
      2027,
      'es',
    );

    expect(items.map((item) => item.dayKey)).toEqual(['1-1', '5-1', '7-9']);
    expect(items[0].name).toBe('Año Nuevo');
    expect(items[2].name).toBe('Independencia');
    expect(items[0].dateLabel.length).toBeGreaterThan(0);
  });
});
