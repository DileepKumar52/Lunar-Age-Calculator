import {
  MAX_SUPPORTED_YEAR,
  MIN_SUPPORTED_YEAR,
  convertGregorianToLunar,
  isSupportedYear,
  parseStrictGregorianDate,
  type LunarConversionResult,
  type ParsedGregorianDate,
} from './lunar-calendar.ts';

export interface TraditionalAgeInput {
  birthLunarYear: number;
  targetLunarYear: number;
  birthGregorian: ParsedGregorianDate;
  targetGregorian: ParsedGregorianDate;
}

export interface TraditionalAgeMetrics {
  lunarAge: number;
  westernAge: number;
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
  const { birthLunarYear, targetLunarYear, birthGregorian, targetGregorian } = input;

  const lunarAge = targetLunarYear - birthLunarYear + 1;

  let westernAge = targetGregorian.year - birthGregorian.year;
  const hasHadGregorianBirthday =
    targetGregorian.month > birthGregorian.month ||
    (targetGregorian.month === birthGregorian.month && targetGregorian.day >= birthGregorian.day);
  if (!hasHadGregorianBirthday) {
    westernAge -= 1;
  }

  return {
    lunarAge,
    westernAge,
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

  const metrics = calculateTraditionalLunarAge({
    birthLunarYear: birth.lunarYear,
    targetLunarYear: target.lunarYear,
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

