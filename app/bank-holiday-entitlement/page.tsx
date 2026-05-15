import type { Metadata } from "next";
import EntitlementCalculator from "@/components/Calculators/EntitlementCalculator";
import AdSlot from "@/components/Layout/AdSlot";
import FAQ from "@/components/FAQ";
import LegalNotice from "@/components/Content/LegalNotice";
import { BANK_HOLIDAY_FAQS } from "@/lib/faqs";
import { SITE_URL, SISTER_SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Bank Holiday Entitlement UK | Do I Get Paid Bank Holidays?",
  description:
    "UK bank holiday entitlement explained. Whether you're entitled to time off on bank holidays, and what extra pay you might get for working them.",
  alternates: { canonical: "/bank-holiday-entitlement" },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Bank Holiday Entitlement",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/bank-holiday-entitlement`,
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
          UK Bank Holiday Entitlement
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          Bank holidays are not a separate statutory right in the UK — whether
          you get them off depends entirely on your contract.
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
          What the law says (and doesn&apos;t)
        </h2>
        <p className="mt-3 text-slate-700">
          The Working Time Regulations 1998 give every UK worker 5.6 weeks of
          paid leave a year. They say nothing specific about bank holidays.
          That means: bank holidays count toward the 5.6 weeks unless the
          contract says otherwise.
        </p>
        <p className="mt-3 text-slate-700">
          So if your contract says &ldquo;28 days&apos; annual leave, inclusive
          of bank holidays,&rdquo; you have 20 working days you can freely
          book, with the bank holidays effectively pre-booked for you. If it
          says &ldquo;25 days plus bank holidays,&rdquo; the bank holidays are
          on top — your total time off is 33 days a year.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          UK bank holidays by region
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-700">
          <li>
            <strong>England &amp; Wales</strong> — 8 bank holidays: New
            Year&apos;s Day, Good Friday, Easter Monday, early May, spring
            (late May), summer (last Monday August), Christmas Day, Boxing
            Day.
          </li>
          <li>
            <strong>Scotland</strong> — 9: as above but with 2nd January and
            St Andrew&apos;s Day added, no Easter Monday, and the summer bank
            holiday is the first Monday of August.
          </li>
          <li>
            <strong>Northern Ireland</strong> — 10: all the E&amp;W ones plus
            St Patrick&apos;s Day (17 March) and Battle of the Boyne (12
            July).
          </li>
        </ul>
        <p className="mt-3 text-sm text-slate-600">
          For a full breakdown of UK bank holiday dates by year and region see{" "}
          <a
            href={`${SISTER_SITE.url}/bank-holidays`}
            className="text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
            rel="external"
          >
            our sister site
          </a>
          .
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Working on a bank holiday
        </h2>
        <p className="mt-3 text-slate-700">
          If you&apos;re asked to work on a bank holiday, the law does not
          require extra pay. Whether you get time-and-a-half, double time, or
          a day in lieu depends on your contract. Many sectors customarily
          enhance pay (retail, hospitality, healthcare) but it&apos;s
          contractual, not statutory.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-6 sm:px-6">
        <FAQ items={BANK_HOLIDAY_FAQS} />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <LegalNotice />
      </section>
    </>
  );
}
