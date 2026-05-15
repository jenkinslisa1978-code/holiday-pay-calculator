import type { Metadata } from "next";
import EntitlementCalculator from "@/components/Calculators/EntitlementCalculator";
import AdSlot from "@/components/Layout/AdSlot";
import FAQ from "@/components/FAQ";
import LegalNotice from "@/components/Content/LegalNotice";
import { PRO_RATA_FAQS } from "@/lib/faqs";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pro Rata Holiday Calculator | UK Part-Time Entitlement",
  description:
    "Calculate UK pro rata holiday entitlement for part-time workers and mid-year joiners. Bank holiday treatment for part-timers explained.",
  alternates: { canonical: "/pro-rata-holiday-calculator" },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Pro Rata Holiday Calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/pro-rata-holiday-calculator`,
  offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
};

const COMMON_PATTERNS: { days: number; statutory: number }[] = [
  { days: 1, statutory: 5.6 },
  { days: 2, statutory: 11.2 },
  { days: 2.5, statutory: 14 },
  { days: 3, statutory: 16.8 },
  { days: 3.5, statutory: 19.6 },
  { days: 4, statutory: 22.4 },
  { days: 4.5, statutory: 25.2 },
  { days: 5, statutory: 28 },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_LD) }}
      />
      <section className="mx-auto max-w-3xl px-4 pt-8 pb-4 sm:px-6 sm:pt-12">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Pro Rata Holiday Calculator
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          Part-time workers get a proportionate share of the statutory 5.6
          weeks. The calculator below applies the rule to your specific
          pattern, including mid-year joiners and leavers.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-6 sm:px-6">
        <EntitlementCalculator />
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          The pro rata rule
        </h2>
        <p className="mt-3 text-slate-700">
          Every UK worker is entitled to 5.6 weeks of paid leave a year. A
          part-time worker&apos;s week is just shorter than a full-time
          worker&apos;s week — so they still get 5.6 weeks, with each week
          containing fewer days.
        </p>
        <p className="mt-3 text-slate-700">
          The arithmetic is direct: days worked per week multiplied by 5.6.
          Three days a week gives 16.8 days a year; four days, 22.4. The
          statutory cap of 28 days only applies to workers doing five days or
          more — so the 5.6-week multiplier is a real proportionate calculation
          for everyone below that.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Common part-time patterns
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 bg-white text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">Days per week</th>
                <th className="px-4 py-3 text-right">Statutory minimum (days)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {COMMON_PATTERNS.map((p) => (
                <tr key={p.days}>
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {p.days}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-slate-700">
                    {p.statutory}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Assumes the contract treats bank holidays as inclusive of the
          entitlement. If bank holidays are on top, add them separately for
          each working day the bank holiday falls on.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Bank holidays for part-time workers
        </h2>
        <p className="mt-3 text-slate-700">
          This is where many employers get tripped up. Part-time workers cannot
          be disadvantaged by working a pattern that misses bank holidays. Two
          lawful approaches:
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-slate-700">
          <li>
            <strong>Inclusive.</strong> The 5.6 × days-per-week figure is the
            total. The worker books their leave freely across the year and
            takes time off on bank holidays if they fall on a working day.
          </li>
          <li>
            <strong>Allocated bank holidays + top-up.</strong> The worker takes
            time off on bank holidays that fall on their working days. To
            equalise with a five-day worker who gets all eight, they receive a
            pro-rata top-up for the bank holidays that fall on their non-working
            days.
          </li>
        </ol>
        <p className="mt-3 text-slate-700">
          Either approach is legal. The contract should make clear which one
          applies — silent contracts are a common source of dispute.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-6 sm:px-6">
        <FAQ items={PRO_RATA_FAQS} />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <LegalNotice />
      </section>
    </>
  );
}
