import Link from "next/link";

// Brand wordmark recreated as styled markup (no copied image assets).
// Headless-ready: can be swapped for a logo URL from a Header Settings API.
export default function Logo({ variant = "dark", withTagline = true }) {
  const hlxColor = variant === "light" ? "text-white" : "text-navy";
  const taglineColor =
    variant === "light" ? "text-navy-100" : "text-slate-500";

  return (
    <Link href="/" className="inline-flex flex-col leading-none" aria-label="HLX Staffing — Home">
      <span className="flex items-baseline gap-1">
        <span className={`text-2xl font-extrabold tracking-tight ${hlxColor}`}>
          HL
          <span className="relative text-brandred">
            X
            <span className="absolute -right-1 top-0 h-1.5 w-1.5 rounded-full bg-gold" />
          </span>
        </span>
        <span className="text-2xl font-semibold tracking-tight text-gold">
          Staffing
        </span>
      </span>
      {withTagline && (
        <span className={`mt-1 text-[10px] font-medium tracking-wide ${taglineColor}`}>
          Staffing Solutions to Propel Your Business
        </span>
      )}
    </Link>
  );
}
