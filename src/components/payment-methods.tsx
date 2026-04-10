/**
 * Stylised payment badges (wordmarks / shapes only — demo presentation).
 */
export function PaymentMethods({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${className}`}
      aria-label="Accepted payment methods"
    >
      <span className="inline-flex h-9 items-center rounded-md border border-neutral-200 bg-white px-2.5 text-[11px] font-black italic tracking-tight text-[#1A1F71] shadow-sm">
        VISA
      </span>
      <span
        className="inline-flex h-9 items-center gap-0.5 rounded-md border border-neutral-200 bg-white px-2 shadow-sm"
        aria-hidden
      >
        <span className="h-5 w-5 rounded-full bg-[#EB001B]" />
        <span className="-ml-2.5 h-5 w-5 rounded-full bg-[#F79E1B] opacity-90" />
      </span>
      <span className="inline-flex h-9 items-center rounded-md border border-neutral-200 bg-white px-2 text-[10px] font-bold text-[#003087] shadow-sm">
        PayPal
      </span>
      <span className="inline-flex h-9 items-center rounded-md border border-neutral-200 bg-white px-2.5 text-[10px] font-semibold tracking-wide text-neutral-800 shadow-sm">
        MoMo
      </span>
      <span className="inline-flex h-9 items-center rounded-md border border-neutral-200 bg-white px-2 text-[9px] font-bold leading-tight text-neutral-700 shadow-sm">
        Bank
        <br />
        transfer
      </span>
    </div>
  );
}
