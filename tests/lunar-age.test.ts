import assert from 'node:assert/strict';
import test from 'node:test';
import {
  calculateLunarAgeReport,
  calculateTraditionalLunarAge,
  calculateWesternAgeBreakdown,
} from '../src/lib/lunar-age.ts';

test('pure lunar age formula: newborn is 1 on birth date', () => {
  const metrics = calculateTraditionalLunarAge({
    birthLunarYear: 1990,
    targetLunarYear: 1990,
    birthGregorian: { year: 1990, month: 1, day: 27, iso: '1990-01-27' },
    targetGregorian: { year: 1990, month: 1, day: 27, iso: '1990-01-27' },
  });
  assert.equal(metrics.lunarAge, 1);
  assert.equal(metrics.westernAge, 0);
  assert.equal(metrics.ageDifference, 1);
  assert.deepEqual(metrics.westernBreakdown, {
    years: 0,
    months: 0,
    weeks: 0,
    days: 0,
    totalRemainingDays: 0,
  });
});

test('Chinese New Year boundary: born day before CNY 1990 vs on CNY 1990', () => {
  const eveReport = calculateLunarAgeReport('1990-01-26', '1990-01-27');
  assert.equal(eveReport.ok, true);
  if (eveReport.ok) {
    assert.equal(eveReport.data.birth.lunarYear, 1989);
    assert.equal(eveReport.data.birth.zodiacEn, 'Snake');
    assert.equal(eveReport.data.metrics.bornBeforeChineseNewYear, true);
    assert.equal(eveReport.data.metrics.lunarAge, 2);
    assert.equal(eveReport.data.metrics.westernAge, 0);
    assert.equal(eveReport.data.metrics.lunarElapsed.periodStartType, 'chinese-new-year');
    assert.equal(eveReport.data.metrics.lunarElapsed.months, 0);
    assert.equal(eveReport.data.metrics.lunarElapsed.weeks, 0);
    assert.equal(eveReport.data.metrics.lunarElapsed.days, 0);
    assert.deepEqual(eveReport.data.metrics.westernBreakdown, {
      years: 0,
      months: 0,
      weeks: 0,
      days: 1,
      totalRemainingDays: 1,
    });
  }

  const cnyReport = calculateLunarAgeReport('1990-01-27', '2026-02-17');
  assert.equal(cnyReport.ok, true);
  if (cnyReport.ok) {
    assert.equal(cnyReport.data.birth.lunarYear, 1990);
    assert.equal(cnyReport.data.birth.zodiacEn, 'Horse');
    assert.equal(cnyReport.data.metrics.bornBeforeChineseNewYear, false);
    assert.equal(cnyReport.data.metrics.lunarAge, 37);
    assert.equal(cnyReport.data.metrics.westernAge, 36);
    assert.equal(cnyReport.data.metrics.lunarElapsed.months, 0);
    assert.equal(cnyReport.data.metrics.lunarElapsed.weeks, 0);
    assert.equal(cnyReport.data.metrics.lunarElapsed.days, 0);
    assert.deepEqual(cnyReport.data.metrics.westernBreakdown, {
      years: 36,
      months: 0,
      weeks: 3,
      days: 0,
      totalRemainingDays: 21,
    });
  }
});

