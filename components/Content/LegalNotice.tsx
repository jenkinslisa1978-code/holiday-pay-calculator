export default function LegalNotice() {
  return (
    <aside
      role="note"
      aria-label="Legal disclaimer"
      className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
    >
      <p className="font-medium">Information only — not legal advice.</p>
      <p className="mt-1">
        This calculator provides an estimate based on the Working Time
        Regulations 1998 (as amended). Your actual entitlement depends on your
        contract and circumstances. For specific advice, contact{" "}
        <a
          href="https://www.acas.org.uk/checking-holiday-entitlement"
          className="underline underline-offset-2 hover:text-amber-950"
          rel="external noopener"
        >
          ACAS
        </a>{" "}
        (0300 123 1100) or an employment law specialist.
      </p>
    </aside>
  );
}
