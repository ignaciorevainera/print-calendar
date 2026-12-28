import { AvailableCountry, HolidayItem } from '../types';

// Spanish translations for country display
export const COUNTRY_SPANISH_NAMES: Record<string, string> = {
  AD: 'Andorra',
  AG: 'Antigua y Barbuda',
  AI: 'Anguila',
  AL: 'Albania',
  AM: 'Armenia',
  AO: 'Angola',
  AR: 'Argentina',
  AT: 'Austria',
  AU: 'Australia',
  AW: 'Aruba',
  AX: 'Islas Åland',
  BA: 'Bosnia y Herzegovina',
  BB: 'Barbados',
  BD: 'Bangladés',
  BE: 'Bélgica',
  BF: 'Burkina Faso',
  BG: 'Bulgaria',
  BH: 'Baréin',
  BI: 'Burundi',
  BJ: 'Benín',
  BL: 'San Bartolomé',
  BM: 'Bermudas',
  BO: 'Bolivia',
  BQ: 'Caribe neerlandés',
  BR: 'Brasil',
  BS: 'Bahamas',
  BW: 'Botsuana',
  BY: 'Bielorrusia',
  BZ: 'Belice',
  CA: 'Canadá',
  CC: 'Islas Cocos',
  CD: 'República Democrática del Congo',
  CF: 'República Centroafricana',
  CG: 'Congo',
  CH: 'Suiza',
  CI: 'Costa de Marfil',
  CK: 'Islas Cook',
  CL: 'Chile',
  CM: 'Camerún',
  CN: 'China',
  CO: 'Colombia',
  CR: 'Costa Rica',
  CU: 'Cuba',
  CV: 'Cabo Verde',
  CW: 'Curazao',
  CX: 'Isla de Navidad',
  CY: 'Chipre',
  CZ: 'Chequia',
  DE: 'Alemania',
  DJ: 'Yibuti',
  DK: 'Dinamarca',
  DM: 'Dominica',
  DO: 'República Dominicana',
  DZ: 'Argelia',
  EC: 'Ecuador',
  EE: 'Estonia',
  EG: 'Egipto',
  ER: 'Eritrea',
  ES: 'España',
  ET: 'Etiopía',
  FI: 'Finlandia',
  FK: 'Islas Malvinas',
  FM: 'Micronesia',
  FO: 'Islas Feroe',
  FR: 'Francia',
  GA: 'Gabón',
  GB: 'Reino Unido',
  GD: 'Granada',
  GE: 'Georgia',
  GF: 'Guayana Francesa',
  GG: 'Guernesey',
  GH: 'Ghana',
  GI: 'Gibraltar',
  GL: 'Groenlandia',
  GM: 'Gambia',
  GN: 'Guinea',
  GP: 'Guadalupe',
  GQ: 'Guinea Ecuatorial',
  GR: 'Grecia',
  GT: 'Guatemala',
  GW: 'Guinea-Bisáu',
  GY: 'Guyana',
  HK: 'Hong Kong',
  HN: 'Honduras',
  HR: 'Croacia',
  HT: 'Haití',
  HU: 'Hungría',
  ID: 'Indonesia',
  IE: 'Irlanda',
  IM: 'Isla de Man',
  IQ: 'Irak',
  IS: 'Islandia',
  IT: 'Italia',
  JE: 'Jersey',
  JM: 'Jamaica',
  JP: 'Japón',
  KE: 'Kenia',
  KH: 'Camboya',
  KI: 'Kiribati',
  KM: 'Comoras',
  KN: 'San Cristóbal y Nieves',
  KR: 'Corea del Sur',
  KY: 'Islas Caimán',
  KZ: 'Kazajistán',
  LC: 'Santa Lucía',
  LI: 'Liechtenstein',
  LR: 'Liberia',
  LS: 'Lesoto',
  LT: 'Lituania',
  LU: 'Luxemburgo',
  LV: 'Letonia',
  LY: 'Libia',
  MA: 'Marruecos',
  MC: 'Mónaco',
  MD: 'Moldavia',
  ME: 'Montenegro',
  MF: 'San Martín',
  MG: 'Madagascar',
  MH: 'Islas Marshall',
  MK: 'Macedonia del Norte',
  ML: 'Malí',
  MN: 'Mongolia',
  MP: 'Islas Marianas del Norte',
  MQ: 'Martinica',
  MR: 'Mauritania',
  MS: 'Montserrat',
  MT: 'Malta',
  MW: 'Malaui',
  MX: 'México',
  MZ: 'Mozambique',
  NA: 'Namibia',
  NC: 'Nueva Caledonia',
  NE: 'Níger',
  NF: 'Isla Norfolk',
  NG: 'Nigeria',
  NI: 'Nicaragua',
  NL: 'Países Bajos',
  NO: 'Noruega',
  NR: 'Nauru',
  NU: 'Niue',
  NZ: 'Nueva Zelanda',
  PA: 'Panamá',
  PE: 'Perú',
  PF: 'Polinesia Francesa',
  PG: 'Papúa Nueva Guinea',
  PH: 'Filipinas',
  PL: 'Polonia',
  PM: 'San Pedro y Miquelón',
  PN: 'Islas Pitcairn',
  PR: 'Puerto Rico',
  PT: 'Portugal',
  PW: 'Palaos',
  PY: 'Paraguay',
  RO: 'Rumanía',
  RS: 'Serbia',
  RU: 'Rusia',
  RW: 'Ruanda',
  SB: 'Islas Salomón',
  SC: 'Seychelles',
  SD: 'Sudán',
  SE: 'Suecia',
  SG: 'Singapur',
  SH: 'Santa Elena',
  SI: 'Eslovenia',
  SJ: 'Svalbard y Jan Mayen',
  SK: 'Eslovaquia',
  SL: 'Sierra Leona',
  SM: 'San Marino',
  SN: 'Senegal',
  SO: 'Somalia',
  SR: 'Surinam',
  SS: 'Sudán del Sur',
  ST: 'Santo Tomé y Príncipe',
  SV: 'El Salvador',
  SX: 'Sint Maarten',
  SY: 'Siria',
  SZ: 'Esuatini',
  TC: 'Islas Turcas y Caicos',
  TD: 'Chad',
  TG: 'Togo',
  TK: 'Tokelau',
  TN: 'Túnez',
  TO: 'Tonga',
  TR: 'Turquía',
  TT: 'Trinidad y Tobago',
  TV: 'Tuvalu',
  TZ: 'Tanzania',
  UA: 'Ucrania',
  UG: 'Uganda',
  US: 'Estados Unidos',
  UY: 'Uruguay',
  VA: 'Ciudad del Vaticano',
  VC: 'San Vicente y las Granadinas',
  VE: 'Venezuela',
  VG: 'Islas Vírgenes Británicas',
  VI: 'Islas Vírgenes de EE. UU.',
  VN: 'Vietnam',
  VU: 'Vanuatu',
  WF: 'Wallis y Futuna',
  WS: 'Samoa',
  YE: 'Yemen',
  ZA: 'Sudáfrica',
  ZM: 'Zambia',
  ZW: 'Zimbabue',
};

