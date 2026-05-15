import type { Metadata } from "next";
import EntitlementCalculator from "@/components/Calculators/EntitlementCalculator";
import AdSlot from "@/components/Layout/AdSlot";
import FAQ from "@/components/FAQ";
import LegalNotice from "@/components/Content/LegalNotice";
import { ACCRUAL_FAQS } from "@/lib/faqs";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Irregular Hours Holiday Pay UK | 12.07% Accrual",
  description:
    "How holiday pay works for irregular-hours workers in the UK. Accrual at 12.07% of hours worked, optional rolled-up payment from April 2024.",
  alternates: { canonical: "/irregular-hours-holiday-pay" },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Irregular Hours Holiday Pay",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/irregular-hours-holiday-pay`,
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
          Irregular Hours Holiday Pay
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          For workers whose hours vary week to week, paid leave accrues at the
          statutory 12.07% rate on every hour worked.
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
          Who counts as irregular-hours
        </h2>
        <p className="mt-3 text-slate-700">
          Under the 2024 regulations, an irregular-hours worker is someone
          whose paid hours under their contract are &ldquo;wholly or mostly
          variable&rdquo; from one pay period to the next. That covers the
          large majority of zero-hours contracts, casual workers, bank
          workers, and agency staff with no guaranteed minimum.
        </p>
        <p className="mt-3 text-slate-700">
          Borderline cases (workers with a contractual minimum but lots of
          additional variable hours on top, for example) are awkward in
          practice and may benefit from legal advice. The safer default is to
          treat anyone with a fixed weekly pattern as regular and apply
          12.07% only where the pattern is genuinely unpredictable.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Two ways the holiday pay can land
        </h2>
        <p className="mt-3 text-slate-700">
          Once the accrual rate is established, payment of the holiday can be
          structured in two lawful ways:
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-slate-700">
          <li>
            <strong>Pay on taking leave.</strong> Worker accumulates a running
            balance of hours; when they take time off, they are paid the
            equivalent hours at their normal rate.
          </li>
          <li>
            <strong>Rolled-up pay.</strong> 12.07% of basic pay is added to
            each payslip and itemised separately. The worker still takes time
            off but no further payment is made.
          </li>
        </ol>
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
