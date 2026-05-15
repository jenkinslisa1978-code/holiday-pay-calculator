"use client";

import { useMemo, useState } from "react";
import { calculateHolidayPay, type PayStructure } from "@/lib/holidayPay";

const STRUCTURES: { value: PayStructure; label: string; help: string }[] = [
  {
    value: "fixed-salary",
    label: "Fixed salary",
    help: "Same pay each month, no variable elements.",
  },
  {
    value: "fixed-hourly",
    label: "Fixed hourly",
    help: "Hourly rate, same hours each week.",
  },
  {
    value: "variable",
    label: "Variable pay",
    help: "Hours and/or pay vary week to week — use a 52-week average.",
  },
  {
    value: "rolled-up",
    label: "Rolled-up (12.07%)",
    help: "Irregular-hours or part-year workers only.",
  },
];

interface Props {
  /** Lock to a single pay structure (e.g. on the rolled-up landing page). */
  lockStructure?: PayStructure;
}

export default function HolidayPayCalculator({ lockStructure }: Props) {
  const [structure, setStructure] = useState<PayStructure>(
    lockStructure ?? "fixed-salary",
  );
  const [annualSalary, setAnnualSalary] = useState<number>(32000);
  const [hourlyRate, setHourlyRate] = useState<number>(15);
  const [daysOfHoliday, setDaysOfHoliday] = useState<number>(5);
  const [hoursOfHoliday, setHoursOfHoliday] = useState<number>(7.5);
  const [hoursWorked, setHoursWorked] = useState<number>(100);
  const [weeklyAverage, setWeeklyAverage] = useState<number>(480);

  const result = useMemo(() => {
    try {
      const s = lockStructure ?? structure;
      switch (s) {
        case "fixed-salary":
          return calculateHolidayPay({
            payStructure: s,
            annualSalary,
            daysOfHoliday,
          });
        case "fixed-hourly":
          return calculateHolidayPay({
            payStructure: s,
            hourlyRate,
            hoursOfHoliday,
          });
        case "rolled-up":
          return calculateHolidayPay({
            payStructure: s,
            hourlyRate,
            hoursWorked,
          });
        case "variable":
          // Treat the user input as the already-averaged weekly pay over
          // their 52-week reference period (most users won't paste 52
          // numbers into a form). Internally we feed it as a single-week
          // history so the engine uses it directly.
          return calculateHolidayPay({
            payStructure: s,
            weeklyPayHistory: Array(52).fill(weeklyAverage),
            daysOfHoliday,
          });
      }
    } catch (err) {
      return { error: (err as Error).message } as const;
    }
  }, [
    lockStructure,
    structure,
    annualSalary,
    hourlyRate,
    daysOfHoliday,
    hoursOfHoliday,
    hoursWorked,
    weeklyAverage,
  ]);

  const inputBase =
    "block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-900 shadow-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/30";

  const active = lockStructure ?? structure;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      {!lockStructure && (
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium text-slate-700">
            Pay structure
          </legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {STRUCTURES.map((t) => {
              const selected = structure === t.value;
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
                    name="pay-structure"
                    className="sr-only"
                    value={t.value}
                    checked={selected}
                    onChange={() => setStructure(t.value)}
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
      )}

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {active === "fixed-salary" && (
          <>
            <FieldNumber
              id="salary"
              label="Annual salary (£)"
              value={annualSalary}
              onChange={setAnnualSalary}
              base={inputBase}
            />
            <FieldNumber
              id="days-of-holiday"
              label="Days of holiday to be paid"
              value={daysOfHoliday}
              onChange={setDaysOfHoliday}
              base={inputBase}
              step={0.5}
            />
          </>
        )}
        {active === "fixed-hourly" && (
          <>
            <FieldNumber
              id="hourly"
              label="Hourly rate (£)"
              value={hourlyRate}
              onChange={setHourlyRate}
              base={inputBase}
              step={0.01}
            />
            <FieldNumber
              id="hours-of-holiday"
              label="Hours of holiday to be paid"
              value={hoursOfHoliday}
              onChange={setHoursOfHoliday}
              base={inputBase}
              step={0.25}
            />
          </>
        )}
        {active === "rolled-up" && (
          <>
            <FieldNumber
              id="hourly-rolled"
              label="Hourly rate (£)"
              value={hourlyRate}
              onChange={setHourlyRate}
              base={inputBase}
              step={0.01}
            />
            <FieldNumber
              id="hours-worked"
              label="Hours worked in the pay period"
              value={hoursWorked}
              onChange={setHoursWorked}
              base={inputBase}
              step={0.25}
            />
          </>
        )}
        {active === "variable" && (
          <>
            <FieldNumber
              id="weekly-average"
              label="Average weekly pay over last 52 paid weeks (£)"
              value={weeklyAverage}
              onChange={setWeeklyAverage}
              base={inputBase}
            />
            <FieldNumber
              id="days-of-holiday-var"
              label="Days of holiday to be paid"
              value={daysOfHoliday}
              onChange={setDaysOfHoliday}
              base={inputBase}
              step={0.5}
            />
          </>
        )}
      </div>

      <div
        aria-live="polite"
        aria-atomic="true"
        className="mt-6 rounded-xl bg-emerald-50/60 p-5"
      >
        {!result ? null : "error" in result ? (
          <p className="text-sm text-rose-700">{result.error}</p>
        ) : (
          <>
            <p className="text-xs font-medium uppercase tracking-wide text-emerald-900">
              Holiday pay due
            </p>
            <p className="mt-1 text-3xl font-bold text-emerald-900 sm:text-4xl">
              £{result.holidayPay.toFixed(2)}
            </p>
            {result.dailyRate !== null && (
              <p className="mt-1 text-sm text-emerald-900/80">
                Daily rate: £{result.dailyRate.toFixed(2)}
                {result.weeklyRate !== null && (
                  <> · Weekly rate: £{result.weeklyRate.toFixed(2)}</>
                )}
              </p>
            )}
            <p className="mt-3 whitespace-pre-wrap rounded-lg bg-white p-3 text-xs leading-relaxed text-slate-700">
              {result.workedExample}
            </p>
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

function FieldNumber({
  id,
  label,
  value,
  onChange,
  base,
  step = 1,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (n: number) => void;
  base: string;
  step?: number;
}) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={base}
      />
    </div>
  );
}
