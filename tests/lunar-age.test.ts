import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateLunarAgeReport, calculateTraditionalLunarAge } from '../src/lib/lunar-age.ts';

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
});

test('Chinese New Year boundary: born day before CNY 1990 vs on CNY 1990', () => {
  // 1990-01-26 is Lunar 1989-12-30 (Snake)
  const eveReport = calculateLunarAgeReport('1990-01-26', '1990-01-27');
  assert.equal(eveReport.ok, true);
  if (eveReport.ok) {
    assert.equal(eveReport.data.birth.lunarYear, 1989);
    assert.equal(eveReport.data.birth.zodiacEn, 'Snake');
    assert.equal(eveReport.data.metrics.bornBeforeChineseNewYear, true);
    // Turns 2 on the very next day (CNY 1990)
    assert.equal(eveReport.data.metrics.lunarAge, 2);
    assert.equal(eveReport.data.metrics.westernAge, 0);
  }

  // 1990-01-27 is Lunar 1990-01-01 (Horse)
  const cnyReport = calculateLunarAgeReport('1990-01-27', '2026-02-17');
  assert.equal(cnyReport.ok, true);
  if (cnyReport.ok) {
    assert.equal(cnyReport.data.birth.lunarYear, 1990);
    assert.equal(cnyReport.data.birth.zodiacEn, 'Horse');
    assert.equal(cnyReport.data.metrics.bornBeforeChineseNewYear, false);
    // 2026-02-17 is CNY 2026 -> lunarYear 2026 -> (2026 - 1990) + 1 = 37
    assert.equal(cnyReport.data.metrics.lunarAge, 37);
    assert.equal(cnyReport.data.metrics.westernAge, 36);
  }
});

test('Chinese New Year boundary on target date: before vs on CNY 2026', () => {
  // 2026-02-16 is Lunar 2025-12-29
  const beforeCny = calculateLunarAgeReport('1990-06-15', '2026-02-16');
  assert.equal(beforeCny.ok, true);
  if (beforeCny.ok) {
    assert.equal(beforeCny.data.target.lunarYear, 2025);
    assert.equal(beforeCny.data.metrics.lunarAge, 36);
    assert.equal(beforeCny.data.metrics.targetBeforeChineseNewYear, true);
  }

  // 2026-02-17 is Lunar 2026-01-01
  const onCny = calculateLunarAgeReport('1990-06-15', '2026-02-17');
  assert.equal(onCny.ok, true);
  if (onCny.ok) {
    assert.equal(onCny.data.target.lunarYear, 2026);
    assert.equal(onCny.data.metrics.lunarAge, 37);
    assert.equal(onCny.data.metrics.targetBeforeChineseNewYear, false);
  }
});

test('leap month handling in lunar-javascript (2023 leap 2nd month)', () => {
  // 2023-03-22 is Lunar 2023 Leap 2nd Month, Day 1
  const report = calculateLunarAgeReport('2023-03-22', '2026-12-17');
  assert.equal(report.ok, true);
  if (report.ok) {
    assert.equal(report.data.birth.isLeapMonth, true);
    assert.equal(report.data.birth.lunarMonth, 2);
    assert.equal(report.data.birth.lunarDay, 1);
  }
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
