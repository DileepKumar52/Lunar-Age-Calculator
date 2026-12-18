import { Lunar, LunarYear, Solar } from 'lunar-javascript';

export const MIN_SUPPORTED_YEAR = 1900;
export const MAX_SUPPORTED_YEAR = 2100;

export interface ParsedGregorianDate {
  year: number;
  month: number;
  day: number;
  iso: string;
}

export interface LunarConversionResult {
  gregorian: ParsedGregorianDate;
  lunarYear: number;
  lunarMonth: number;
  rawLunarMonth: number;
  isLeapMonth: boolean;
  lunarDay: number;
  lunarYearInChinese: string;
  lunarMonthInChinese: string;
  lunarDayInChinese: string;
  ganZhiYear: string;
  zodiacZh: string;
  zodiacEn: string;
  chineseNewYearForGregorianYear: ParsedGregorianDate;
  chineseNewYearForLunarYear: ParsedGregorianDate;
  nextChineseNewYear: ParsedGregorianDate;
}

export interface LunarMonthSpec {
  lunarYear: number;
  rawMonth: number;
  month: number;
  isLeap: boolean;
  dayCount: number;
}

const ZODIAC_MAP: Record<string, string> = {
  鼠: 'Rat',
  牛: 'Ox',
  虎: 'Tiger',
  兔: 'Rabbit',
  龙: 'Dragon',
  蛇: 'Snake',
  马: 'Horse',
  羊: 'Goat',
  猴: 'Monkey',
  鸡: 'Rooster',
  狗: 'Dog',
  猪: 'Pig',
};

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

export function formatIsoDate(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, '0')}-${pad2(month)}-${pad2(day)}`;
}

/**
 * Parses and strictly validates an ISO date string (YYYY-MM-DD).
 * Returns null if the format or calendar date is invalid (e.g. 2025-02-29).
 */
export function parseStrictGregorianDate(isoString: string): ParsedGregorianDate | null {
  if (typeof isoString !== 'string') return null;
  const trimmed = isoString.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
    return null;
  }
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }

  const probe = new Date(Date.UTC(year, month - 1, day));
  if (
    probe.getUTCFullYear() !== year ||
    probe.getUTCMonth() !== month - 1 ||
    probe.getUTCDate() !== day
  ) {
    return null;
  }

  return {
    year,
    month,
    day,
    iso: formatIsoDate(year, month, day),
  };
}

export function isSupportedYear(year: number): boolean {
  return year >= MIN_SUPPORTED_YEAR && year <= MAX_SUPPORTED_YEAR;
}

function solarToParsedDate(solar: ReturnType<typeof Solar.fromYmd>): ParsedGregorianDate {
  const year = solar.getYear();
  const month = solar.getMonth();
  const day = solar.getDay();
  return {
    year,
    month,
    day,
    iso: formatIsoDate(year, month, day),
  };
}

/**
 * Converts a validated Gregorian date into Chinese Lunar Calendar details
 * using `lunar-javascript`.
 */
export function convertGregorianToLunar(date: ParsedGregorianDate): LunarConversionResult {
  const solar = Solar.fromYmd(date.year, date.month, date.day);
  const lunar = solar.getLunar();

  const rawMonth = lunar.getMonth();
  const isLeapMonth = rawMonth < 0;
  const lunarMonth = Math.abs(rawMonth);
  const lunarYear = lunar.getYear();
  const zodiacZh = lunar.getYearShengXiao();

  const cnySameGregorianYear = Lunar.fromYmd(date.year, 1, 1).getSolar();
  const cnyForLunarYear = Lunar.fromYmd(lunarYear, 1, 1).getSolar();
  const nextCny = Lunar.fromYmd(lunarYear + 1, 1, 1).getSolar();

  return {
    gregorian: date,
    lunarYear,
    lunarMonth,
    rawLunarMonth: rawMonth,
    isLeapMonth,
    lunarDay: lunar.getDay(),
    lunarYearInChinese: lunar.getYearInChinese(),
    lunarMonthInChinese: lunar.getMonthInChinese(),
    lunarDayInChinese: lunar.getDayInChinese(),
    ganZhiYear: lunar.getYearInGanZhi(),
    zodiacZh,
    zodiacEn: ZODIAC_MAP[zodiacZh] ?? zodiacZh,
    chineseNewYearForGregorianYear: solarToParsedDate(cnySameGregorianYear),
    chineseNewYearForLunarYear: solarToParsedDate(cnyForLunarYear),
    nextChineseNewYear: solarToParsedDate(nextCny),
  };
}

/**
 * Returns the ordered list of lunar months (including any leap month)
 * and their exact day counts (29 or 30) for a given Chinese lunar year.
 */
export function getLunarYearMonths(lunarYear: number): LunarMonthSpec[] {
  const yearObj = LunarYear.fromYear(lunarYear);
  return yearObj
    .getMonths()
    .filter((m) => m.getYear() === lunarYear)
    .map((m) => ({
      lunarYear: m.getYear(),
      rawMonth: m.getMonth(),
      month: Math.abs(m.getMonth()),
      isLeap: m.isLeap(),
      dayCount: m.getDayCount(),
    }));
}

