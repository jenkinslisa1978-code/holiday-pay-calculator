// UK Holiday pay calculator.
//
// Pay rules under the Working Time Regulations 1998 (as amended 2024):
//  - Fixed salary workers continue on normal pay during holiday.
//  - Fixed hourly workers: hours × hourly rate.
//  - Variable-pay workers: use a 52-week reference period of paid weeks
//    (looking back up to 104 weeks to find 52 paid weeks). Weeks with no
//    work or no pay are skipped; the average pay across the paid weeks
//    becomes the weekly holiday rate.
//  - Irregular-hours and part-year workers can be paid via the 12.07%
//    rolled-up method on the hourly rate, but only with proper payslip
//    itemisation.

import { ACCRUAL_RATE } from "./holidayEntitlement";

export type PayStructure =
  | "fixed-salary"
  | "fixed-hourly"
  | "variable" // hourly or salary plus variable elements
  | "rolled-up"; // 12.07% uplift, irregular/part-year workers only

export interface PayInput {
  payStructure: PayStructure;

  /** For fixed-salary: annual salary in £. */
  annualSalary?: number;
  /** For fixed-hourly and rolled-up: hourly rate in £. */
  hourlyRate?: number;
  /** Days the worker is paid for per year — defaults to 260 (5 days × 52 weeks). */
  paidDaysPerYear?: number;

  /** Days of holiday being taken. */
  daysOfHoliday?: number;
  /** Hours of holiday being taken (used when the worker is paid hourly). */
  hoursOfHoliday?: number;

  /**
   * Variable-pay history: ordered most-recent-first weekly pay totals (£).
   * Include zero weeks; the calculator strips them.
   * Up to 104 weeks; the most recent 52 paid weeks are used.
   */
  weeklyPayHistory?: number[];

  /** For rolled-up: hours worked in the pay period. */
  hoursWorked?: number;
}

export interface PayResult {
  payStructure: PayStructure;

  /** Total holiday pay due for the period requested. */
  holidayPay: number;
  /** Daily rate where applicable. */
  dailyRate: number | null;
  /** Weekly rate where applicable. */
  weeklyRate: number | null;
  /** Hourly rate where applicable. */
  hourlyRate: number | null;

  /** Number of paid weeks used in the variable-pay average. */
  paidWeeksUsed?: number;
  /** Weeks of zero-pay skipped during the lookback. */
  zeroWeeksSkipped?: number;

  workedExample: string;
  warnings: string[];
}

const MAX_LOOKBACK_WEEKS = 104;
const REFERENCE_PERIOD_WEEKS = 52;

export function calculateHolidayPay(input: PayInput): PayResult {
  const warnings: string[] = [];

  switch (input.payStructure) {
    case "fixed-salary":
      return fixedSalary(input, warnings);
    case "fixed-hourly":
      return fixedHourly(input, warnings);
    case "variable":
      return variablePay(input, warnings);
    case "rolled-up":
      return rolledUp(input, warnings);
  }
}

/* ------------------------------------------------------------------ */

function fixedSalary(input: PayInput, warnings: string[]): PayResult {
  if (input.annualSalary === undefined) {
    throw new Error("annualSalary is required for fixed-salary pay.");
  }
  if (input.daysOfHoliday === undefined) {
    throw new Error("daysOfHoliday is required for fixed-salary pay.");
  }
  const paidDays = input.paidDaysPerYear ?? 260;
  const dailyRate = round2(input.annualSalary / paidDays);
  const weeklyRate = round2(input.annualSalary / 52);
  const holidayPay = round2(dailyRate * input.daysOfHoliday);
  return {
    payStructure: "fixed-salary",
    holidayPay,
    dailyRate,
    weeklyRate,
    hourlyRate: null,
    workedExample: `Annual salary £${fmt(
      input.annualSalary,
    )} ÷ ${paidDays} paid days = £${fmt(dailyRate)} per day. ${input.daysOfHoliday} day${input.daysOfHoliday === 1 ? "" : "s"} of holiday × £${fmt(
      dailyRate,
    )} = £${fmt(holidayPay)}.`,
    warnings,
  };
}

