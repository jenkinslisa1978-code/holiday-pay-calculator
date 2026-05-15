import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SISTER_SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${SITE_NAME} — what we calculate, where the rules come from, and who we built this for.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        About {SITE_NAME}
      </h1>

      <div className="mt-6 space-y-4 text-slate-700">
        <p>
          This site exists to make UK holiday pay rules easier to apply.
          Whether you&apos;re an employer working out what to pay or an
          employee checking what you&apos;re entitled to, the calculators here
          give you a specific, defensible answer with the maths shown.
        </p>

        <h2 className="mt-8 text-2xl font-semibold tracking-tight text-slate-900">
          Why we built this
        </h2>
        <p>
          The Working Time Regulations 1998 were significantly rewired in
          April 2024. The new rules introduce a 12.07% accrual method for
          irregular-hours and part-year workers, reinstate rolled-up holiday
          pay for those groups, and codify a 52-week reference period for
          variable-pay calculations. Most generalist calculators online have
          not been updated for any of this. We aim to be the one that gets it
          right.
        </p>

        <h2 className="mt-8 text-2xl font-semibold tracking-tight text-slate-900">
          Where the rules come from
        </h2>
        <p>
          The calculators implement the Working Time Regulations 1998 (as
          amended by the Employment Rights (Amendment, Revocation and
          Transitional Provision) Regulations 2023). We cross-reference the
          official ACAS guidance on{" "}
          <a
            href="https://www.acas.org.uk/checking-holiday-entitlement"
            className="text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
            rel="external noopener"
          >
            checking holiday entitlement
          </a>{" "}
          and gov.uk&apos;s{" "}
          <a
            href="https://www.gov.uk/calculate-your-holiday-entitlement"
            className="text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
            rel="external noopener"
          >
            holiday entitlement guidance
          </a>
          . Bank holiday dates come from the official gov.uk bank holiday
          feed.
        </p>

        <h2 className="mt-8 text-2xl font-semibold tracking-tight text-slate-900">
          What we don&apos;t do
        </h2>
        <p>
          We are not a substitute for legal, financial, or HR advice. The
          calculators apply the published rules correctly but specific
          contracts and circumstances vary. For binding guidance, please
          contact ACAS (0300 123 1100) or an employment law specialist.
        </p>

        <h2 className="mt-8 text-2xl font-semibold tracking-tight text-slate-900">
          Sister site
        </h2>
        <p>
          For UK working-day arithmetic (adding and subtracting business days
          around bank holidays), see our sister site at{" "}
          <a
            href={SISTER_SITE.url}
            className="text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
            rel="external"
          >
            {SISTER_SITE.name}
          </a>
          .
        </p>

        <h2 className="mt-8 text-2xl font-semibold tracking-tight text-slate-900">
          Get in touch
        </h2>
        <p>
          Spot a bug, want a feature, or have a calculation that doesn&apos;t
          look right? Drop us a line via the{" "}
          <Link
            href="/contact"
            className="text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
          >
            contact page
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
