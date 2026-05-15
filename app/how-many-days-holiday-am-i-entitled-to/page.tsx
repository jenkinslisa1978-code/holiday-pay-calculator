import type { Metadata } from "next";
import EntitlementCalculator from "@/components/Calculators/EntitlementCalculator";
import AdSlot from "@/components/Layout/AdSlot";
import FAQ from "@/components/FAQ";
import LegalNotice from "@/components/Content/LegalNotice";
import { HOW_MANY_FAQS } from "@/lib/faqs";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "How Many Days Holiday Am I Entitled To? | UK Rules",
  description:
    "Quick answer to how many days of paid holiday you're entitled to in the UK. Statutory minimum, part-time pro rata, and how bank holidays count.",
  alternates: { canonical: "/how-many-days-holiday-am-i-entitled-to" },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "How Many Days Holiday Am I Entitled To",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/how-many-days-holiday-am-i-entitled-to`,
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
          How many days of holiday am I entitled to?
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          In short: 5.6 weeks of paid leave a year — 28 days if you work five
          days a week. Below is the precise answer for your pattern.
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
          The two-minute answer
        </h2>
        <p className="mt-3 text-slate-700">
          UK statutory minimum: <strong>5.6 weeks of paid annual leave</strong>.
          For a five-day-a-week worker that&apos;s 28 days; below five days,
          multiply days-per-week by 5.6 (so three days a week = 16.8 days). The
          statutory cap of 28 days applies regardless of contract — workers
          doing six days a week don&apos;t automatically get more.
        </p>
        <p className="mt-3 text-slate-700">
          Whether bank holidays count <em>toward</em> those days or are on
          <em> top </em>depends entirely on your contract. Read the leave clause
          carefully. &ldquo;Inclusive of bank holidays&rdquo; usually means 20
          working days plus the 8 UK bank holidays; &ldquo;plus bank
          holidays&rdquo; means 28 working days plus the bank holidays.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Joined or leaving mid-year?
        </h2>
        <p className="mt-3 text-slate-700">
          The calculator handles this. Open the &ldquo;Mid-year joiner,
          leaver, or above-statutory entitlement&rdquo; panel and enter your
          start or end date along with the leave year start (often 1 April or 1
          January). The pro-rata calculation is the proportion of the leave
          year you&apos;re actually employed.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-6 sm:px-6">
        <FAQ items={HOW_MANY_FAQS} />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <LegalNotice />
      </section>
    </>
  );
}
