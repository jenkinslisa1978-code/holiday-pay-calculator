import type { Metadata } from "next";
import EntitlementCalculator from "@/components/Calculators/EntitlementCalculator";
import AdSlot from "@/components/Layout/AdSlot";
import FAQ from "@/components/FAQ";
import LegalNotice from "@/components/Content/LegalNotice";
import { JOINER_FAQS } from "@/lib/faqs";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Holiday Joiner Calculator UK | First-Year Pro-Rata",
  description:
    "Calculate your first-year holiday entitlement as a UK mid-year joiner. Pro-rata of the annual figure based on the date you started.",
  alternates: { canonical: "/holiday-joiner-calculator" },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Holiday Joiner Calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/holiday-joiner-calculator`,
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
          Holiday Pay Calculator for New Joiners
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          Started mid-year? Your first leave year&apos;s entitlement is
          pro-rated. Enter your joining date below to see the figure.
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
          How it&apos;s calculated
        </h2>
        <p className="mt-3 text-slate-700">
          For new joiners, the entitlement in your first year is your
          contractual annual figure multiplied by the proportion of the leave
          year you&apos;ll work. So if you start halfway through, you get
          roughly half the annual entitlement.
        </p>
        <p className="mt-3 text-slate-700">
          ACAS recommend rounding up to the nearest half-day in the
          worker&apos;s favour to avoid disputes. Some contracts specify
          different rounding (nearest whole day, or to two decimal places) —
          read the leave clause carefully.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Worked example
        </h2>
        <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-sm text-slate-700">
            Annual entitlement 28 days, leave year 1 April to 31 March, joining
            1 October.
          </p>
          <p className="mt-2 text-sm text-slate-700">
            Days remaining in leave year: 182 (Oct 31 + Nov 30 + Dec 31 + Jan
            31 + Feb 28 + Mar 31).
          </p>
          <p className="mt-2 text-sm text-slate-700">
            Pro rata: 28 × (182 ÷ 365) = 13.96 days. Rounded up to{" "}
            <strong>14 days</strong> in the worker&apos;s favour.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Probation and leave
        </h2>
        <p className="mt-3 text-slate-700">
          Some employers restrict when leave can be taken during a probation
          period. Restrictions on <em>when</em> are negotiable; the days
          themselves are statutory and cannot be reduced. If your contract
          says you can&apos;t take holiday in the first three months, you
          still accrue it — and can take it after probation ends.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-6 sm:px-6">
        <FAQ items={JOINER_FAQS} />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <LegalNotice />
      </section>
    </>
  );
}
