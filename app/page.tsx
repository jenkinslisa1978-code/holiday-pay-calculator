import type { Metadata } from "next";
import Link from "next/link";
import EntitlementCalculator from "@/components/Calculators/EntitlementCalculator";
import AdSlot from "@/components/Layout/AdSlot";
import FAQ from "@/components/FAQ";
import LegalNotice from "@/components/Content/LegalNotice";
import { HOMEPAGE_FAQS } from "@/lib/faqs";
import { SITE_NAME, SITE_URL, SISTER_SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "UK Holiday Entitlement Calculator | Updated for 2024 Regulations",
  description:
    "Calculate your UK holiday entitlement instantly. Covers full-time, part-time, zero-hours, and part-year workers under the Working Time Regulations as amended in April 2024.",
  alternates: { canonical: "/" },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: SITE_NAME,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: SITE_URL,
  offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_LD) }}
      />
      <section className="mx-auto max-w-3xl px-4 pt-8 pb-4 sm:px-6 sm:pt-12">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          UK Holiday Entitlement Calculator
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          Work out your statutory and contractual paid leave under the Working
          Time Regulations 1998, as amended for leave years starting on or after
          1 April 2024.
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
          How holiday entitlement works in the UK
        </h2>
        <div className="mt-4 space-y-3 text-slate-700">
          <p>
            Every worker in the UK is entitled to at least 5.6 weeks of paid
            annual leave under the Working Time Regulations 1998. For a worker
            doing five days a week, that translates to 28 days a year — the
            statutory cap. The 5.6-week minimum applies regardless of whether
            the contract treats bank holidays as part of, or on top of, that
            allowance.
          </p>
          <p>
            What changed in April 2024 is the way irregular-hours and part-year
            workers accrue leave. The new regulations apply a flat 12.07% rate
            of accrual on hours worked — replacing the older Harpur Trust v
            Brazel position that had given term-time-only staff the full 5.6
            weeks regardless of weeks worked. The 12.07% is the simple ratio of
            statutory leave to working time in a year (5.6 ÷ 46.4 = 0.1207).
          </p>
          <p>
            This calculator handles all four worker types — regular full-time,
            regular part-time, irregular hours (including zero-hours), and
            part-year (including term-time-only) — and gives you a worked
            example showing how the figure was reached.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            What changed in April 2024
          </p>
          <h3 className="mt-1 text-xl font-semibold text-slate-900">
            The Working Time Regulations were rewired
          </h3>
          <p className="mt-2 text-slate-700">
            Three big changes apply to leave years starting on or after 1 April
            2024:
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
            <li>
              Irregular-hours and part-year workers now accrue leave at 12.07%
              of hours worked.
            </li>
            <li>
              Rolled-up holiday pay is lawful again — but only for those two
              worker types, and only with proper payslip itemisation.
            </li>
            <li>
              Variable-pay workers must have holiday pay calculated using a
              52-week reference period of paid weeks (looking back up to 104
              weeks to find them).
            </li>
          </ul>
          <p className="mt-3 text-sm">
            <Link
              href="/working-time-regulations-2024"
              className="font-medium text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
            >
              Read the full 2024 guide →
            </Link>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Specialised calculators
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <CalcCard
            href="/holiday-pay-calculator"
            title="Holiday pay"
            body="Fixed salary, fixed hourly, variable pay, or rolled-up — the right calculation for each pay structure."
          />
          <CalcCard
            href="/pro-rata-holiday-calculator"
            title="Pro rata holiday"
            body="Part-time workers and mid-year joiners. Bank holiday treatment for part-timers explained."
          />
          <CalcCard
            href="/holiday-accrual-calculator"
            title="Accrual (12.07%)"
            body="Running balance for irregular-hours workers. Hours worked → hours accrued."
          />
          <CalcCard
            href="/rolled-up-holiday-pay"
            title="Rolled-up pay"
            body="When the 12.07% uplift is lawful, and how to itemise it on a payslip."
          />
          <CalcCard
            href="/holiday-leaver-calculator"
            title="Final pay (leaver)"
            body="Holiday accrued vs taken at the leaving date — owed to or owed by the employer."
          />
          <CalcCard
            href="/holiday-joiner-calculator"
            title="First-year pro rata (joiner)"
            body="How much leave a new starter is entitled to in their first part-year."
          />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Who this is for
        </h2>
        <div className="mt-4 space-y-3 text-slate-700">
          <p>
            <strong>HR managers and payroll teams</strong> — work out exactly
            what each worker is entitled to under their contract and the post-2024
            rules. The calculator handles the awkward cases (mid-year joiners
            and leavers, term-time-only staff, zero-hours contracts) without
            spreadsheets.
          </p>
          <p>
            <strong>Employees and contractors</strong> — check that your
            employer is giving you what you&apos;re entitled to. The worked
            example is the bit to bring into a conversation with HR or your
            union rep.
          </p>
          <p>
            <strong>Small employers</strong> — get a defensible answer fast,
            then read the linked ACAS guidance to confirm. This site is
            information only and not a substitute for legal advice; for the
            grey areas, talk to ACAS or an employment lawyer.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-6 sm:px-6">
        <FAQ items={HOMEPAGE_FAQS} />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <LegalNotice />
        <p className="mt-6 text-sm text-slate-500">
          Counting working days rather than holiday days?{" "}
          <a
            href={SISTER_SITE.url}
            className="text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
            rel="external"
          >
            {SISTER_SITE.name}
          </a>{" "}
          is our sister site — it adds and subtracts UK working days around bank
          holidays.
        </p>
      </section>
    </>
  );
}

function CalcCard({
  href,
  title,
  body,
}: {
  href: string;
  title: string;
  body: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-xl border border-slate-200 bg-white p-4 transition hover:border-emerald-300 hover:shadow-sm"
    >
      <h3 className="text-base font-semibold text-slate-900 group-hover:text-emerald-700">
        {title}
      </h3>
      <p className="mt-1 text-sm text-slate-600">{body}</p>
    </Link>
  );
}
