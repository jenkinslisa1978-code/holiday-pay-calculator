import type { Metadata } from "next";
import HolidayPayCalculator from "@/components/Calculators/HolidayPayCalculator";
import AdSlot from "@/components/Layout/AdSlot";
import FAQ from "@/components/FAQ";
import LegalNotice from "@/components/Content/LegalNotice";
import { PAY_FAQS } from "@/lib/faqs";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "UK Holiday Pay Calculator | Salary, Hourly & Variable Pay",
  description:
    "Calculate UK holiday pay for fixed salary, fixed hourly, variable pay (52-week reference period), and rolled-up holiday pay arrangements.",
  alternates: { canonical: "/holiday-pay-calculator" },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: `${SITE_NAME} — Holiday Pay`,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/holiday-pay-calculator`,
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
          UK Holiday Pay Calculator
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          Work out the holiday pay due to any UK worker — salary, hourly,
          variable, or rolled-up — under the rules in force from April 2024.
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
          How holiday pay is calculated
        </h2>
        <div className="mt-4 space-y-3 text-slate-700">
          <p>
            <strong>Fixed salary.</strong> A salaried worker simply continues to
            be paid their normal monthly amount while on holiday. The day rate
            is conventionally the annual salary divided by 260 paid days
            (52 weeks × 5 days), though this varies if the contract names a
            different paid-day count.
          </p>
          <p>
            <strong>Fixed hourly.</strong> Holiday pay equals the hours of
            holiday taken multiplied by the contractual hourly rate. Nothing
            complicated — this is the straightforward case.
          </p>
          <p>
            <strong>Variable pay.</strong> When pay varies week to week (because
            of fluctuating hours, overtime, commission, or shift premiums),
            holiday pay is based on the average weekly pay over a 52-week
            reference period of paid weeks. Weeks with no pay are skipped, and
            the lookback can extend up to 104 weeks to find the 52 paid weeks.
            The average then sets the weekly holiday rate.
          </p>
          <p>
            <strong>Rolled-up holiday pay.</strong> Lawful for irregular-hours
            and part-year workers only (post-April 2024). The 12.07% uplift is
            added to each payslip and itemised separately. The worker still
            takes time off, but the pay has already been received in instalments.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          What pay must be included
        </h2>
        <p className="mt-3 text-slate-700">
          Holiday pay is not just basic pay. The Working Time Regulations and
          the case law that interprets them require that holiday pay reflect
          &ldquo;normal remuneration&rdquo; — what the worker would have earned
          if they were at work.
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-700">
          <li>Basic pay.</li>
          <li>Regular overtime — both compulsory and voluntary.</li>
          <li>Commission tied to performance.</li>
          <li>Performance bonuses (where regular and predictable).</li>
          <li>Travel time payments.</li>
          <li>On-call and standby payments.</li>
        </ul>
        <p className="mt-3 text-slate-700">
          Excluded: one-off discretionary bonuses, expense reimbursements, and
          tips and gratuities (unless contractually due).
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
