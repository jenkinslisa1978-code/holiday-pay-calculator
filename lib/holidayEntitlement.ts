// UK Holiday entitlement calculator implementing the Working Time Regulations
// 1998 as amended by the Employment Rights (Amendment, Revocation and
// Transitional Provision) Regulations 2023 (in force for leave years starting
// on or after 1 April 2024).
//
// All values are derived directly from the legislation; no hardcoded
// per-region values. UK statutory minimum is 5.6 weeks of paid leave,
// capped at 28 days. For irregular-hours and part-year workers, leave
// accrues at 12.07% of hours worked (= 5.6 / (52 - 5.6)).
//
// Bank holidays are NOT a separate statutory right — they may or may not
// count toward the 5.6 weeks depending on the employment contract.

import {
  getBankHolidaysInRange,
  type Region,
} from "./bankHolidays";
import { toISO } from "./workingDays";

/* ------------------------------------------------------------------ */
/*  Public types                                                       */
/* ------------------------------------------------------------------ */

export type WorkerType =
  | "regular-full-time"
  | "regular-part-time"
  | "irregular-hours" // zero-hours / casual
  | "part-year"; // term-time-only and similar

export type BankHolidayTreatment =
  | "inclusive" // the 5.6 weeks (or contracted figure) already covers bank holidays
  | "additional" // bank holidays are on top of the contracted figure
  | "custom"; // user supplies a total they're entitled to

export const STATUTORY_WEEKS = 5.6;
export const STATUTORY_DAYS_CAP = 28;
export const ACCRUAL_RATE = 0.1207; // 5.6 / (52 - 5.6) = 0.12068965...

export interface EntitlementInput {
  workerType: WorkerType;

  /** Days worked per week — regular workers only. */
  daysPerWeek?: number;
  /** Hours worked per week — optional, lets us return an hours figure too. */
  hoursPerWeek?: number;

  /** Total hours worked in the period — irregular/part-year workers only. */
  hoursWorked?: number;

  /**
   * Contractual annual entitlement, if above the 5.6-week statutory minimum.
   * Specify either weeks OR days; if both, days wins.
   */
  contractualWeeks?: number;
  contractualDays?: number;

  bankHolidayTreatment: BankHolidayTreatment;
  /** Region used to count bank holidays in the leave year period. */
  region?: Region;

  /**
   * Leave year start. Most UK contracts use 1 April or 1 January. Defaults
   * to 1 April of the current calendar year if not supplied.
   */
  leaveYearStart?: Date;

  /** Mid-year joiner — leave is pro-rated from this date to leaveYearEnd. */
  joiningDate?: Date;
  /** Mid-year leaver — leave is pro-rated from leaveYearStart to this date. */
  leavingDate?: Date;
}

export interface EntitlementResult {
  workerType: WorkerType;

  /** Statutory minimum days for this worker (their pro-rata 5.6-week minimum). */
  statutoryMinimumDays: number;
  /** Headline annual entitlement in days. For irregular workers this is null. */
  annualDays: number | null;
  /** Same in hours, only if hoursPerWeek was supplied or derivable. */
  annualHours: number | null;

  /** Adjusted for joiner/leaver. Equal to annualDays if neither is set. */
  proRataDays: number | null;
  proRataHours: number | null;

  /** Convenience: rounded up to nearest half day per common ACAS rounding. */
  proRataDaysRoundedHalf: number | null;

  /** For irregular and part-year workers — accrual on hoursWorked input. */
  accruedHours: number | null;

  /** Bank holiday count in the period (pro-rata window). */
  bankHolidaysInPeriod: number;

  /** Whether the configured entitlement exceeds the statutory floor. */
  isAboveStatutory: boolean;

  /** Plain-English calculation walkthrough. */
  workedExample: string;

