"use client";

import { useMemo, useState } from "react";
import {
  calculateEntitlement,
  type BankHolidayTreatment,
  type WorkerType,
} from "@/lib/holidayEntitlement";
import { REGIONS, REGION_LABEL, type Region } from "@/lib/bankHolidays";

const WORKER_TYPES: { value: WorkerType; label: string; help: string }[] = [
  {
    value: "regular-full-time",
    label: "Regular full-time",
    help: "Same hours every week, usually 5 days.",
  },
  {
    value: "regular-part-time",
    label: "Regular part-time",
    help: "Same hours every week, fewer than 5 days.",
  },
  {
    value: "irregular-hours",
    label: "Irregular / zero-hours",
    help: "Hours vary week to week.",
  },
  {
    value: "part-year",
    label: "Part-year (e.g. term-time)",
    help: "Contracted to work only part of the year.",
  },
];

const TREATMENTS: { value: BankHolidayTreatment; label: string }[] = [
  { value: "inclusive", label: "Inclusive of bank holidays" },
  { value: "additional", label: "Plus bank holidays on top" },
];

export default function EntitlementCalculator() {
  const [workerType, setWorkerType] = useState<WorkerType>("regular-full-time");
  const [daysPerWeek, setDaysPerWeek] = useState<number>(5);
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(37.5);
  const [hoursWorked, setHoursWorked] = useState<number>(100);
  const [treatment, setTreatment] = useState<BankHolidayTreatment>("inclusive");
  const [region, setRegion] = useState<Region>("england-and-wales");
  const [contractualDays, setContractualDays] = useState<string>("");
  const [joiningDate, setJoiningDate] = useState<string>("");
  const [leavingDate, setLeavingDate] = useState<string>("");
  const [leaveYearStart, setLeaveYearStart] = useState<string>("");

  const isRegular =
    workerType === "regular-full-time" || workerType === "regular-part-time";

  const result = useMemo(() => {
    try {
      return calculateEntitlement({
        workerType,
        daysPerWeek: isRegular ? daysPerWeek : undefined,
        hoursPerWeek: isRegular ? hoursPerWeek : undefined,
        hoursWorked: !isRegular ? hoursWorked : undefined,
        contractualDays:
          contractualDays.trim() !== "" ? Number(contractualDays) : undefined,
        bankHolidayTreatment: treatment,
        region,
        leaveYearStart: leaveYearStart ? new Date(leaveYearStart) : undefined,
        joiningDate: joiningDate ? new Date(joiningDate) : undefined,
        leavingDate: leavingDate ? new Date(leavingDate) : undefined,
      });
    } catch (err) {
      return { error: (err as Error).message } as const;
    }
  }, [
    workerType,
    isRegular,
    daysPerWeek,
    hoursPerWeek,
    hoursWorked,
    treatment,
    region,
    contractualDays,
    leaveYearStart,
    joiningDate,
    leavingDate,
  ]);

  const inputBase =
    "block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-900 shadow-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/30";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      {/* Worker type selector — the most important input */}
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium text-slate-700">
          What type of worker are you?
        </legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {WORKER_TYPES.map((t) => {
            const selected = workerType === t.value;
            return (
              <label
                key={t.value}
                className={`cursor-pointer rounded-xl border p-3 text-sm transition ${
                  selected
                    ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                <input
                  type="radio"
                  name="worker-type"
                  className="sr-only"
                  value={t.value}
                  checked={selected}
                  onChange={() => setWorkerType(t.value)}
                />
                <span className="block font-medium">{t.label}</span>
                <span className="mt-0.5 block text-xs text-slate-500">
                  {t.help}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Conditional inputs by worker type */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {isRegular ? (
          <>
            <div className="space-y-1">
              <label
                htmlFor="days-per-week"
                className="text-sm font-medium text-slate-700"
              >
                Days worked per week
              </label>
              <input
                id="days-per-week"
                type="number"
                inputMode="decimal"
                min={1}
                max={7}
                step={0.5}
                value={daysPerWeek}
                onChange={(e) => setDaysPerWeek(Number(e.target.value))}
                className={inputBase}
              />
            </div>
            <div className="space-y-1">
              <label
                htmlFor="hours-per-week"
                className="text-sm font-medium text-slate-700"
              >
                Hours per week <span className="text-slate-400">(optional)</span>
              </label>
              <input
                id="hours-per-week"
                type="number"
                inputMode="decimal"
                min={1}
                step={0.5}
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                className={inputBase}
              />
            </div>
          </>
        ) : (
          <div className="space-y-1 sm:col-span-2">
            <label
              htmlFor="hours-worked"
              className="text-sm font-medium text-slate-700"
            >
              Hours worked this leave year
            </label>
            <input
              id="hours-worked"
              type="number"
              inputMode="decimal"
              min={0}
              step={0.25}
              value={hoursWorked}
              onChange={(e) => setHoursWorked(Number(e.target.value))}
              className={inputBase}
            />
            <p className="text-xs text-slate-500">
              We&apos;ll multiply by 12.07% to get the hours of paid leave you&apos;ve
              accrued so far.
            </p>
          </div>
        )}
      </div>

      {/* Bank holiday treatment + region */}
      {isRegular && (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label
              htmlFor="treatment"
              className="text-sm font-medium text-slate-700"
            >
              Your contract treats bank holidays as…
            </label>
            <select
              id="treatment"
              value={treatment}
              onChange={(e) =>
                setTreatment(e.target.value as BankHolidayTreatment)
              }
              className={inputBase}
            >
              {TREATMENTS.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label
              htmlFor="region"
              className="text-sm font-medium text-slate-700"
            >
              Region
            </label>
            <select
              id="region"
              value={region}
              onChange={(e) => setRegion(e.target.value as Region)}
              className={inputBase}
            >
              {REGIONS.map((r) => (
                <option key={r} value={r}>
                  {REGION_LABEL[r]}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Optional advanced inputs */}
      {isRegular && (
        <details className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
          <summary className="cursor-pointer font-medium text-slate-700">
            Mid-year joiner, leaver, or above-statutory entitlement
          </summary>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <label
                htmlFor="contractual"
                className="text-sm font-medium text-slate-700"
              >
                Contractual days/year <span className="text-slate-400">(above 28)</span>
              </label>
              <input
                id="contractual"
                type="number"
                inputMode="decimal"
                min={0}
                step={0.5}
                value={contractualDays}
                onChange={(e) => setContractualDays(e.target.value)}
                placeholder="e.g. 33"
                className={inputBase}
              />
            </div>
            <div className="space-y-1">
              <label
                htmlFor="leave-year-start"
                className="text-sm font-medium text-slate-700"
              >
                Leave year start
              </label>
              <input
                id="leave-year-start"
                type="date"
                value={leaveYearStart}
                onChange={(e) => setLeaveYearStart(e.target.value)}
                className={inputBase}
              />
            </div>
            <div className="space-y-1">
              <label
                htmlFor="joining-date"
                className="text-sm font-medium text-slate-700"
              >
                Joining date <span className="text-slate-400">(mid-year only)</span>
              </label>
              <input
                id="joining-date"
                type="date"
                value={joiningDate}
                onChange={(e) => setJoiningDate(e.target.value)}
                className={inputBase}
              />
            </div>
            <div className="space-y-1">
              <label
                htmlFor="leaving-date"
                className="text-sm font-medium text-slate-700"
              >
                Leaving date <span className="text-slate-400">(mid-year only)</span>
              </label>
              <input
                id="leaving-date"
                type="date"
                value={leavingDate}
                onChange={(e) => setLeavingDate(e.target.value)}
                className={inputBase}
              />
            </div>
          </div>
        </details>
      )}

      {/* Result */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="mt-6 rounded-xl bg-emerald-50/60 p-5"
      >
        {"error" in result ? (
          <p className="text-sm text-rose-700">{result.error}</p>
        ) : (
          <>
            <p className="text-xs font-medium uppercase tracking-wide text-emerald-900">
              Your entitlement
            </p>
            {result.accruedHours !== null ? (
              <>
                <p className="mt-1 text-3xl font-bold text-emerald-900 sm:text-4xl">
                  {result.accruedHours} hours
                </p>
                <p className="mt-1 text-sm text-emerald-900/80">
                  Accrued so far this leave year.
                </p>
              </>
            ) : (
              <>
                <p className="mt-1 text-3xl font-bold text-emerald-900 sm:text-4xl">
                  {result.proRataDays} days
                  {result.annualHours !== null && (
                    <span className="ml-2 text-base font-normal text-emerald-900/70">
                      ({result.proRataHours} hours)
                    </span>
                  )}
                </p>
                <p className="mt-1 text-sm text-emerald-900/80">
                  {result.proRataDays !== result.annualDays
                    ? `Pro-rated from your ${result.annualDays}-day annual entitlement.`
                    : `Annual entitlement. Statutory minimum is ${result.statutoryMinimumDays} days.`}
                </p>
              </>
            )}
            <pre className="mt-4 whitespace-pre-wrap rounded-lg bg-white p-3 text-xs leading-relaxed text-slate-700">
              {result.workedExample}
            </pre>
            {result.warnings.length > 0 && (
              <ul className="mt-3 space-y-1 text-xs text-amber-900">
                {result.warnings.map((w, i) => (
                  <li key={i} className="flex gap-2">
                    <span aria-hidden>⚠</span>
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </div>
  );
}
