import Button from "@/components/Button";

export default function CTASection({
  title = "Ready to get started?",
  description = "Replace this placeholder copy with your real call to action.",
  primaryHref = "/contact",
  primaryLabel = "Contact us",
  secondaryHref = "/services",
  secondaryLabel = "Explore services",
}) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-2xl bg-brand-600 px-8 py-12 text-center md:px-16 md:py-16">
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-brand-100">
            {description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={primaryHref} variant="secondary" size="lg">
              {primaryLabel}
            </Button>
            <Button
              href={secondaryHref}
              variant="outline"
              size="lg"
              className="border-white/40 bg-transparent text-white hover:bg-white/10"
            >
              {secondaryLabel}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