export function resolveCountrySpanishName(countryCode: string, fallbackName: string): string {
  if (COUNTRY_SPANISH_NAMES[countryCode]) {
    return COUNTRY_SPANISH_NAMES[countryCode];
  }
  try {
    const localized = new Intl.DisplayNames(['es'], { type: 'region' }).of(countryCode);
    if (localized && localized !== countryCode) return localized;
  } catch {
    // Intl puede no estar disponible en entornos muy antiguos
  }
  return fallbackName;
}

// Common Spanish subdivisions mapping for clean labels
export const REGION_SPANISH_NAMES: Record<string, string> = {
  // España (Comunidades Autónomas)
  'ES-AN': 'Andalucía',
  'ES-AR': 'Aragón',
  'ES-AS': 'Asturias',
  'ES-CB': 'Cantabria',
  'ES-CL': 'Castilla y León',
  'ES-CM': 'Castilla-La Mancha',
  'ES-CT': 'Cataluña',
  'ES-EX': 'Extremadura',
  'ES-GA': 'Galicia',
  'ES-IB': 'Islas Baleares',
  'ES-CN': 'Canarias',
  'ES-RI': 'La Rioja',
  'ES-MD': 'Comunidad de Madrid',
  'ES-MC': 'Región de Murcia',
  'ES-NC': 'Navarra',
  'ES-PV': 'País Vasco',
  'ES-VC': 'Comunidad Valenciana',
  'ES-CE': 'Ceuta',
  'ES-ML': 'Melilla'
};