function fixedHourly(input: PayInput, warnings: string[]): PayResult {
  if (input.hourlyRate === undefined) {
    throw new Error("hourlyRate is required for fixed-hourly pay.");
  }
  if (input.hoursOfHoliday === undefined) {
    throw new Error("hoursOfHoliday is required for fixed-hourly pay.");
  }
  const holidayPay = round2(input.hourlyRate * input.hoursOfHoliday);
  return {
    payStructure: "fixed-hourly",
    holidayPay,
    dailyRate: null,
    weeklyRate: null,
    hourlyRate: input.hourlyRate,
    workedExample: `${input.hoursOfHoliday} hours of holiday × £${fmt(
      input.hourlyRate,
    )} = £${fmt(holidayPay)}.`,
    warnings,
  };
}

function variablePay(input: PayInput, warnings: string[]): PayResult {
  if (!input.weeklyPayHistory || input.weeklyPayHistory.length === 0) {
    throw new Error("weeklyPayHistory is required for variable pay.");
  }
  const history = input.weeklyPayHistory.slice(0, MAX_LOOKBACK_WEEKS);
  const paid: number[] = [];
  let zeros = 0;
  for (const w of history) {
    if (w > 0) {
      paid.push(w);
      if (paid.length >= REFERENCE_PERIOD_WEEKS) break;
    } else {
      zeros++;
    }
  }
  if (paid.length === 0) {
    throw new Error("No paid weeks found in pay history.");
  }
  if (paid.length < REFERENCE_PERIOD_WEEKS) {
    warnings.push(
      `Only ${paid.length} paid week${paid.length === 1 ? "" : "s"} found in the 104-week lookback. Average is based on the weeks available — usually fine for new starters.`,
    );
  }
  const total = paid.reduce((s, w) => s + w, 0);
  const weeklyRate = round2(total / paid.length);

  // Translate to holiday pay based on what the user asked for.
  let holidayPay: number;
  let dailyRate: number | null = null;
  if (input.daysOfHoliday !== undefined) {
    // Treat a "week" of holiday pay = weeklyRate, day = weeklyRate / 5
    // (best-effort; if the user's actual working days/week differs they
    // should divide accordingly).
    dailyRate = round2(weeklyRate / 5);
    holidayPay = round2(dailyRate * input.daysOfHoliday);
  } else if (input.hoursOfHoliday !== undefined && input.hourlyRate) {
    // Edge case: variable pay but with hourly mapping — usually you'd
    // use weeks. Fall back to hours × hourlyRate.
    holidayPay = round2(input.hourlyRate * input.hoursOfHoliday);
  } else {
    // Just expose the weekly average for the caller to use.
    holidayPay = weeklyRate;
  }
  return {
    payStructure: "variable",
    holidayPay,
    dailyRate,
    weeklyRate,
    hourlyRate: input.hourlyRate ?? null,
    paidWeeksUsed: paid.length,
    zeroWeeksSkipped: zeros,
    workedExample: `Took ${paid.length} paid weeks from your history (skipping ${zeros} zero-pay weeks). Total pay £${fmt(
      total,
    )} ÷ ${paid.length} = £${fmt(weeklyRate)} weekly average.`,
    warnings,
  };
}

function rolledUp(input: PayInput, warnings: string[]): PayResult {
  if (input.hourlyRate === undefined || input.hoursWorked === undefined) {
    throw new Error(
      "hourlyRate and hoursWorked are required for rolled-up holiday pay.",
    );
  }
  const basePay = input.hourlyRate * input.hoursWorked;
  const holidayPay = round2(basePay * ACCRUAL_RATE);
  warnings.push(
    "Rolled-up holiday pay is only lawful for irregular-hours and part-year workers and must be itemised separately on the payslip.",
  );
  return {
    payStructure: "rolled-up",
    holidayPay,
    dailyRate: null,
    weeklyRate: null,
    hourlyRate: input.hourlyRate,
    workedExample: `${input.hoursWorked} hours × £${fmt(
      input.hourlyRate,
    )} = £${fmt(round2(basePay))} basic pay. Rolled-up holiday pay = £${fmt(
      round2(basePay),
    )} × 12.07% = £${fmt(holidayPay)}.`,
    warnings,
  };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
function fmt(n: number): string {
  return Number(n.toFixed(2)).toString();
}
