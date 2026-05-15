import type { Metadata } from "next";
import EntitlementCalculator from "@/components/Calculators/EntitlementCalculator";
import AdSlot from "@/components/Layout/AdSlot";
import FAQ from "@/components/FAQ";
import LegalNotice from "@/components/Content/LegalNotice";
import { ACCRUAL_FAQS } from "@/lib/faqs";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Holiday Pay 12.07% Explained | UK Rules and Calculator",
  description:
    "Where the 12.07% holiday pay rate comes from, when it applies, and how to use it. Worked examples for irregular-hours and part-year workers.",
  alternates: { canonical: "/holiday-pay-12-07" },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Holiday Pay 12.07% Calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/holiday-pay-12-07`,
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
          The 12.07% Holiday Pay Rule
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          Why 12.07%, when it applies, and how to use it correctly.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Where 12.07% comes from
        </h2>
        <p className="mt-3 text-slate-700">
          The statutory minimum annual leave in the UK is 5.6 weeks. A working
          year is 52 weeks. So the worker is at work for 52 − 5.6 = 46.4 weeks.
          The ratio of leave to working time is:
        </p>
        <p className="mt-3 rounded-lg bg-slate-100 p-3 text-center font-mono text-base">
          5.6 ÷ 46.4 = 0.1207 = 12.07%
        </p>
        <p className="mt-3 text-slate-700">
          That means for every hour of work, the worker is also accruing 0.1207
          hours of paid leave. Over a full year, the total works out the same
          as 5.6 weeks of leave on the worker&apos;s normal pattern.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-4 sm:px-6">
        <EntitlementCalculator />
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          When it applies
        </h2>
        <p className="mt-3 text-slate-700">
          Since 1 April 2024 the 12.07% method is the lawful way to calculate
          leave accrual for:
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-700">
          <li>
            <strong>Irregular-hours workers</strong> — including most
            zero-hours contracts and casual workers.
          </li>
          <li>
            <strong>Part-year workers</strong> — including term-time-only
            staff in schools, seasonal workers, and Christmas casuals.
          </li>
        </ul>
        <p className="mt-3 text-slate-700">
          It does <em>not</em> apply to regular full-time or part-time
          workers. For them, leave is 5.6 × days-per-week (capped at 28).
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Worked examples
        </h2>
        <div className="mt-3 space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-sm font-semibold text-slate-900">
              Zero-hours worker
            </p>
            <p className="mt-1 text-sm text-slate-700">
              Worked 200 hours so far this leave year. Holiday accrued = 200 ×
              0.1207 = 24.14 hours.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-sm font-semibold text-slate-900">
              Term-time worker (post-2024)
            </p>
            <p className="mt-1 text-sm text-slate-700">
              39 weeks at 25 hours/week = 975 hours worked. Holiday accrued =
              975 × 0.1207 = 117.68 hours.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-sm font-semibold text-slate-900">
              Rolled-up pay on £12/hr
            </p>
            <p className="mt-1 text-sm text-slate-700">
              100 hours × £12 = £1,200 basic pay. Rolled-up holiday pay = £1,200
              × 12.07% = £144.84 (itemised separately on the payslip).
            </p>
          </div>
        </div>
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
