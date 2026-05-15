import type { Metadata } from "next";
import Link from "next/link";
import AdSlot from "@/components/Layout/AdSlot";
import LegalNotice from "@/components/Content/LegalNotice";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Working Time Regulations 2024 — What Changed and Why",
  description:
    "A plain-English guide to the Employment Rights (Amendment, Revocation and Transitional Provision) Regulations 2023 — the 2024 holiday pay rewrite.",
  alternates: { canonical: "/working-time-regulations-2024" },
};

const ARTICLE_LD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Working Time Regulations 2024 — What Changed and Why",
  datePublished: "2026-05-15",
  dateModified: "2026-05-15",
  author: { "@type": "Organization", name: "UK Holiday Pay Calculator" },
  url: `${SITE_URL}/working-time-regulations-2024`,
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_LD) }}
      />
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <header>
          <p className="text-sm font-medium text-emerald-700">
            UK holiday law guide
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            The Working Time Regulations 2024
          </h1>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            What changed for irregular-hours and part-year workers, why it
            changed, and how to apply the new rules.
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Last updated 15 May 2026.
          </p>
        </header>

        <nav
          aria-label="Article sections"
          className="mt-6 rounded-xl border border-slate-200 bg-white p-4 text-sm"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            On this page
          </p>
          <ul className="mt-2 space-y-1 text-slate-700">
            <li><a className="hover:text-emerald-700" href="#what-changed">What changed in April 2024</a></li>
            <li><a className="hover:text-emerald-700" href="#worker-types">The four worker types</a></li>
            <li><a className="hover:text-emerald-700" href="#twelve-oh-seven">The 12.07% accrual rule</a></li>
            <li><a className="hover:text-emerald-700" href="#rolled-up">Rolled-up holiday pay is back</a></li>
            <li><a className="hover:text-emerald-700" href="#reference-period">The 52-week reference period</a></li>
            <li><a className="hover:text-emerald-700" href="#harpur-trust">The Harpur Trust reversal</a></li>
            <li><a className="hover:text-emerald-700" href="#comparison">Pre-2024 vs post-2024 comparison</a></li>
            <li><a className="hover:text-emerald-700" href="#examples">Worked examples</a></li>
            <li><a className="hover:text-emerald-700" href="#what-to-do">What this means for you</a></li>
          </ul>
        </nav>

        <section id="what-changed" className="mt-10">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            What changed in April 2024
          </h2>
          <p className="mt-3 text-slate-700">
            The Employment Rights (Amendment, Revocation and Transitional
            Provision) Regulations 2023 — a long name for a piece of
            legislation that&apos;s now widely known as the &ldquo;Working Time
            Regulations 2024&rdquo; reforms — came into force for leave years
            starting on or after 1 April 2024. They are the most significant
            shake-up of UK holiday pay law in two decades.
          </p>
          <p className="mt-3 text-slate-700">
            The headline 5.6 weeks of annual leave for all workers is
            unchanged. What changed is how that entitlement is calculated and
            paid for the two groups whose working pattern doesn&apos;t fit the
            standard nine-to-five mould: irregular-hours workers (including
            most zero-hours contracts) and part-year workers (term-time-only
            staff, seasonal workers, summer casuals). For these two groups,
            the rules now centre on a simple accrual rate of 12.07% of hours
            worked and an option for the employer to pay holiday on a rolled-up
            basis with each payslip.
          </p>
          <p className="mt-3 text-slate-700">
            The reforms also brought back two things the courts had previously
            knocked down. Rolled-up holiday pay (illegal in the UK from 2006
            onwards) is lawful again for irregular-hours and part-year workers.
            And the Supreme Court&apos;s 2022 decision in Harpur Trust v Brazel
            — which had given term-time-only staff the full 5.6 weeks
            regardless of weeks worked — was reversed for the same two groups.
          </p>
        </section>

        <AdSlot />

        <section id="worker-types" className="mt-8">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            The four worker types
          </h2>
          <p className="mt-3 text-slate-700">
            The 2024 regulations split UK workers into four categories. The
            calculator on every page of this site asks which one you are
            because the rules diverge sharply at that point.
          </p>
          <h3 className="mt-5 text-lg font-semibold text-slate-900">
            1. Regular full-time
          </h3>
          <p className="mt-2 text-slate-700">
            Same hours, same days, every week. The default case. Holiday
            entitlement is 5.6 weeks a year, which for a five-day worker is 28
            days (the statutory cap). Holiday pay is normal pay continuing
            during the leave.
          </p>
          <h3 className="mt-5 text-lg font-semibold text-slate-900">
            2. Regular part-time
          </h3>
          <p className="mt-2 text-slate-700">
            Same hours every week but fewer than five days. The 5.6-week
            multiplier still applies, but a week is shorter — three days a
            week × 5.6 = 16.8 days a year. The statutory cap of 28 days only
            bites at five days a week and above. Bank holidays are pro-rated
            in one of two lawful ways depending on the contract.
          </p>
          <h3 className="mt-5 text-lg font-semibold text-slate-900">
            3. Irregular hours
          </h3>
          <p className="mt-2 text-slate-700">
            Paid hours under the contract are wholly or mostly variable from
            one pay period to the next. Most zero-hours contracts fall here,
            along with casual workers and bank staff. Entitlement accrues at
            12.07% of hours worked. Holiday pay can be paid when leave is
            taken, or as a rolled-up 12.07% uplift on each payslip.
          </p>
          <h3 className="mt-5 text-lg font-semibold text-slate-900">
            4. Part-year
          </h3>
          <p className="mt-2 text-slate-700">
            Contracted to work only part of the year. School term-time staff
            are the classic case — they are paid throughout the year but
            actually work only in term weeks. Other examples: summer-season
            workers in tourism and Christmas casuals in retail. From April
            2024 this group is treated the same as irregular-hours workers:
            12.07% accrual on hours worked.
          </p>
        </section>

        <section id="twelve-oh-seven" className="mt-10">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            The 12.07% accrual rule
          </h2>
          <p className="mt-3 text-slate-700">
            For irregular-hours and part-year workers, every hour worked
            accrues 0.1207 hours of paid leave. Add up the hours worked in a
            leave year, multiply by 0.1207, and that&apos;s the holiday hours
            owed.
          </p>
          <p className="mt-3 text-slate-700">
            The 12.07% comes from a simple ratio. The Working Time Regulations
            give 5.6 weeks of paid leave a year. A working year is 52 weeks
            long. So a worker is actually at work for 52 − 5.6 = 46.4 weeks.
            The leave-to-working-time ratio is 5.6 ÷ 46.4 = 0.1207 — which is
            what gets applied as a percentage to hours worked.
          </p>
          <p className="mt-3 text-slate-700">
            Over a full working year at constant hours, the 12.07% method
            produces exactly the same total leave as the 5.6-weeks-per-year
            rule. The difference is that 12.07% can be calculated and paid in
            real time on each pay period, which suits unpredictable work
            patterns much better than waiting until year-end.
          </p>
        </section>

        <section id="rolled-up" className="mt-10">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            Rolled-up holiday pay is back
          </h2>
          <p className="mt-3 text-slate-700">
            Rolled-up holiday pay is the practice of paying the 12.07% uplift
            in each pay period rather than when leave is taken. The European
            Court of Justice ruled it incompatible with EU law in 2006 because
            it could discourage workers from actually taking time off — they&apos;d
            already been paid, so why bother stopping work? UK courts followed
            suit and rolled-up pay became unlawful here.
          </p>
          <p className="mt-3 text-slate-700">
            The 2024 regulations bring rolled-up pay back, but with two
            conditions. First, it is lawful only for irregular-hours and
            part-year workers — regular workers must still have holiday pay
            paid when the holiday is taken. Second, the 12.07% uplift must be
            itemised separately on the payslip. A headline rate that silently
            includes the uplift does not satisfy the rule.
          </p>
          <p className="mt-3 text-slate-700">
            Workers paid on a rolled-up basis still have the right to take
            time off. The uplift covers the pay for that time when it&apos;s
            taken. Employers cannot use rolled-up pay as a way to deny leave.
          </p>
        </section>

        <AdSlot />

        <section id="reference-period" className="mt-8">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            The 52-week reference period
          </h2>
          <p className="mt-3 text-slate-700">
            When a worker has variable pay — overtime, commission, fluctuating
            hours, shift premiums — holiday pay must reflect what they
            normally earn, not just their basic rate. The 2024 regulations
            consolidate the rule into a single method: look back at the
            previous 52 weeks of paid work and average the weekly pay.
          </p>
          <p className="mt-3 text-slate-700">
            Practical details:
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-700">
            <li>
              Only paid weeks count. Weeks with no work or no pay are skipped.
            </li>
            <li>
              The lookback extends up to 104 weeks if needed to find 52 paid
              weeks.
            </li>
            <li>
              If fewer than 52 paid weeks exist (e.g. a new starter), use what
              is available.
            </li>
            <li>
              Include basic pay, regular overtime, commission tied to
              performance, regular bonuses, travel time, and on-call payments.
              Exclude discretionary one-off bonuses and expense reimbursements.
            </li>
          </ul>
          <p className="mt-3 text-slate-700">
            The average produced becomes the weekly rate for holiday pay. For
            a worker taking a one-week holiday, that&apos;s straightforwardly
            the weekly figure. For partial weeks, divide by typical days or
            hours per week.
          </p>
        </section>

        <section id="harpur-trust" className="mt-10">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            The Harpur Trust reversal
          </h2>
          <p className="mt-3 text-slate-700">
            In 2022 the Supreme Court decided Harpur Trust v Brazel, a case
            about a part-time visiting music teacher employed only in term
            time. The court held that her statutory holiday entitlement was
            the full 5.6 weeks of her normal pay, undiluted by the fact that
            she only worked roughly 36 weeks a year. The decision applied to
            all part-year workers and gave them a substantial increase in
            paid leave.
          </p>
          <p className="mt-3 text-slate-700">
            The 2024 regulations explicitly reverse this for leave years
            starting on or after 1 April 2024. Part-year workers now accrue at
            12.07% of hours worked just like irregular-hours workers, meaning
            their effective entitlement scales with the weeks they actually
            work rather than being inflated to a full-year equivalent.
          </p>
          <p className="mt-3 text-slate-700">
            For leave years that started <em>before</em> 1 April 2024,
            Harpur Trust still applies. If you have a leave year that
            straddles the change (for example, leave years aligned to a
            calendar year), there is a transitional question worth taking
            advice on.
          </p>
        </section>

        <section id="comparison" className="mt-10">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            Pre-2024 vs post-2024
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
            <table className="min-w-full divide-y divide-slate-200 bg-white text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-3 py-3 text-left">Topic</th>
                  <th className="px-3 py-3 text-left">Before April 2024</th>
                  <th className="px-3 py-3 text-left">From April 2024</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <Row
                  topic="Regular workers"
                  before="5.6 weeks at normal pay"
                  after="Unchanged"
                />
                <Row
                  topic="Irregular-hours workers"
                  before="5.6 weeks calculated with 52-week reference"
                  after="Accrual at 12.07% of hours worked"
                />
                <Row
                  topic="Term-time workers"
                  before="Full 5.6 weeks (Harpur Trust v Brazel)"
                  after="12.07% accrual, like irregular-hours"
                />
                <Row
                  topic="Rolled-up holiday pay"
                  before="Unlawful for all workers"
                  after="Lawful for irregular-hours and part-year only"
                />
                <Row
                  topic="Reference period"
                  before="12 weeks (pre-2020), then 52 weeks"
                  after="52 weeks, codified in regulations"
                />
              </tbody>
            </table>
          </div>
        </section>

        <section id="examples" className="mt-10">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            Worked examples
          </h2>
          <div className="mt-4 space-y-4">
            <Example
              title="Regular full-time, statutory minimum"
              body="Five days a week, leave year 1 Apr 2024–31 Mar 2025. Entitlement: 5 × 5.6 = 28 days. No change from pre-2024."
            />
            <Example
              title="Zero-hours, 200 hours worked"
              body="Irregular-hours worker, 200 hours worked since the leave year start. Accrued holiday: 200 × 0.1207 = 24.14 hours."
            />
            <Example
              title="Term-time, 39 weeks at 25 hours"
              body="Part-year worker, post-April 2024. Total hours: 39 × 25 = 975. Accrued: 975 × 0.1207 = 117.68 hours of paid leave. Pre-2024 this worker would have been entitled to the full 5.6 weeks (Harpur Trust)."
            />
            <Example
              title="Rolled-up pay on £12/hr"
              body="Irregular-hours worker on £12/hr basic. Hours worked 100. Basic pay 100 × £12 = £1,200. Rolled-up holiday pay: £1,200 × 12.07% = £144.84, itemised separately on the payslip."
            />
          </div>
        </section>

        <section id="what-to-do" className="mt-10">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            What this means for you
          </h2>
          <h3 className="mt-4 text-lg font-semibold text-slate-900">
            If you&apos;re an employer
          </h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-slate-700">
            <li>
              Audit your workforce against the four worker types. Term-time
              staff in particular need to be re-classified.
            </li>
            <li>
              Update payslip templates to itemise rolled-up holiday pay
              separately if you adopt that approach.
            </li>
            <li>
              Review variable-pay calculations against the 52-week reference
              period rule.
            </li>
            <li>
              Issue updated written terms to anyone whose holiday calculation
              method changed.
            </li>
          </ul>
          <h3 className="mt-5 text-lg font-semibold text-slate-900">
            If you&apos;re a worker
          </h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-slate-700">
            <li>
              Check your current entitlement using{" "}
              <Link
                href="/"
                className="text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
              >
                the calculator
              </Link>
              .
            </li>
            <li>
              If you&apos;re a term-time worker who started post-April 2024,
              expect your accrual to be lower than under Harpur Trust.
            </li>
            <li>
              Zero-hours workers — check that the 12.07% uplift appears on
              your payslip as a separate line.
            </li>
            <li>
              Any irregularities — contact{" "}
              <a
                href="https://www.acas.org.uk/"
                className="text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
                rel="external noopener"
              >
                ACAS
              </a>{" "}
              on 0300 123 1100 for free guidance.
            </li>
          </ul>
        </section>

        <LegalNotice />
      </article>
    </>
  );
}

function Row({
  topic,
  before,
  after,
}: {
  topic: string;
  before: string;
  after: string;
}) {
  return (
    <tr>
      <td className="px-3 py-3 font-medium text-slate-900">{topic}</td>
      <td className="px-3 py-3 text-slate-700">{before}</td>
      <td className="px-3 py-3 text-slate-700">{after}</td>
    </tr>
  );
}

function Example({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-sm font-semibold text-slate-900">{title}</p>
      <p className="mt-1 text-sm text-slate-700">{body}</p>
    </div>
  );
}
