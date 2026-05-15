import { describe, it, expect } from "vitest";
import {
  ACCRUAL_RATE,
  calculateEntitlement,
} from "./holidayEntitlement";

const utc = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d));

describe("ACCRUAL_RATE constant", () => {
  it("is 12.07% to two decimal places", () => {
    expect(ACCRUAL_RATE).toBeCloseTo(0.1207, 4);
  });
});

describe("§13 mandatory cases — entitlement", () => {
  // 1. Standard FT, 5 days/week, statutory minimum → 28 days
  it("standard full-time gets 28 days a year", () => {
    const r = calculateEntitlement({
      workerType: "regular-full-time",
      daysPerWeek: 5,
      bankHolidayTreatment: "inclusive",
    });
    expect(r.annualDays).toBe(28);
    expect(r.statutoryMinimumDays).toBe(28);
    expect(r.isAboveStatutory).toBe(false);
  });

  // 2. 3 days/week PT → 16.8 days
  it("3 days/week part-time gets 16.8 days", () => {
    const r = calculateEntitlement({
      workerType: "regular-part-time",
      daysPerWeek: 3,
      bankHolidayTreatment: "inclusive",
    });
    expect(r.annualDays).toBeCloseTo(16.8, 4);
  });

  // 3. Zero-hours, 200 hours → 24.14 hours
  it("zero-hours worker accrues 12.07% of hours worked", () => {
    const r = calculateEntitlement({
      workerType: "irregular-hours",
      hoursWorked: 200,
      bankHolidayTreatment: "inclusive",
    });
    expect(r.accruedHours).toBe(24.14);
    expect(r.annualDays).toBeNull();
  });

  // 4. Mid-year joiner — started 1 Oct, leave year 1 Apr - 31 Mar → ~14 days
  it("mid-year joiner gets pro-rata of 28 days (~14 for half year)", () => {
    const r = calculateEntitlement({
      workerType: "regular-full-time",
      daysPerWeek: 5,
      bankHolidayTreatment: "inclusive",
      leaveYearStart: utc(2024, 4, 1),
      joiningDate: utc(2024, 10, 1),
    });
    // Period: 1 Oct 2024 to 31 Mar 2025 = 182 days; year = 365
    // 28 * 182/365 = 13.96
    expect(r.proRataDays).toBeCloseTo(13.96, 1);
    expect(r.proRataDaysRoundedHalf).toBe(14);
  });

  // 5. Mid-year leaver — leaving 30 Sep, leave year 1 Apr - 31 Mar, taken 5 → owed ~9
  it("mid-year leaver accrues pro-rata up to leaving date", () => {
    const r = calculateEntitlement({
      workerType: "regular-full-time",
      daysPerWeek: 5,
      bankHolidayTreatment: "inclusive",
      leaveYearStart: utc(2024, 4, 1),
      leavingDate: utc(2024, 9, 30),
    });
    // Period: 1 Apr 2024 to 30 Sep 2024 = 183 days; year = 365
    // 28 * 183/365 = 14.04
    expect(r.proRataDays).toBeCloseTo(14.04, 1);
    const taken = 5;
    const owed = (r.proRataDays ?? 0) - taken;
    expect(owed).toBeCloseTo(9, 0);
  });

  // 7. Term-time only (post-2024) — 39 weeks × 25 hours → 117.68 hours
  it("part-year worker post-April 2024 uses 12.07% accrual", () => {
    const r = calculateEntitlement({
      workerType: "part-year",
      hoursWorked: 39 * 25,
      bankHolidayTreatment: "inclusive",
      leaveYearStart: utc(2024, 4, 1),
    });
    expect(r.accruedHours).toBe(117.68);
    expect(r.warnings).toHaveLength(0); // no pre-2024 warning
  });

  it("part-year worker before April 2024 emits Harpur Trust warning", () => {
    const r = calculateEntitlement({
      workerType: "part-year",
      hoursWorked: 200,
      bankHolidayTreatment: "inclusive",
      leaveYearStart: utc(2023, 4, 1),
    });
    expect(r.warnings.some((w) => w.includes("Harpur Trust"))).toBe(true);
  });
});

describe("statutory cap", () => {
  it("caps annualDays at 28 for 6-day-a-week workers", () => {
    const r = calculateEntitlement({
      workerType: "regular-full-time",
      daysPerWeek: 6,
      bankHolidayTreatment: "inclusive",
    });
    // 6 * 5.6 = 33.6, statutory cap is 28
    expect(r.statutoryMinimumDays).toBe(28);
    expect(r.annualDays).toBe(28);
  });
});

describe("contractual entitlement above statutory", () => {
  it("flags above-statutory contractual days", () => {
    const r = calculateEntitlement({
      workerType: "regular-full-time",
      daysPerWeek: 5,
      contractualDays: 33,
      bankHolidayTreatment: "additional",
    });
    expect(r.annualDays).toBe(33);
    expect(r.isAboveStatutory).toBe(true);
  });
});

describe("hours conversion", () => {
  it("returns annualHours when hoursPerWeek is provided", () => {
    const r = calculateEntitlement({
      workerType: "regular-full-time",
      daysPerWeek: 5,
      hoursPerWeek: 40,
      bankHolidayTreatment: "inclusive",
    });
    // 8 hours/day × 28 days = 224 hours
    expect(r.annualHours).toBe(224);
  });
});

describe("input validation", () => {
  it("throws when irregular worker omits hoursWorked", () => {
    expect(() =>
      calculateEntitlement({
        workerType: "irregular-hours",
        bankHolidayTreatment: "inclusive",
      }),
    ).toThrow(/hoursWorked/);
  });
  it("throws when regular worker omits daysPerWeek", () => {
    expect(() =>
      calculateEntitlement({
        workerType: "regular-full-time",
        bankHolidayTreatment: "inclusive",
      }),
    ).toThrow(/daysPerWeek/);
  });
  it("throws when daysPerWeek is out of range", () => {
    expect(() =>
      calculateEntitlement({
        workerType: "regular-full-time",
        daysPerWeek: 8,
        bankHolidayTreatment: "inclusive",
      }),
    ).toThrow();
  });
});

describe("bank holiday counting", () => {
  it("counts bank holidays in the leave year for E&W", () => {
    const r = calculateEntitlement({
      workerType: "regular-full-time",
      daysPerWeek: 5,
      bankHolidayTreatment: "additional",
      region: "england-and-wales",
      leaveYearStart: utc(2024, 4, 1),
    });
    // 8 bank holidays normally in any 12-month period in E&W. The Apr 2024 - Mar 2025
    // window misses Easter (early April 2024) but adds Easter 2025 — net 8.
    expect(r.bankHolidaysInPeriod).toBeGreaterThanOrEqual(7);
    expect(r.bankHolidaysInPeriod).toBeLessThanOrEqual(9);
  });
});
