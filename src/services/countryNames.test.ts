import { describe, expect, it } from 'vitest';
import { COUNTRY_SPANISH_NAMES, resolveCountrySpanishName } from './holidayApi';

describe('nombres de países en español', () => {
  it('traduce los países que antes quedaban en inglés', () => {
    expect(COUNTRY_SPANISH_NAMES.DZ).toBe('Argelia');
    expect(COUNTRY_SPANISH_NAMES.BH).toBe('Baréin');
    expect(COUNTRY_SPANISH_NAMES.CZ).toBe('Chequia');
    expect(COUNTRY_SPANISH_NAMES.BA).toBe('Bosnia y Herzegovina');
    expect(resolveCountrySpanishName('DZ', 'Algeria')).toBe('Argelia');
  });

  it('cubre todos los códigos habituales de Nager.Date', () => {
    expect(Object.keys(COUNTRY_SPANISH_NAMES).length).toBeGreaterThan(190);
    expect(COUNTRY_SPANISH_NAMES.AR).toBe('Argentina');
  });
});
