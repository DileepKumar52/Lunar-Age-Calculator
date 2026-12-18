import {
  MAX_SUPPORTED_YEAR,
  MIN_SUPPORTED_YEAR,
  convertGregorianToLunar,
  formatIsoDate,
  getLunarYearMonths,
  isSupportedYear,
  parseStrictGregorianDate,
  type LunarConversionResult,
  type LunarMonthSpec,
  type ParsedGregorianDate,
} from './lunar-calendar.ts';

export interface TraditionalAgeInput {
  birthLunarYear: number;
  targetLunarYear: number;
  birthRawLunarMonth?: number;
  birthLunarDay?: number;
  targetRawLunarMonth?: number;
  targetLunarDay?: number;
  targetLunarYearMonths?: LunarMonthSpec[];
  birthGregorian: ParsedGregorianDate;
  targetGregorian: ParsedGregorianDate;
}

export interface LunarPeriodElapsed {
  months: number;
  weeks: number;
  days: number;
  totalRemainingDays: number;
  periodStartType: 'chinese-new-year' | 'birth-date';
}

export interface WesternAgeBreakdown {
  years: number;
  months: number;
  weeks: number;
  days: number;
  totalRemainingDays: number;
}

export interface TraditionalAgeMetrics {
  lunarAge: number;
  lunarElapsed: LunarPeriodElapsed;
  westernAge: number;
  westernBreakdown: WesternAgeBreakdown;
  ageDifference: number;
  bornBeforeChineseNewYear: boolean;
  targetBeforeChineseNewYear: boolean;
}

export interface LunarAgeReport {
  birth: LunarConversionResult;
  target: LunarConversionResult;
  metrics: TraditionalAgeMetrics;
}

export type CalculationErrorCode =
  | 'MISSING_BIRTH_DATE'
  | 'INVALID_BIRTH_DATE'
  | 'INVALID_TARGET_DATE'
  | 'OUT_OF_RANGE_BIRTH_DATE'
  | 'OUT_OF_RANGE_TARGET_DATE'
  | 'BIRTH_AFTER_TARGET';

export interface CalculationError {
  code: CalculationErrorCode;
  field: 'birthDate' | 'targetDate';
  message: string;
}

export type CalculationOutcome =
  | { ok: true; data: LunarAgeReport }
  | { ok: false; error: CalculationError };

const MS_PER_DAY = 86_400_000;

export function isGregorianLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function getDaysInGregorianMonth(year: number, month: number): number {
  switch (month) {
    case 2:
      return isGregorianLeapYear(year) ? 29 : 28;
    case 4:
    case 6:
    case 9:
    case 11:
      return 30;
    default:
      return 31;
  }
}

function addGregorianMonths(
  date: ParsedGregorianDate,
  monthsToAdd: number,
): ParsedGregorianDate {
  const zeroBasedMonth = date.month - 1 + monthsToAdd;
  const year = date.year + Math.floor(zeroBasedMonth / 12);
  const month = (zeroBasedMonth % 12) + 1;
  const day = Math.min(date.day, getDaysInGregorianMonth(year, month));
  return {
    year,
    month,
    day,
    iso: formatIsoDate(year, month, day),
  };
}

function diffGregorianDays(start: ParsedGregorianDate, end: ParsedGregorianDate): number {
  const startUtc = Date.UTC(start.year, start.month - 1, start.day);
  const endUtc = Date.UTC(end.year, end.month - 1, end.day);
  return Math.round((endUtc - startUtc) / MS_PER_DAY);
}

/**
 * Computes exact Gregorian Western age using actual calendar month boundaries,
 * leap years, variable month lengths, and end-of-month clamping.
 */
export function calculateWesternAgeBreakdown(
  birth: ParsedGregorianDate,
  target: ParsedGregorianDate,
): WesternAgeBreakdown {
  let totalMonths = (target.year - birth.year) * 12 + (target.month - birth.month);
  if (totalMonths < 0) {
    return { years: 0, months: 0, weeks: 0, days: 0, totalRemainingDays: 0 };
  }

  let anchor = addGregorianMonths(birth, totalMonths);
  if (anchor.iso > target.iso && totalMonths > 0) {
    totalMonths -= 1;
    anchor = addGregorianMonths(birth, totalMonths);
  }

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const totalRemainingDays = Math.max(0, diffGregorianDays(anchor, target));
  const weeks = Math.floor(totalRemainingDays / 7);
  const days = totalRemainingDays % 7;

  return {
    years,
    months,
    weeks,
    days,
    totalRemainingDays,
  };
}

