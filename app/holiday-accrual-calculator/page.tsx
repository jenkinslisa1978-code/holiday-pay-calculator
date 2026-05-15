import type { Metadata } from "next";
import EntitlementCalculator from "@/components/Calculators/EntitlementCalculator";
import AdSlot from "@/components/Layout/AdSlot";
import FAQ from "@/components/FAQ";
import LegalNotice from "@/components/Content/LegalNotice";
import { ACCRUAL_FAQS } from "@/lib/faqs";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Holiday Accrual Calculator (12.07%) | UK Irregular Hours",
  description:
    "Calculate UK holiday accrual for irregular-hours and zero-hours workers using the statutory 12.07% rate. Updated for the 2024 regulations.",
  alternates: { canonical: "/holiday-accrual-calculator" },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Holiday Accrual Calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/holiday-accrual-calculator`,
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
          Holiday Accrual Calculator (12.07%)
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          For irregular-hours and part-year workers, paid leave accrues at
          12.07% of hours worked. Enter your hours below to see the balance.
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
          How the 12.07% rate works
        </h2>
        <p className="mt-3 text-slate-700">
          The Working Time Regulations give every UK worker 5.6 weeks of paid
          leave each year. A working year is 52 weeks, but a worker is only
          ever available for 46.4 of them (the other 5.6 are leave). The ratio
          5.6 ÷ 46.4 = 0.1207, or 12.07%.
        </p>
        <p className="mt-3 text-slate-700">
          For workers whose hours genuinely vary week to week — most zero-hours
          workers, casual staff, term-time-only employees — multiplying the
          hours actually worked by 12.07% gives the equivalent hours of paid
          leave. It produces the same total over a full working year as the
          5.6-weeks-per-year rule, just expressed as a running accrual.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          When 12.07% applies
        </h2>
        <p className="mt-3 text-slate-700">
          Since 1 April 2024 the 12.07% accrual method applies to two specific
          worker types:
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-700">
          <li>
            <strong>Irregular-hours workers</strong> — those whose paid hours
            are wholly or mostly variable under their contract. Zero-hours
            contracts almost always fall into this category.
          </li>
          <li>
            <strong>Part-year workers</strong> — those contracted to work only
            part of the year, such as term-time-only staff, summer-season
            workers, and Christmas casuals.
          </li>
        </ul>
        <p className="mt-3 text-slate-700">
          For everyone else — anyone with a regular weekly pattern, whether
          full-time or part-time — entitlement remains 5.6 × days-per-week
          (capped at 28). Don&apos;t apply the 12.07% method to regular
          workers; it&apos;s not lawful.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-6 sm:px-6">
        <FAQ items={ACCRUAL_FAQS} />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <LegalNotice />
      </section>
    </>
  );
}
