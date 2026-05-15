import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

const CONTACT_EMAIL = "hello@holidaypaycalculator.co.uk";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE_NAME} — report a bug, request a feature, or ask a question.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Contact
      </h1>

      <div className="mt-6 space-y-4 text-slate-700">
        <p>
          The fastest way to reach us is by email at{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
          >
            {CONTACT_EMAIL}
          </a>
          . We aim to reply within two working days.
        </p>

        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-slate-900">
          What to include
        </h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Bug reports:</strong> the page you were on, what you
            entered, what the calculator returned, and what you expected.
          </li>
          <li>
            <strong>Calculation queries:</strong> the worker type, pay
            structure, and contract terms — and which figure you think is
            wrong.
          </li>
          <li>
            <strong>Feature requests:</strong> the calculation you&apos;re
            trying to do and why the current tools don&apos;t cover it.
          </li>
        </ul>

        <p className="mt-6 text-sm text-slate-500">
          We can&apos;t give legal, financial, or HR advice. For specific
          guidance on contracts and obligations, contact{" "}
          <a
            href="https://www.acas.org.uk/"
            className="text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
            rel="external noopener"
          >
            ACAS
          </a>{" "}
          on 0300 123 1100 or speak to an employment lawyer.
        </p>
      </div>
    </section>
  );
}