/**
 * Computes elapsed lunar months, weeks, and days within the current
 * traditional Chinese lunar age (虚岁) period.
 *
 * - When `targetLunarYear > birthLunarYear` (lunarAge >= 2), the current age
 *   period began on Chinese New Year (Month 1, Day 1 of `targetLunarYear`).
 * - When `targetLunarYear === birthLunarYear` (lunarAge === 1), the current age
 *   period began on the birth lunar date.
 */
export function calculateLunarPeriodElapsed(params: {
  sameLunarYear: boolean;
  birthRawLunarMonth: number;
  birthLunarDay: number;
  targetRawLunarMonth: number;
  targetLunarDay: number;
  targetLunarYearMonths: LunarMonthSpec[];
}): LunarPeriodElapsed {
  const {
    sameLunarYear,
    birthRawLunarMonth,
    birthLunarDay,
    targetRawLunarMonth,
    targetLunarDay,
    targetLunarYearMonths,
  } = params;

  const targetIdx = targetLunarYearMonths.findIndex((m) => m.rawMonth === targetRawLunarMonth);
  if (targetIdx === -1) {
    return {
      months: 0,
      weeks: 0,
      days: 0,
      totalRemainingDays: 0,
      periodStartType: sameLunarYear ? 'birth-date' : 'chinese-new-year',
    };
  }

  if (!sameLunarYear) {
    const months = targetIdx;
    const totalRemainingDays = Math.max(0, targetLunarDay - 1);
    return {
      months,
      weeks: Math.floor(totalRemainingDays / 7),
      days: totalRemainingDays % 7,
      totalRemainingDays,
      periodStartType: 'chinese-new-year',
    };
  }

  const startIdx = targetLunarYearMonths.findIndex((m) => m.rawMonth === birthRawLunarMonth);
  if (startIdx === -1 || startIdx > targetIdx) {
    return {
      months: 0,
      weeks: 0,
      days: 0,
      totalRemainingDays: 0,
      periodStartType: 'birth-date',
    };
  }

  let months = 0;
  while (startIdx + months + 1 <= targetIdx) {
    const nextIdx = startIdx + months + 1;
    const nextMonthSpec = targetLunarYearMonths[nextIdx];
    const clampedAnchorDay = Math.min(birthLunarDay, nextMonthSpec.dayCount);
    const fits = nextIdx < targetIdx || clampedAnchorDay <= targetLunarDay;
    if (!fits) break;
    months += 1;
  }

  const anchorIdx = startIdx + months;
  const anchorSpec = targetLunarYearMonths[anchorIdx];
  const anchorDay = Math.min(birthLunarDay, anchorSpec.dayCount);

  let totalRemainingDays = 0;
  if (anchorIdx === targetIdx) {
    totalRemainingDays = Math.max(0, targetLunarDay - anchorDay);
  } else {
    totalRemainingDays = anchorSpec.dayCount - anchorDay;
    for (let i = anchorIdx + 1; i < targetIdx; i += 1) {
      totalRemainingDays += targetLunarYearMonths[i].dayCount;
    }
    totalRemainingDays += targetLunarDay;
  }

  return {
    months,
    weeks: Math.floor(totalRemainingDays / 7),
    days: totalRemainingDays % 7,
    totalRemainingDays,
    periodStartType: 'birth-date',
  };
}

/**
 * Pure traditional Chinese lunar age (虚岁 / Xūsuì) calculation,
 * decoupled from calendar conversion.
 *
 * Rules:
 * 1. A newborn starts at 1 year old (虚岁 = 1).
 * 2. Age increases by 1 at each Chinese New Year, not on the individual's birthday.
 * 3. Formula: (targetLunarYear - birthLunarYear) + 1.
 */
