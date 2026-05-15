import type { FaqItem } from "@/components/FAQ";

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    q: "How many days of paid holiday am I entitled to in the UK?",
    a: "Every UK worker is entitled to at least 5.6 weeks of paid leave per year. For a five-day-a-week worker that is 28 days, which is the statutory cap regardless of how many days you work. Whether bank holidays count toward this depends on your contract.",
  },
  {
    q: "What changed in April 2024?",
    a: "The Working Time Regulations were amended for leave years starting on or after 1 April 2024. Irregular-hours and part-year workers (e.g. zero-hours staff and term-time-only employees) now accrue holiday at 12.07% of hours worked. The previous Harpur Trust v Brazel position — which gave term-time workers the full 5.6 weeks — was reversed.",
  },
  {
    q: "Where does the 12.07% figure come from?",
    a: "It is the ratio 5.6 ÷ (52 − 5.6) = 0.1207. The 5.6 weeks of statutory leave are a fraction of the 46.4 weeks that a worker is actually available to work. Expressing that as a percentage of working time gives 12.07%.",
  },
  {
    q: "Do part-time workers get bank holidays?",
    a: "A part-time worker is entitled to a pro-rata share of the 5.6 weeks. Whether that includes the eight UK bank holidays depends on the contract. If bank holidays are inclusive of the 5.6 weeks, the part-time entitlement is just 5.6 × days-per-week. If bank holidays are additional, some employers allocate them pro-rata across the week so no part-time worker is short-changed.",
  },
  {
    q: "Are zero-hours workers entitled to holiday pay?",
    a: "Yes. Zero-hours workers are classed as irregular-hours workers and accrue paid holiday at 12.07% of hours worked. Their holiday pay can be paid as a rolled-up amount on each payslip, but only if the 12.07% uplift is clearly itemised.",
  },
  {
    q: "Can my employer pay rolled-up holiday pay?",
    a: "Rolled-up holiday pay (paying the 12.07% uplift each pay period instead of when leave is taken) is legal only for irregular-hours and part-year workers, and only with proper payslip itemisation. For regular workers, holiday pay must still be paid when the holiday is taken.",
  },
  {
    q: "What's the difference between holiday entitlement and holiday pay?",
    a: "Entitlement is the amount of paid time off you are owed — usually expressed in days or hours. Holiday pay is the amount of money you receive for that time. For a salaried worker holiday pay is just normal salary. For a worker on variable pay, holiday pay is calculated using the average weekly pay over the last 52 paid weeks.",
  },
  {
    q: "Does maternity leave affect my holiday accrual?",
    a: "No. Holiday continues to accrue at the contractual rate during maternity, paternity, adoption, and shared parental leave. The leave does not pause your right to paid annual leave.",
  },
];

export const PRO_RATA_FAQS: FaqItem[] = [
  {
    q: "How do you calculate pro-rata holiday for a part-time worker?",
    a: "Multiply the standard weekly working pattern by 5.6 weeks. For three days a week that is 16.8 days a year; for four days, 22.4. The 28-day statutory cap is what a five-day worker gets — part-time workers receive a proportionate share.",
  },
  {
    q: "What if a bank holiday falls on a day a part-time worker doesn't normally work?",
    a: "Two approaches are both legal. Some employers count bank holidays as part of the pro-rata entitlement, leaving the worker free to book leave on any day. Others give bank holidays only when they fall on the worker's contractual days, plus a pro-rata top-up. The contract should say which applies.",
  },
  {
    q: "How do you pro-rata for a mid-year joiner?",
    a: "Take the annual entitlement and multiply by (days remaining in the leave year ÷ total days in the leave year). ACAS recommends rounding up to the nearest half-day in favour of the worker.",
  },
  {
    q: "Can a contract give a part-time worker fewer than 5.6 weeks?",
    a: "No. 5.6 weeks is a statutory minimum. The part-time worker's weeks should match the full-time worker's weeks; only the days within those weeks are pro-rata.",
  },
];