  /** Edge-case warnings the UI should surface. */
  warnings: string[];
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const MS_PER_DAY = 86_400_000;

function daysBetweenInclusive(start: Date, end: Date): number {
  return Math.round((end.getTime() - start.getTime()) / MS_PER_DAY) + 1;
}

function utc(year: number, month: number, day: number): Date {
  return new Date(Date.UTC(year, month - 1, day));
}

function defaultLeaveYear(today = new Date()): { start: Date; end: Date } {
  const year = today.getUTCFullYear();
  return {
    start: utc(year, 4, 1),
    end: utc(year + 1, 3, 31),
  };
}

function roundUpHalfDay(n: number): number {
  return Math.ceil(n * 2) / 2;
}

function fmt(n: number): string {
  // Trim trailing zeros — display "28" not "28.00", "16.8" not "16.80".
  return Number(n.toFixed(2)).toString();
}

/* ------------------------------------------------------------------ */
/*  Core calculation                                                   */
/* ------------------------------------------------------------------ */

export function calculateEntitlement(input: EntitlementInput): EntitlementResult {
  const warnings: string[] = [];

  // Resolve leave year window.
  const { start: defaultStart, end: defaultEnd } = defaultLeaveYear();
  const leaveYearStart = input.leaveYearStart ?? defaultStart;
  const leaveYearEnd = endOfLeaveYear(leaveYearStart);
  // Whole leave-year length is normally 365 (or 366 for a leap year window).
  const yearLengthDays = daysBetweenInclusive(leaveYearStart, leaveYearEnd);

  // Pre-2024 warning for part-year workers.
  const post2024 = leaveYearStart.getTime() >= utc(2024, 4, 1).getTime();
  if (input.workerType === "part-year" && !post2024) {
    warnings.push(
      "For leave years starting before 1 April 2024, Harpur Trust v Brazel applied — part-year workers were entitled to the full 5.6 weeks regardless of weeks worked. The 12.07% accrual method below only applies from 1 April 2024 onwards.",
    );
  }

  // Bank holidays in the leave-year window (or pro-rata window if narrower).
  const proRataStart = input.joiningDate
    ? max(input.joiningDate, leaveYearStart)
    : leaveYearStart;
  const proRataEnd = input.leavingDate
    ? min(input.leavingDate, leaveYearEnd)
    : leaveYearEnd;
  const bankHolidaysInPeriod = input.region
    ? getBankHolidaysInRange(toISO(proRataStart), toISO(proRataEnd), input.region).length
    : 0;

  /* -------- Irregular hours and part-year: 12.07% accrual -------- */
  if (input.workerType === "irregular-hours" || input.workerType === "part-year") {
    if (input.hoursWorked === undefined) {
      throw new Error(
        "hoursWorked is required for irregular-hours and part-year workers.",
      );
    }
    const hoursWorked = input.hoursWorked;
    const accruedHours = round2(hoursWorked * ACCRUAL_RATE);
    return {
      workerType: input.workerType,
      statutoryMinimumDays: STATUTORY_DAYS_CAP,
      annualDays: null,
      annualHours: null,
      proRataDays: null,
      proRataHours: null,
      proRataDaysRoundedHalf: null,
      accruedHours,
      bankHolidaysInPeriod,
      isAboveStatutory: false,
      workedExample: `${hoursWorked} hours worked × 12.07% = ${fmt(
        accruedHours,
      )} hours of paid holiday accrued.`,
      warnings,
    };
  }

  /* -------- Regular full-time and part-time: weeks × days -------- */
  if (input.daysPerWeek === undefined) {
    throw new Error("daysPerWeek is required for regular workers.");
  }
  const daysPerWeek = input.daysPerWeek;
  if (daysPerWeek <= 0 || daysPerWeek > 7) {
    throw new Error("daysPerWeek must be between 1 and 7.");
  }

  // Statutory days for this worker (their personal 5.6-week minimum, capped at 28).
  const statutoryMinimumDays = Math.min(
    daysPerWeek * STATUTORY_WEEKS,
    STATUTORY_DAYS_CAP,
  );

  // Resolve the annual contractual figure.
  let annualDays: number;
  if (input.contractualDays !== undefined) {
    annualDays = input.contractualDays;
  } else if (input.contractualWeeks !== undefined) {
    annualDays = input.contractualWeeks * daysPerWeek;
  } else {
    annualDays = statutoryMinimumDays;
  }

  // Bank holiday treatment changes how the "annualDays" is described, but
  // the headline figure remains the contractual / statutory total. Surface
  // warnings if the user has selected "additional" but their contractual
  // figure already exceeds 28 — they might be double-counting.
  if (
    input.bankHolidayTreatment === "additional" &&
    annualDays >= STATUTORY_DAYS_CAP
  ) {
    warnings.push(
      "Your annual entitlement already meets or exceeds the statutory 28 days. If your contract gives bank holidays on top of this, your total time off will be more than the statutory minimum.",
    );
  }

  const isAboveStatutory = annualDays > statutoryMinimumDays;

  // Hours figure if the user supplied an hours/week.
  const hoursPerDay = input.hoursPerWeek
    ? input.hoursPerWeek / daysPerWeek
    : null;
  const annualHours = hoursPerDay !== null ? round2(annualDays * hoursPerDay) : null;

  /* -------- Pro-rata for joiner/leaver -------- */
  let proRataDays = annualDays;
  let proRataHours = annualHours;
  const periodDays = daysBetweenInclusive(proRataStart, proRataEnd);
  if (periodDays !== yearLengthDays) {
    const fraction = periodDays / yearLengthDays;
    proRataDays = round2(annualDays * fraction);
    if (annualHours !== null) proRataHours = round2(annualHours * fraction);
  }

  /* -------- Worked example -------- */
  const example = buildRegularExample({
    daysPerWeek,
    annualDays,
    statutoryMinimumDays,
    isPro: periodDays !== yearLengthDays,
    proRataDays,
    periodDays,
    yearLengthDays,
    bankHolidayTreatment: input.bankHolidayTreatment,
    bankHolidaysInPeriod,
  });

  return {
    workerType: input.workerType,
    statutoryMinimumDays,
    annualDays,
    annualHours,
    proRataDays,
    proRataHours,
    proRataDaysRoundedHalf: roundUpHalfDay(proRataDays),
    accruedHours: null,
    bankHolidaysInPeriod,
    isAboveStatutory,
    workedExample: example,
    warnings,
  };
}

function buildRegularExample(args: {
  daysPerWeek: number;
  annualDays: number;
  statutoryMinimumDays: number;
  isPro: boolean;
  proRataDays: number;
  periodDays: number;
  yearLengthDays: number;
  bankHolidayTreatment: BankHolidayTreatment;
  bankHolidaysInPeriod: number;
}): string {
  const parts: string[] = [];
  parts.push(
    `${args.daysPerWeek} days per week × 5.6 weeks (statutory minimum) = ${fmt(
      args.daysPerWeek * STATUTORY_WEEKS,
    )} days per year`,
  );
  if (args.annualDays !== args.statutoryMinimumDays) {
    parts.push(
      `Your contractual annual entitlement is ${fmt(
        args.annualDays,
      )} days, above the statutory minimum.`,
    );
  } else if (args.daysPerWeek * STATUTORY_WEEKS > STATUTORY_DAYS_CAP) {
    parts.push(
      `Statutory entitlement is capped at ${STATUTORY_DAYS_CAP} days, even for workers doing more than 5 days a week.`,
    );
  }
  if (args.isPro) {
    parts.push(
      `Pro-rated for ${args.periodDays} of ${args.yearLengthDays} days: ${fmt(
        args.annualDays,
      )} × (${args.periodDays} ÷ ${args.yearLengthDays}) = ${fmt(args.proRataDays)} days.`,
    );
  }
  if (args.bankHolidayTreatment === "inclusive") {
    parts.push(
      "Your contract treats bank holidays as part of this total — book them as you would any other day off.",
    );
  } else if (args.bankHolidayTreatment === "additional") {
    parts.push(
      `Your contract gives you bank holidays on top of this. ${args.bankHolidaysInPeriod} bank holidays fall in the period.`,
    );
  }
  return parts.join("\n");
}

/* ------------------------------------------------------------------ */
/*  Internal helpers                                                   */
/* ------------------------------------------------------------------ */

function endOfLeaveYear(start: Date): Date {
  // Leave year is one calendar year ending the day before the next start.
  return new Date(
    Date.UTC(start.getUTCFullYear() + 1, start.getUTCMonth(), start.getUTCDate() - 1),
  );
}

function min(a: Date, b: Date): Date {
  return a.getTime() < b.getTime() ? a : b;
}
function max(a: Date, b: Date): Date {
  return a.getTime() > b.getTime() ? a : b;
}
function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