export function calculateTraditionalLunarAge(input: TraditionalAgeInput): TraditionalAgeMetrics {
  const {
    birthLunarYear,
    targetLunarYear,
    birthRawLunarMonth = 1,
    birthLunarDay = 1,
    targetRawLunarMonth = 1,
    targetLunarDay = 1,
    targetLunarYearMonths = [],
    birthGregorian,
    targetGregorian,
  } = input;

  const lunarAge = targetLunarYear - birthLunarYear + 1;
  const westernBreakdown = calculateWesternAgeBreakdown(birthGregorian, targetGregorian);
  const westernAge = westernBreakdown.years;

  const lunarElapsed =
    targetLunarYearMonths.length > 0
      ? calculateLunarPeriodElapsed({
          sameLunarYear: targetLunarYear === birthLunarYear,
          birthRawLunarMonth,
          birthLunarDay,
          targetRawLunarMonth,
          targetLunarDay,
          targetLunarYearMonths,
        })
      : {
          months: 0,
          weeks: 0,
          days: 0,
          totalRemainingDays: 0,
          periodStartType:
            targetLunarYear === birthLunarYear
              ? ('birth-date' as const)
              : ('chinese-new-year' as const),
        };

  return {
    lunarAge,
    lunarElapsed,
    westernAge,
    westernBreakdown,
    ageDifference: lunarAge - westernAge,
    bornBeforeChineseNewYear: birthLunarYear < birthGregorian.year,
    targetBeforeChineseNewYear: targetLunarYear < targetGregorian.year,
  };
}

/**
 * Validates inputs, performs calendar conversion via `lunar-calendar.ts`,
 * and computes traditional Chinese lunar age via `calculateTraditionalLunarAge`.
 */
export function calculateLunarAgeReport(
  birthIso: string,
  targetIso: string,
): CalculationOutcome {
  if (!birthIso || !birthIso.trim()) {
    return {
      ok: false,
      error: {
        code: 'MISSING_BIRTH_DATE',
        field: 'birthDate',
        message: 'Enter your date of birth to calculate your Chinese lunar age.',
      },
    };
  }

  const birthGregorian = parseStrictGregorianDate(birthIso);
  if (!birthGregorian) {
    return {
      ok: false,
      error: {
        code: 'INVALID_BIRTH_DATE',
        field: 'birthDate',
        message: 'Enter a valid calendar date of birth (YYYY-MM-DD).',
      },
    };
  }

  if (!isSupportedYear(birthGregorian.year)) {
    return {
      ok: false,
      error: {
        code: 'OUT_OF_RANGE_BIRTH_DATE',
        field: 'birthDate',
        message: `Supported birth years are ${MIN_SUPPORTED_YEAR} through ${MAX_SUPPORTED_YEAR}.`,
      },
    };
  }

  const targetGregorian = parseStrictGregorianDate(targetIso);
  if (!targetGregorian) {
    return {
      ok: false,
      error: {
        code: 'INVALID_TARGET_DATE',
        field: 'targetDate',
        message: 'Enter a valid calculation date (YYYY-MM-DD).',
      },
    };
  }

  if (!isSupportedYear(targetGregorian.year)) {
    return {
      ok: false,
      error: {
        code: 'OUT_OF_RANGE_TARGET_DATE',
        field: 'targetDate',
        message: `Supported calculation years are ${MIN_SUPPORTED_YEAR} through ${MAX_SUPPORTED_YEAR}.`,
      },
    };
  }

  if (birthGregorian.iso > targetGregorian.iso) {
    return {
      ok: false,
      error: {
        code: 'BIRTH_AFTER_TARGET',
        field: 'birthDate',
        message: 'Date of birth cannot be later than the calculation date.',
      },
    };
  }

  const birth = convertGregorianToLunar(birthGregorian);
  const target = convertGregorianToLunar(targetGregorian);
  const targetLunarYearMonths = getLunarYearMonths(target.lunarYear);

  const metrics = calculateTraditionalLunarAge({
    birthLunarYear: birth.lunarYear,
    targetLunarYear: target.lunarYear,
    birthRawLunarMonth: birth.rawLunarMonth,
    birthLunarDay: birth.lunarDay,
    targetRawLunarMonth: target.rawLunarMonth,
    targetLunarDay: target.lunarDay,
    targetLunarYearMonths,
    birthGregorian,
    targetGregorian,
  });

  return {
    ok: true,
    data: {
      birth,
      target,
      metrics,
    },
  };
}
