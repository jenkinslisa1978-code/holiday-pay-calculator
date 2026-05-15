import type { Metadata } from "next";
import AdSlot from "@/components/Layout/AdSlot";
import FAQ from "@/components/FAQ";
import LegalNotice from "@/components/Content/LegalNotice";
import { MATERNITY_FAQS } from "@/lib/faqs";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Maternity Leave Holiday Accrual UK",
  description:
    "How holiday accrues during maternity, paternity, adoption, and shared parental leave in the UK. The contractual rate continues throughout the leave.",
  alternates: { canonical: "/maternity-leave-holiday-accrual" },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Maternity Leave Holiday Accrual",
  url: `${SITE_URL}/maternity-leave-holiday-accrual`,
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
          Holiday Accrual on Maternity, Paternity &amp; Family Leave
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          Holiday continues to accrue at the contractual rate throughout
          family leave — many people don&apos;t realise this.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          The rule
        </h2>
        <p className="mt-3 text-slate-700">
          Under UK law, paid annual leave continues to accrue while a worker
          is on:
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-700">
          <li>Statutory maternity leave (up to 52 weeks).</li>
          <li>Statutory paternity leave.</li>
          <li>Statutory adoption leave (up to 52 weeks).</li>
          <li>Shared parental leave.</li>
          <li>Parental bereavement leave.</li>
        </ul>
        <p className="mt-3 text-slate-700">
          Accrual is at the <strong>contractual</strong> rate, not just the
          statutory minimum. If your contract gives 30 days a year, you accrue
          30 days a year — whether you&apos;re at work or on family leave.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <AdSlot />
      </section>

      <section className="mx-auto max-w-3xl px-4 py-2 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          How it&apos;s taken
        </h2>
        <p className="mt-3 text-slate-700">
          Holiday cannot be taken at the same time as maternity, paternity, or
          adoption leave — the two are mutually exclusive. Most employers
          schedule accrued holiday immediately before or after the family
          leave so that the worker receives full pay for the holiday days
          rather than statutory family pay (which is lower).
        </p>
        <p className="mt-3 text-slate-700">
          Carrying holiday into the next leave year is normal in this
          situation. The statutory four-week portion can be carried for up to
          18 months following the end of the leave year in which it accrued.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          What this means in practice
        </h2>
        <p className="mt-3 text-slate-700">
          A worker on 28 days a year who takes a full 52-week maternity leave
          accrues all 28 days during the leave period. On return, they can
          take that 28 days at the normal contractual pay rate — which is
          usually a significant boost compared with statutory maternity pay.
        </p>
        <p className="mt-3 text-slate-700">
          Employers can require the leave to be taken within a reasonable
          window of return, but cannot refuse it altogether or pay it in
          lieu.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-6 sm:px-6">
        <FAQ items={MATERNITY_FAQS} />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <LegalNotice />
      </section>
    </>
  );
}
