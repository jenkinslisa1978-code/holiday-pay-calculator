import type { Metadata } from "next";
import EntitlementCalculator from "@/components/Calculators/EntitlementCalculator";
import AdSlot from "@/components/Layout/AdSlot";
import FAQ from "@/components/FAQ";
import LegalNotice from "@/components/Content/LegalNotice";
import { PRO_RATA_FAQS } from "@/lib/faqs";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Holiday Entitlement for Part-Time Workers UK",
  description:
    "How UK holiday entitlement is calculated for part-time workers. Pro rata of 5.6 weeks, plus rules on bank holidays for part-timers.",
  alternates: { canonical: "/holiday-entitlement-part-time" },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Part-Time Holiday Entitlement Calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/holiday-entitlement-part-time`,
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
          Part-Time Holiday Entitlement
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          Part-time workers receive a pro-rata share of the statutory 5.6
          weeks. The calculator below applies the rule for any pattern.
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
          The basic rule
        </h2>
        <p className="mt-3 text-slate-700">
          Part-time workers in the UK get the same 5.6 weeks of paid leave a
          year as full-time workers — but a part-time week is shorter. So a
          three-day-a-week worker gets 5.6 × 3 = 16.8 days, a four-day worker
          gets 22.4, and a five-day worker gets the full 28.
        </p>
        <p className="mt-3 text-slate-700">
          The statutory cap of 28 days applies only to workers doing five days
          a week or more. Below that, the multiplier is the real entitlement.
          Your contract can give you more than this, but it cannot give you
          less.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Bank holidays — the tricky bit
        </h2>
        <p className="mt-3 text-slate-700">
          The Part-Time Workers Regulations 2000 say a part-timer cannot be
          treated less favourably than a comparable full-timer. For bank
          holidays, that means the eight UK bank holidays (more in Scotland
          and Northern Ireland) cannot all silently land on a non-working day
          and disappear.
        </p>
        <p className="mt-3 text-slate-700">
          Two approaches are commonly used and both are lawful:
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-700">
          <li>
            Bank holidays are <strong>included</strong> in the pro-rata
            entitlement, leaving the part-timer free to book leave on any day.
          </li>
          <li>
            Bank holidays are <strong>allocated</strong> when they fall on a
            working day, plus a pro-rata top-up for bank holidays that fall on
            non-working days.
          </li>
        </ul>
        <p className="mt-3 text-slate-700">
          The contract should make clear which one applies. If it&apos;s
          silent, ACAS recommend the inclusive approach by default.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-6 sm:px-6">
        <FAQ items={PRO_RATA_FAQS} />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <LegalNotice />
      </section>
    </>
  );
}
