import type { Metadata } from "next";
import HolidayPayCalculator from "@/components/Calculators/HolidayPayCalculator";
import AdSlot from "@/components/Layout/AdSlot";
import FAQ from "@/components/FAQ";
import LegalNotice from "@/components/Content/LegalNotice";
import { ROLLED_UP_FAQS } from "@/lib/faqs";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Rolled-Up Holiday Pay Calculator | UK 12.07% Uplift",
  description:
    "Calculate rolled-up holiday pay at the statutory 12.07% rate. Lawful for irregular-hours and part-year workers from April 2024.",
  alternates: { canonical: "/rolled-up-holiday-pay" },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Rolled-Up Holiday Pay Calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/rolled-up-holiday-pay`,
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
          Rolled-Up Holiday Pay Calculator
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          Pay the 12.07% uplift on each payslip rather than when holiday is
          taken — lawful for irregular-hours and part-year workers since April
          2024.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-6 sm:px-6">
        <HolidayPayCalculator lockStructure="rolled-up" />
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          When rolled-up pay is lawful
        </h2>
        <p className="mt-3 text-slate-700">
          For most of the last two decades, rolled-up holiday pay was unlawful
          in the UK after the European Court of Justice ruled it could
          discourage workers from taking time off. The 2024 regulations brought
          it back for two specific groups: irregular-hours workers and
          part-year workers. For everyone else, holiday pay must still be paid
          when the holiday is taken.
        </p>
        <p className="mt-3 text-slate-700">
          The 12.07% is added to the basic hourly rate for every hour worked.
          The total pay over a year ends up the same as paying full pay for
          5.6 weeks of leave — it&apos;s just distributed differently.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          What a compliant payslip looks like
        </h2>
        <p className="mt-3 text-slate-700">
          The 12.07% uplift must be itemised separately on the payslip. A
          headline rate that silently bakes it in is not compliant. A minimal
          compliant breakdown might read:
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
          Hours worked        40
          Basic pay (£12.00)  £480.00
          Holiday pay (12.07%) £57.94
          Gross pay           £537.94
        </pre>
        <p className="mt-3 text-slate-700">
          The worker still has the right to take time off and is paid through
          the uplift when they do — no further payment is needed for the leave
          itself.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-6 sm:px-6">
        <FAQ items={ROLLED_UP_FAQS} />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <LegalNotice />
      </section>
    </>
  );
}
