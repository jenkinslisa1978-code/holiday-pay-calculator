import type { Metadata } from "next";
import EntitlementCalculator from "@/components/Calculators/EntitlementCalculator";
import AdSlot from "@/components/Layout/AdSlot";
import FAQ from "@/components/FAQ";
import LegalNotice from "@/components/Content/LegalNotice";
import { LEAVER_FAQS } from "@/lib/faqs";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Holiday Leaver Calculator UK | Final Pay on Leaving",
  description:
    "Calculate holiday accrued versus taken at your leaving date. Work out whether you're owed days in your final pay or owe them back.",
  alternates: { canonical: "/holiday-leaver-calculator" },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Holiday Leaver Calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/holiday-leaver-calculator`,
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
          Holiday Pay Calculator for Leavers
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          Work out your accrued holiday at your leaving date. Enter the
          leaving date in the calculator to get the pro-rata figure.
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
          How leaver holiday pay works
        </h2>
        <p className="mt-3 text-slate-700">
          When you leave a job partway through a leave year, you don&apos;t
          forfeit the holiday you&apos;ve accrued. The calculation has three
          steps:
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-slate-700">
          <li>Work out the full-year entitlement under your contract.</li>
          <li>
            Pro-rate it: full-year × (days worked in leave year ÷ total days in
            leave year).
          </li>
          <li>
            Subtract the days you&apos;ve already taken in this leave year.
            The remainder is paid in your final salary.
          </li>
        </ol>
        <p className="mt-3 text-slate-700">
          The calculator above does step 2 for you. Step 3 is simple
          subtraction.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Worked example
        </h2>
        <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-sm text-slate-700">
            Annual entitlement 28 days, leave year 1 April to 31 March, leaving
            30 September.
          </p>
          <p className="mt-2 text-sm text-slate-700">
            Days worked: 183 (Apr 30 + May 31 + Jun 30 + Jul 31 + Aug 31 + Sep
            30).
          </p>
          <p className="mt-2 text-sm text-slate-700">
            Accrued: 28 × (183 ÷ 365) = 14.04 days. Round up to 14.5 in the
            worker&apos;s favour (or 14 if the contract specifies a different
            rounding).
          </p>
          <p className="mt-2 text-sm text-slate-700">
            If 5 days already taken: owed 14 − 5 = <strong>9 days</strong> in
            final pay.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          If you&apos;ve taken more than you&apos;ve accrued
        </h2>
        <p className="mt-3 text-slate-700">
          The employer can recover the overpayment from your final wages, but
          only if the contract gives them the right to do so. Without a
          contractual clause, they cannot make the deduction.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-6 sm:px-6">
        <FAQ items={LEAVER_FAQS} />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <LegalNotice />
      </section>
    </>
  );
}