export const FALLBACK_COUNTRIES: AvailableCountry[] = [
  { countryCode: 'ES', name: 'Spain', spanishName: 'España' },
  { countryCode: 'AR', name: 'Argentina', spanishName: 'Argentina' },
  { countryCode: 'MX', name: 'Mexico', spanishName: 'México' },
  { countryCode: 'CO', name: 'Colombia', spanishName: 'Colombia' },
  { countryCode: 'CL', name: 'Chile', spanishName: 'Chile' },
  { countryCode: 'PE', name: 'Peru', spanishName: 'Perú' },
  { countryCode: 'UY', name: 'Uruguay', spanishName: 'Uruguay' },
  { countryCode: 'US', name: 'United States', spanishName: 'Estados Unidos' },
  { countryCode: 'FR', name: 'France', spanishName: 'Francia' },
  { countryCode: 'IT', name: 'Italy', spanishName: 'Italia' },
  { countryCode: 'DE', name: 'Germany', spanishName: 'Alemania' },
  { countryCode: 'GB', name: 'United Kingdom', spanishName: 'Reino Unido' },
  { countryCode: 'PT', name: 'Portugal', spanishName: 'Portugal' },
  { countryCode: 'BR', name: 'Brazil', spanishName: 'Brasil' },
  { countryCode: 'CA', name: 'Canada', spanishName: 'Canadá' }
];

export function isValidHolidayDate(dateStr: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!match) return false;
  const month = Number(match[2]);
  const day = Number(match[3]);
  return month >= 1 && month <= 12 && day >= 1 && day <= 31;
}

/**
 * Fetches available countries from Nager.Date API with Spanish name resolution
 */
export async function fetchAvailableCountries(signal?: AbortSignal): Promise<AvailableCountry[]> {
  if (countriesCache) return countriesCache;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10_000);
  const abortFromCaller = () => controller.abort();

  if (signal) {
    if (signal.aborted) controller.abort();
    else signal.addEventListener('abort', abortFromCaller);
  }

  try {
    const response = await fetch('https://date.nager.at/api/v3/AvailableCountries', {
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data: { countryCode: string; name: string }[] = await response.json();

    countriesCache = data
      .map((c) => ({
        countryCode: c.countryCode,
        name: c.name,
        spanishName: resolveCountrySpanishName(c.countryCode, c.name),
      }))
      .sort((a, b) => (a.spanishName || a.name).localeCompare(b.spanishName || b.name, 'es'));

    return countriesCache;
  } catch (err) {
    console.warn('Error cargando países desde API externa, usando lista predeterminada:', err);
    return FALLBACK_COUNTRIES;
  } finally {
    clearTimeout(timeoutId);
    signal?.removeEventListener('abort', abortFromCaller);
  }
}

const holidaysCache = new Map<string, HolidayItem[]>();
let countriesCache: AvailableCountry[] | null = null;

export function clearHolidaysCache(): void {
  holidaysCache.clear();
  countriesCache = null;
}

/**
 * Fetches public holidays for a given year and country code
 */
export async function fetchHolidays(
  year: number,
  countryCode: string,
  signal?: AbortSignal
): Promise<HolidayItem[]> {
  const cacheKey = `${year}-${countryCode}`;
  const cached = holidaysCache.get(cacheKey);
  if (cached) return cached;

  const response = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`, { signal });
  if (!response.ok) {
    throw new Error(`No se pudieron obtener los festivos para ${countryCode} en ${year}`);
  }
  const data: HolidayItem[] = await response.json();
  holidaysCache.set(cacheKey, data);
  return data;
}

/**
 * Converts a holiday date 'YYYY-MM-DD' into monthIndex (0-11), day (1-31) and calendar dayKey 'M-D'
 */
export function parseHolidayDate(dateStr: string): { monthIndex: number; day: number; dayKey: string } {
  const parts = dateStr.split('-');
  const monthIndex = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);
  const dayKey = `${monthIndex + 1}-${day}`;
  return { monthIndex, day, dayKey };
}

/**
 * Formats a subdivision code into a user-friendly name
 */
export function formatSubdivisionName(code: string): string {
  if (REGION_SPANISH_NAMES[code]) {
    return REGION_SPANISH_NAMES[code];
  }
  const parts = code.split('-');
  return parts.length > 1 ? `${parts[1]} (${parts[0]})` : code;
}
