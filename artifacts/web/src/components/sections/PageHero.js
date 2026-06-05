import Link from "next/link";
import Container from "@/components/ui/Container";

// Reusable inner-page banner. Kept separate from page section content
// so it stays headless-friendly.
export default function PageHero({ title, subtitle, breadcrumb = [] }) {
  return (
    <section className="relative overflow-hidden bg-navy-gradient">
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brandred/40 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-gold/30 blur-3xl" />
      </div>
      <Container className="relative py-16 sm:py-20">
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-sm text-navy-100">
          <Link href="/" className="transition-colors hover:text-gold">
            Home
          </Link>
          {breadcrumb.map((crumb) => (
            <span key={crumb.label} className="flex items-center gap-2">
              <span className="text-navy-200">/</span>
              {crumb.href ? (
                <Link href={crumb.href} className="transition-colors hover:text-gold">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-gold">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>
        <h1 className="max-w-3xl text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy-100">
            {subtitle}
          </p>
        )}
        <span className="mt-6 block h-1 w-20 rounded-full bg-brandred" />
      </Container>
    </section>
  );
}
