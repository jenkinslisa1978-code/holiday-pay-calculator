import type { Metadata } from "next";
import HolidayPayCalculator from "@/components/Calculators/HolidayPayCalculator";
import AdSlot from "@/components/Layout/AdSlot";
import FAQ from "@/components/FAQ";
import LegalNotice from "@/components/Content/LegalNotice";
import { PAY_FAQS } from "@/lib/faqs";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "How to Calculate Holiday Pay UK | Step by Step",
  description:
    "Step-by-step guide to calculating UK holiday pay for fixed salary, fixed hourly, variable pay (52-week reference), and rolled-up arrangements.",
  alternates: { canonical: "/how-to-calculate-holiday-pay" },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "How to Calculate Holiday Pay",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/how-to-calculate-holiday-pay`,
  offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_LD) }}
      />
      <section className="mx-auto max-w-3xl px-4 pt-8 pb-4 sm:px-6 sm:pt-12">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          How to Calculate Holiday Pay (UK)
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          The right calculation depends on how the worker is paid. Four
          patterns cover almost every case.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-6 sm:px-6">
        <HolidayPayCalculator />
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Step 1 — identify the pay structure
        </h2>
        <p className="mt-3 text-slate-700">
          The first decision is which of these four buckets the worker falls
          into:
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-700">
          <li>
            <strong>Fixed salary.</strong> Same monthly amount, no variable
            elements.
          </li>
          <li>
            <strong>Fixed hourly.</strong> Hourly rate, same hours each week.
          </li>
          <li>
            <strong>Variable pay.</strong> Hours or pay vary week to week. Use
            the 52-week reference period.
          </li>
          <li>
            <strong>Rolled-up.</strong> Irregular or part-year worker on the
            12.07% uplift system.
          </li>
        </ul>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Step 2 — apply the right formula
        </h2>
        <div className="mt-3 space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-sm font-semibold text-slate-900">
              Fixed salary
            </p>
            <p className="mt-1 text-sm text-slate-700">
              Day rate = annual salary ÷ 260 paid days. Holiday pay = day rate
              × days of holiday. Or simply continue paying the normal monthly
              salary.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-sm font-semibold text-slate-900">
              Fixed hourly
            </p>
            <p className="mt-1 text-sm text-slate-700">
              Holiday pay = hourly rate × hours of holiday. The rate must
              include any regular elements (shift premiums, regular overtime)
              that form part of normal pay.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-sm font-semibold text-slate-900">
              Variable pay
            </p>
            <p className="mt-1 text-sm text-slate-700">
              Take the average weekly pay over the last 52 paid weeks (skipping
              zero-pay weeks, looking back up to 104 weeks). Multiply by the
              number of weeks of holiday — or divide by typical days/week for
              a daily rate.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-sm font-semibold text-slate-900">
              Rolled-up (12.07%)
            </p>
            <p className="mt-1 text-sm text-slate-700">
              Each payslip adds 12.07% to the basic pay, itemised separately.
              No further payment is needed when the worker takes time off.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Step 3 — include the right elements of pay
        </h2>
        <p className="mt-3 text-slate-700">
          Holiday pay must reflect &ldquo;normal remuneration&rdquo; — what the
          worker would have earned at work. Include basic pay, regular
          overtime (both compulsory and voluntary), commission tied to
          performance, regular bonuses, travel time, and on-call payments.
          Exclude one-off discretionary bonuses and expense reimbursements.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-6 sm:px-6">
        <FAQ items={PAY_FAQS} />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <LegalNotice />
      </section>
    </>
  );
}