test('Chinese New Year boundary on target date: before vs on CNY 2026', () => {
  const beforeCny = calculateLunarAgeReport('1990-06-15', '2026-02-16');
  assert.equal(beforeCny.ok, true);
  if (beforeCny.ok) {
    assert.equal(beforeCny.data.target.lunarYear, 2025);
    assert.equal(beforeCny.data.metrics.lunarAge, 36);
    assert.equal(beforeCny.data.metrics.targetBeforeChineseNewYear, true);
    // 2025 had a leap 6th month, so Lunar Month 12 Day 29 is 12 completed lunar months + 28 days (4 weeks)
    assert.equal(beforeCny.data.metrics.lunarElapsed.months, 12);
    assert.equal(beforeCny.data.metrics.lunarElapsed.weeks, 4);
    assert.equal(beforeCny.data.metrics.lunarElapsed.days, 0);
  }

  const onCny = calculateLunarAgeReport('1990-06-15', '2026-02-17');
  assert.equal(onCny.ok, true);
  if (onCny.ok) {
    assert.equal(onCny.data.target.lunarYear, 2026);
    assert.equal(onCny.data.metrics.lunarAge, 37);
    assert.equal(onCny.data.metrics.targetBeforeChineseNewYear, false);
    assert.equal(onCny.data.metrics.lunarElapsed.months, 0);
    assert.equal(onCny.data.metrics.lunarElapsed.weeks, 0);
    assert.equal(onCny.data.metrics.lunarElapsed.days, 0);
  }
});

test('leap month handling in lunar-javascript and elapsed lunar months (2023 leap 2nd month)', () => {
  const report = calculateLunarAgeReport('2023-03-22', '2026-12-17');
  assert.equal(report.ok, true);
  if (report.ok) {
    assert.equal(report.data.birth.isLeapMonth, true);
    assert.equal(report.data.birth.lunarMonth, 2);
    assert.equal(report.data.birth.lunarDay, 1);
  }

  // Target in Lunar Month 3, Day 5 of 2023 (2023-04-24) for someone born before 2023:
  // Months 1, 2, and Leap 2 have elapsed -> 3 completed lunar months, 4 days
  const targetInMonth3 = calculateLunarAgeReport('2000-06-01', '2023-04-24');
  assert.equal(targetInMonth3.ok, true);
  if (targetInMonth3.ok) {
    assert.equal(targetInMonth3.data.target.lunarMonth, 3);
    assert.equal(targetInMonth3.data.target.lunarDay, 5);
    assert.equal(targetInMonth3.data.metrics.lunarElapsed.months, 3);
    assert.equal(targetInMonth3.data.metrics.lunarElapsed.weeks, 0);
    assert.equal(targetInMonth3.data.metrics.lunarElapsed.days, 4);
  }
});

test('same-lunar-year elapsed lunar duration (lunarAge === 1) handles variable month lengths', () => {
  // Born on 2023-02-20 (Lunar 2023 Month 2, Day 1 - 30 days)
  // Target on 2023-03-22 (Lunar 2023 Leap Month 2, Day 1 - 29 days) -> 1 lunar month, 0 days
  const oneMonth = calculateLunarAgeReport('2023-02-20', '2023-03-22');
  assert.equal(oneMonth.ok, true);
  if (oneMonth.ok) {
    assert.equal(oneMonth.data.metrics.lunarAge, 1);
    assert.equal(oneMonth.data.metrics.lunarElapsed.periodStartType, 'birth-date');
    assert.equal(oneMonth.data.metrics.lunarElapsed.months, 1);
    assert.equal(oneMonth.data.metrics.lunarElapsed.weeks, 0);
    assert.equal(oneMonth.data.metrics.lunarElapsed.days, 0);
  }

  // Born on 2023-03-21 (Lunar 2023 Month 2, Day 30) -> Target 2023-04-19 (Leap Month 2, Day 29)
  // Clamping Day 30 to 29-day Leap Month 2 completes 1 lunar month
  const clampedMonth = calculateLunarAgeReport('2023-03-21', '2023-04-19');
  assert.equal(clampedMonth.ok, true);
  if (clampedMonth.ok) {
    assert.equal(clampedMonth.data.metrics.lunarAge, 1);
    assert.equal(clampedMonth.data.metrics.lunarElapsed.months, 1);
    assert.equal(clampedMonth.data.metrics.lunarElapsed.weeks, 0);
    assert.equal(clampedMonth.data.metrics.lunarElapsed.days, 0);
  }
});