export const ACCRUAL_FAQS: FaqItem[] = [
  {
    q: "Who counts as an irregular-hours worker?",
    a: "Anyone whose paid hours are wholly or mostly variable from one week to the next under their contract. This includes most zero-hours workers, casual workers, and shift workers without a fixed pattern.",
  },
  {
    q: "How is the accrual added up?",
    a: "Each pay period, multiply the hours worked by 0.1207. The result is hours of paid holiday accrued for that period. Total it up over the leave year for the worker's running balance.",
  },
  {
    q: "Can rolled-up holiday pay replace booked time off?",
    a: "Yes for irregular-hours and part-year workers, post-April 2024. The 12.07% uplift is paid on each payslip and the worker takes time off without further payment. The uplift must be itemised separately on the payslip.",
  },
  {
    q: "What if I work some regular hours and some irregular hours?",
    a: "Mixed working patterns are common but legally awkward. The safer default is to treat the worker as regular if they have a contractual normal pattern, and only fall back to 12.07% accrual when hours are genuinely unpredictable. Take advice if in doubt.",
  },
];

export const PAY_FAQS: FaqItem[] = [
  {
    q: "What's the 52-week reference period?",
    a: "When a worker has variable pay (overtime, commission, variable hours), holiday pay is based on the average pay over the previous 52 weeks of paid work. Weeks with no work or no pay are skipped, looking back up to 104 weeks to find 52 paid weeks.",
  },
  {
    q: "What pay must be included in holiday pay?",
    a: "Basic pay, regular overtime (both compulsory and voluntary), commission tied to performance, regular bonuses, travel time payments, and on-call/standby payments. Discretionary one-off bonuses and expense reimbursements are excluded.",
  },
  {
    q: "Is it lawful to pay holiday pay at basic rate when overtime is regular?",
    a: "Not for the four weeks of leave guaranteed by EU-derived law (now retained in UK law). Workers must receive their normal remuneration including regular overtime and commission for at least the four-week portion of the 5.6 weeks. Most employers apply the same rule to the full 5.6 weeks for simplicity.",
  },
];

export const ZERO_HOURS_FAQS: FaqItem[] = [
  {
    q: "Do zero-hours workers get paid holiday?",
    a: "Yes. Zero-hours workers are entitled to paid annual leave that accrues at 12.07% of hours worked. There is no minimum-hours threshold to qualify.",
  },
  {
    q: "How do I work out my holiday balance on a zero-hours contract?",
    a: "Add up the hours you have worked since the start of your leave year and multiply by 0.1207. That is the hours of paid leave you have accrued. Subtract any hours of holiday already taken to find your balance.",
  },
  {
    q: "Can my employer just pay me 12.07% extra each week and not give me time off?",
    a: "Rolled-up holiday pay is legal for irregular-hours and part-year workers post-April 2024, but you still have the right to take time off. The 12.07% on the payslip pays for the time when you take it.",
  },
];

export const ROLLED_UP_FAQS: FaqItem[] = [
  {
    q: "Is rolled-up holiday pay legal in the UK?",
    a: "Yes, but only for irregular-hours and part-year workers, and only for leave years starting on or after 1 April 2024. For regular workers it remains unlawful and holiday pay must be paid when the holiday is taken.",
  },
  {
    q: "How must rolled-up holiday pay be shown on a payslip?",
    a: "The 12.07% uplift must be itemised separately. A payslip line such as 'holiday pay 12.07%' or 'holiday pay accrual' alongside the basic pay line satisfies this. Lumping it into the headline rate without breakout is not compliant.",
  },
  {
    q: "What rate is rolled-up pay based on?",
    a: "On the worker's normal hourly rate including any regular elements that would otherwise need to be in a 52-week average (such as recurring shift premiums or commission, if part of normal pay).",
  },
];

