import { describe, it, expect } from "vitest";
import { calculateHolidayPay } from "./holidayPay";

describe("§13 mandatory cases — pay", () => {
  // 6. Rolled-up holiday pay: 100 hours @ £12 → £144.84
  it("rolled-up pay = base pay × 12.07%", () => {
    const r = calculateHolidayPay({
      payStructure: "rolled-up",
      hourlyRate: 12,
      hoursWorked: 100,
    });
    expect(r.holidayPay).toBe(144.84);
    expect(r.warnings.some((w) => w.includes("irregular-hours"))).toBe(true);
  });
});

describe("fixed salary", () => {
  it("uses 260 paid days a year by default", () => {
    const r = calculateHolidayPay({
      payStructure: "fixed-salary",
      annualSalary: 52000,
      daysOfHoliday: 5,
    });
    // 52000 / 260 = 200 per day, 5 days = 1000
    expect(r.dailyRate).toBe(200);
    expect(r.holidayPay).toBe(1000);
  });

  it("honours custom paidDaysPerYear", () => {
    const r = calculateHolidayPay({
      payStructure: "fixed-salary",
      annualSalary: 52000,
      paidDaysPerYear: 208, // 4 days a week × 52
      daysOfHoliday: 5,
    });
    expect(r.dailyRate).toBe(250);
  });
});

describe("fixed hourly", () => {
  it("is hours × rate", () => {
    const r = calculateHolidayPay({
      payStructure: "fixed-hourly",
      hourlyRate: 15,
      hoursOfHoliday: 7.5,
    });
    expect(r.holidayPay).toBe(112.5);
  });
});

describe("variable pay — 52-week reference period", () => {
  it("averages all 52 paid weeks when supplied", () => {
    const history = Array.from({ length: 52 }, () => 500);
    const r = calculateHolidayPay({
      payStructure: "variable",
      weeklyPayHistory: history,
      daysOfHoliday: 5,
    });
    expect(r.weeklyRate).toBe(500);
    expect(r.dailyRate).toBe(100); // 500 / 5
    expect(r.holidayPay).toBe(500); // 5 × 100
    expect(r.paidWeeksUsed).toBe(52);
    expect(r.zeroWeeksSkipped).toBe(0);
  });

  it("skips zero-pay weeks and finds 52 paid weeks within 104 lookback", () => {
    // Build 60 weeks of pay history: 8 zero weeks then 52 paid weeks of £400.
    const history = [
      ...Array(8).fill(0),
      ...Array(52).fill(400),
    ];
    const r = calculateHolidayPay({
      payStructure: "variable",
      weeklyPayHistory: history,
      daysOfHoliday: 5,
    });
    expect(r.weeklyRate).toBe(400);
    expect(r.paidWeeksUsed).toBe(52);
    expect(r.zeroWeeksSkipped).toBe(8);
  });

  it("warns when fewer than 52 paid weeks are available", () => {
    const r = calculateHolidayPay({
      payStructure: "variable",
      weeklyPayHistory: Array(10).fill(300),
      daysOfHoliday: 5,
    });
    expect(r.paidWeeksUsed).toBe(10);
    expect(r.weeklyRate).toBe(300);
    expect(r.warnings.some((w) => w.includes("10 paid week"))).toBe(true);
  });

  it("throws when there is no paid-week data", () => {
    expect(() =>
      calculateHolidayPay({
        payStructure: "variable",
        weeklyPayHistory: [0, 0, 0],
        daysOfHoliday: 5,
      }),
    ).toThrow();
  });
});

describe("input validation", () => {
  it("requires hoursWorked for rolled-up pay", () => {
    expect(() =>
      calculateHolidayPay({
        payStructure: "rolled-up",
        hourlyRate: 12,
      }),
    ).toThrow();
  });
  it("requires annualSalary for fixed-salary pay", () => {
    expect(() =>
      calculateHolidayPay({
        payStructure: "fixed-salary",
        daysOfHoliday: 5,
      }),
    ).toThrow();
  });
});
