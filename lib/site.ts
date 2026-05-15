export const SITE_NAME = "UK Holiday Pay Calculator";
export const SITE_TAGLINE =
  "Calculate holiday entitlement and pay under the Working Time Regulations — updated for the 2024 rules.";

function normalizeSiteUrl(raw: string | undefined): string {
  const trimmed = raw?.trim().replace(/\/+$/, "");
  if (!trimmed) return "https://holidaypaycalculator.co.uk";
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

/** Sister site in the portfolio — used for cross-linking. */
export const SISTER_SITE = {
  name: "Working Days Calculator UK",
  url: "https://workingdayscalculator.co.uk",
  description: "Add and subtract UK working days, bank-holiday aware.",
};

export const NAV_LINKS = [
  { href: "/", label: "Entitlement" },
  { href: "/holiday-pay-calculator", label: "Holiday pay" },
  { href: "/pro-rata-holiday-calculator", label: "Pro rata" },
  { href: "/holiday-accrual-calculator", label: "Accrual (12.07%)" },
  { href: "/working-time-regulations-2024", label: "2024 rules" },
];