test('Western age breakdown handles leap years, end-of-month birthdays, and variable month lengths', () => {
  // End-of-month: Jan 31 -> Feb 28 (non-leap 2023) = 1 exact calendar month
  assert.deepEqual(
    calculateWesternAgeBreakdown(
      { year: 2023, month: 1, day: 31, iso: '2023-01-31' },
      { year: 2023, month: 2, day: 28, iso: '2023-02-28' },
    ),
    { years: 0, months: 1, weeks: 0, days: 0, totalRemainingDays: 0 },
  );

  // End-of-month: Jan 31 -> Mar 30 (non-leap 2023) = 1 month, 4 weeks, 2 days (30 days from Feb 28)
  assert.deepEqual(
    calculateWesternAgeBreakdown(
      { year: 2023, month: 1, day: 31, iso: '2023-01-31' },
      { year: 2023, month: 3, day: 30, iso: '2023-03-30' },
    ),
    { years: 0, months: 1, weeks: 4, days: 2, totalRemainingDays: 30 },
  );

  // End-of-month: Jan 31 -> Feb 29 (leap 2024) = 1 exact calendar month
  assert.deepEqual(
    calculateWesternAgeBreakdown(
      { year: 2024, month: 1, day: 31, iso: '2024-01-31' },
      { year: 2024, month: 2, day: 29, iso: '2024-02-29' },
    ),
    { years: 0, months: 1, weeks: 0, days: 0, totalRemainingDays: 0 },
  );

  // Leap-day birthday: Feb 29, 2020 -> Mar 1, 2021 = 1 year, 0 months, 0 weeks, 1 day
  assert.deepEqual(
    calculateWesternAgeBreakdown(
      { year: 2020, month: 2, day: 29, iso: '2020-02-29' },
      { year: 2021, month: 3, day: 1, iso: '2021-03-01' },
    ),
    { years: 1, months: 0, weeks: 0, days: 1, totalRemainingDays: 1 },
  );

  // Leap-day birthday: Feb 29, 2020 -> Feb 29, 2024 = 4 exact years
  assert.deepEqual(
    calculateWesternAgeBreakdown(
      { year: 2020, month: 2, day: 29, iso: '2020-02-29' },
      { year: 2024, month: 2, day: 29, iso: '2024-02-29' },
    ),
    { years: 4, months: 0, weeks: 0, days: 0, totalRemainingDays: 0 },
  );

  // Spanning 30-day and 31-day months: Apr 15 -> Jul 25 = 3 months, 1 week, 3 days
  assert.deepEqual(
    calculateWesternAgeBreakdown(
      { year: 2025, month: 4, day: 15, iso: '2025-04-15' },
      { year: 2025, month: 7, day: 25, iso: '2025-07-25' },
    ),
    { years: 0, months: 3, weeks: 1, days: 3, totalRemainingDays: 10 },
  );
});

test('error handling for invalid and unsupported dates', () => {
  const missing = calculateLunarAgeReport('', '2026-12-17');
  assert.equal(missing.ok, false);
  if (!missing.ok) assert.equal(missing.error.code, 'MISSING_BIRTH_DATE');

  const nonLeap = calculateLunarAgeReport('2025-02-29', '2026-12-17');
  assert.equal(nonLeap.ok, false);
  if (!nonLeap.ok) assert.equal(nonLeap.error.code, 'INVALID_BIRTH_DATE');

  const tooEarly = calculateLunarAgeReport('1899-12-31', '2026-12-17');
  assert.equal(tooEarly.ok, false);
  if (!tooEarly.ok) assert.equal(tooEarly.error.code, 'OUT_OF_RANGE_BIRTH_DATE');

  const tooLate = calculateLunarAgeReport('2026-01-01', '2101-01-01');
  assert.equal(tooLate.ok, false);
  if (!tooLate.ok) assert.equal(tooLate.error.code, 'OUT_OF_RANGE_TARGET_DATE');

  const futureBirth = calculateLunarAgeReport('2026-12-18', '2026-12-17');
  assert.equal(futureBirth.ok, false);
  if (!futureBirth.ok) assert.equal(futureBirth.error.code, 'BIRTH_AFTER_TARGET');
});
