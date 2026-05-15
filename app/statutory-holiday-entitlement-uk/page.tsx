import type { Metadata } from "next";
import EntitlementCalculator from "@/components/Calculators/EntitlementCalculator";
import AdSlot from "@/components/Layout/AdSlot";
import FAQ from "@/components/FAQ";
import LegalNotice from "@/components/Content/LegalNotice";
import { STATUTORY_FAQS } from "@/lib/faqs";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Statutory Holiday Entitlement UK | 5.6 Weeks Explained",
  description:
    "UK statutory minimum holiday entitlement: 5.6 weeks a year, capped at 28 days. How the rules work for full-time, part-time, and irregular workers.",
  alternates: { canonical: "/statutory-holiday-entitlement-uk" },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "UK Statutory Holiday Entitlement",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/statutory-holiday-entitlement-uk`,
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
          UK Statutory Holiday Entitlement
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          5.6 weeks of paid leave per year — capped at 28 days. The starting
          point for every UK worker&apos;s entitlement.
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
          The Working Time Regulations 1998 in plain English
        </h2>
        <p className="mt-3 text-slate-700">
          The Working Time Regulations 1998 (as amended) require every UK
          worker to receive at least 5.6 weeks of paid annual leave each leave
          year. Four of those weeks come from EU law retained in UK law after
          Brexit; the additional 1.6 weeks are a UK addition.
        </p>
        <p className="mt-3 text-slate-700">
          For someone working five days a week, that adds up to 28 days. The
          cap means that workers doing six days a week don&apos;t automatically
          get 33.6 days as a right — though their employer can offer more, and
          many do.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          How the statutory minimum applies
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
          <li>
            <strong>Regular workers</strong> — entitlement is days-per-week ×
            5.6, capped at 28 days. Full-time at 5 days/week gets exactly 28;
            a part-timer at 3 days/week gets 16.8.
          </li>
          <li>
            <strong>Irregular-hours and part-year workers</strong> — entitlement
            accrues at 12.07% of hours worked (since April 2024). The 5.6
            weeks come out by maths if hours over the year are constant.
          </li>
          <li>
            <strong>Bank holidays</strong> — not a separate statutory right.
            They may or may not count toward the 5.6 weeks depending on the
            contract.
          </li>
        </ul>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          What contracts can and cannot do
        </h2>
        <p className="mt-3 text-slate-700">
          An employment contract can give you <em>more</em> than 5.6 weeks but
          cannot give you less. It also cannot include rolled-up holiday pay
          for regular workers, cannot pay you in lieu of statutory annual leave
          while still employed (though it can in the final pay on leaving), and
          cannot deduct holiday entitlement to penalise sick leave.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-6 sm:px-6">
        <FAQ items={STATUTORY_FAQS} />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <LegalNotice />
      </section>
    </>
  );
}
