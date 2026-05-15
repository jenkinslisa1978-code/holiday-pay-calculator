import Link from "next/link";
import { SITE_NAME, SISTER_SITE } from "@/lib/site";

export default function Footer() {
  const year = new Date().getUTCFullYear();
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-10 text-sm text-slate-600 sm:px-6">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-900">
              Calculators
            </h2>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-emerald-700">
                  Holiday entitlement
                </Link>
              </li>
              <li>
                <Link href="/holiday-pay-calculator" className="hover:text-emerald-700">
                  Holiday pay
                </Link>
              </li>
              <li>
                <Link href="/pro-rata-holiday-calculator" className="hover:text-emerald-700">
                  Pro rata
                </Link>
              </li>
              <li>
                <Link href="/holiday-accrual-calculator" className="hover:text-emerald-700">
                  Accrual (12.07%)
                </Link>
              </li>
              <li>
                <Link href="/rolled-up-holiday-pay" className="hover:text-emerald-700">
                  Rolled-up pay
                </Link>
              </li>
              <li>
                <Link href="/holiday-leaver-calculator" className="hover:text-emerald-700">
                  Leaver
                </Link>
              </li>
              <li>
                <Link href="/holiday-joiner-calculator" className="hover:text-emerald-700">
                  Joiner
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-900">
              Guides
            </h2>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/working-time-regulations-2024"
                  className="hover:text-emerald-700"
                >
                  2024 regulations
                </Link>
              </li>
              <li>
                <Link
                  href="/statutory-holiday-entitlement-uk"
                  className="hover:text-emerald-700"
                >
                  Statutory minimum
                </Link>
              </li>
              <li>
                <Link
                  href="/holiday-pay-12-07"
                  className="hover:text-emerald-700"
                >
                  The 12.07% rule
                </Link>
              </li>
              <li>
                <Link
                  href="/zero-hours-holiday-pay"
                  className="hover:text-emerald-700"
                >
                  Zero hours
                </Link>
              </li>
              <li>
                <Link
                  href="/maternity-leave-holiday-accrual"
                  className="hover:text-emerald-700"
                >
                  Maternity accrual
                </Link>
              </li>
              <li>
                <Link
                  href="/bank-holiday-entitlement"
                  className="hover:text-emerald-700"
                >
                  Bank holidays
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-900">
              Related tools
            </h2>
            <ul className="space-y-2">
              <li>
                <a
                  href={SISTER_SITE.url}
                  className="hover:text-emerald-700"
                  rel="external"
                >
                  Working Days Calculator UK ↗
                </a>
              </li>
            </ul>
            <p className="mt-3 text-xs text-slate-500">
              Need to count UK working days or bank holidays?{" "}
              <a
                href={SISTER_SITE.url}
                className="text-emerald-700 hover:underline"
                rel="external"
              >
                Our sister site does that.
              </a>
            </p>
          </div>
          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-900">
              About
            </h2>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-emerald-700">
                  About
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-emerald-700">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-emerald-700">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-8 border-t border-slate-200 pt-6 text-xs text-slate-500">
          © {year} {SITE_NAME}. Built on the Working Time Regulations 1998 (as
          amended) and gov.uk bank holiday data. Information only — not legal
          advice.
        </p>
      </div>
    </footer>
  );
}
