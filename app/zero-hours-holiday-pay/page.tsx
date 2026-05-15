import type { Metadata } from "next";
import EntitlementCalculator from "@/components/Calculators/EntitlementCalculator";
import AdSlot from "@/components/Layout/AdSlot";
import FAQ from "@/components/FAQ";
import LegalNotice from "@/components/Content/LegalNotice";
import { ZERO_HOURS_FAQS } from "@/lib/faqs";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Zero-Hours Holiday Pay Calculator UK",
  description:
    "How holiday pay works on a UK zero-hours contract. Calculate accrual at 12.07% of hours worked, with the option of rolled-up pay post-April 2024.",
  alternates: { canonical: "/zero-hours-holiday-pay" },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Zero-Hours Holiday Pay Calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/zero-hours-holiday-pay`,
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
          Zero-Hours Holiday Pay
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          Zero-hours workers get paid holiday — at 12.07% of hours worked.
          Enter your hours below to see what you&apos;ve accrued.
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
          Are zero-hours workers entitled to paid holiday?
        </h2>
        <p className="mt-3 text-slate-700">
          Yes. A zero-hours contract does not exclude a worker from the Working
          Time Regulations 1998. The contract just means there is no guaranteed
          minimum of hours; the worker is still a worker in law and still
          earns paid annual leave on every hour they work.
        </p>
        <p className="mt-3 text-slate-700">
          Under the rules in force from 1 April 2024, zero-hours workers are
          treated as irregular-hours workers. Leave accrues at 12.07% of hours
          worked. The calculator multiplies your hours by 0.1207 to give you
          the equivalent hours of paid leave.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Two ways to be paid for that holiday
        </h2>
        <p className="mt-3 text-slate-700">
          Your employer can pay you in one of two lawful ways:
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-slate-700">
          <li>
            <strong>When you take the leave.</strong> You book time off, and on
            the payslip covering that week you receive your normal pay rate
            for the hours you would have worked.
          </li>
          <li>
            <strong>Rolled-up pay.</strong> Each payslip already includes a
            12.07% uplift, itemised separately. When you take time off, no
            further payment is made — the holiday pay has already been paid in
            instalments.
          </li>
        </ol>
        <p className="mt-3 text-slate-700">
          Either is legal post-April 2024. The rolled-up uplift must be shown
          as a separate line on the payslip — not silently included in the
          headline rate.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-6 sm:px-6">
        <FAQ items={ZERO_HOURS_FAQS} />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <LegalNotice />
      </section>
    </>
  );
}