export const STATUTORY_FAQS: FaqItem[] = [
  {
    q: "What is the UK statutory minimum holiday entitlement?",
    a: "5.6 weeks of paid annual leave per year, capped at 28 days. Workers doing more than five days a week do not automatically get more than 28 days as a right, though their employer can offer it.",
  },
  {
    q: "Can my employer cap holiday at 20 days?",
    a: "Not lawfully if you work five days a week. The 5.6 weeks minimum equals 28 days at five days a week, and applies regardless of whether bank holidays are also given as time off.",
  },
];

export const BANK_HOLIDAY_FAQS: FaqItem[] = [
  {
    q: "Am I legally entitled to time off on bank holidays?",
    a: "No. Bank holidays are not a separate statutory right. They can count toward the 5.6 weeks if the contract says so, or be given on top. The contract is what governs.",
  },
  {
    q: "If I work a bank holiday, do I get paid extra?",
    a: "Only if your contract says so. Many do (time and a half, double time, or a day off in lieu) but the law does not require enhanced pay just because the day is a bank holiday.",
  },
  {
    q: "Do bank holidays count toward the 5.6 weeks?",
    a: "It depends on your contract. 'Inclusive of bank holidays' means yes; '+ bank holidays' means no. If silent, the default is usually inclusive but it's worth getting clarity from your employer in writing.",
  },
];

export const MATERNITY_FAQS: FaqItem[] = [
  {
    q: "Do I accrue holiday during maternity leave?",
    a: "Yes. Statutory and contractual holiday continue to accrue at the normal rate throughout maternity, paternity, adoption, and shared parental leave. You can take the leave on return.",
  },
  {
    q: "Can I take holiday and maternity leave at the same time?",
    a: "No. Maternity leave and annual leave run separately. Most employers schedule accrued holiday immediately before or after the maternity leave period so the worker is paid at the normal rate rather than at the statutory maternity pay rate.",
  },
];

export const HOW_MANY_FAQS: FaqItem[] = [
  {
    q: "How many days of holiday am I entitled to?",
    a: "If you work five days a week, the statutory minimum is 28 days a year (which is 5.6 weeks). If you work fewer days, multiply your days per week by 5.6 — so three days a week gives 16.8 days, four days gives 22.4. Your contract can give you more but cannot give you less.",
  },
  {
    q: "Do bank holidays count toward those days?",
    a: "Only if your contract says they do. Read the leave clause carefully — 'inclusive of bank holidays' means the 28 days includes the eight UK bank holidays, leaving 20 working days you can book freely.",
  },
  {
    q: "What if I haven't been there a full year?",
    a: "Your entitlement is pro-rated. Multiply the annual figure by the proportion of the leave year you'll work — so half a year gives you half the annual entitlement.",
  },
];

export const LEAVER_FAQS: FaqItem[] = [
  {
    q: "How is final holiday pay calculated when I leave?",
    a: "Work out your annual entitlement, pro-rate it to the leaving date, and subtract any holiday you've already taken in that leave year. The remainder is paid as part of your final salary.",
  },
  {
    q: "What if I've taken more holiday than I've accrued?",
    a: "Your employer can deduct the excess from your final pay, but only if the contract gives them the right to do so. Without a contractual clause they cannot recover the overpayment.",
  },
  {
    q: "Is holiday pay on leaving taxed differently?",
    a: "No. Payment in lieu of accrued holiday is taxed as normal earnings through PAYE.",
  },
];

export const JOINER_FAQS: FaqItem[] = [
  {
    q: "How is my first-year holiday calculated as a new starter?",
    a: "Take the annual entitlement and multiply by (days remaining in the leave year ÷ total days in the leave year). ACAS recommends rounding up to the nearest half-day so you're never worse off.",
  },
  {
    q: "Can my employer require me to use accrued leave before my probation period ends?",
    a: "Some employers limit leave during probation but cannot reduce your statutory entitlement. Restrictions on when you can take it are negotiable but the days themselves are protected.",
  },
];
