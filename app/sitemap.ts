import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = [
    "",
    "/holiday-pay-calculator",
    "/pro-rata-holiday-calculator",
    "/holiday-accrual-calculator",
    "/rolled-up-holiday-pay",
    "/zero-hours-holiday-pay",
    "/holiday-entitlement-part-time",
    "/statutory-holiday-entitlement-uk",
    "/how-many-days-holiday-am-i-entitled-to",
    "/bank-holiday-entitlement",
    "/holiday-pay-12-07",
    "/maternity-leave-holiday-accrual",
    "/irregular-hours-holiday-pay",
    "/how-to-calculate-holiday-pay",
    "/holiday-leaver-calculator",
    "/holiday-joiner-calculator",
    "/working-time-regulations-2024",
    "/about",
    "/privacy",
    "/contact",
  ];
  return paths.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority:
      path === ""
        ? 1
        : path === "/working-time-regulations-2024"
          ? 0.9
          : path.includes("calculator") || path.startsWith("/zero-hours")
            ? 0.8
            : 0.6,
  }));
}
