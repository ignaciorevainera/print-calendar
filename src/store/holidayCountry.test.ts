import { describe, expect, it } from 'vitest';
import { useCalendarStore } from './useCalendarStore';

describe('país de festivos', () => {
  it('usa Argentina como valor inicial', () => {
    expect(useCalendarStore.getState().holidayCountry).toBe('AR');
  });

  it('actualiza el país elegido', () => {
    useCalendarStore.getState().setHolidayCountry('UY');
    expect(useCalendarStore.getState().holidayCountry).toBe('UY');
    useCalendarStore.getState().setHolidayCountry('AR');
  });
});
