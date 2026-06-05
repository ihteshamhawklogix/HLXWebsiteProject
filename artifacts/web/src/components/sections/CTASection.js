import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function CTASection({
  title = "Ready to Build Your Dream Team?",
  description = "Partner with HLX Staffing and unlock elite global talent tailored to your business. Let's propel your growth together.",
}) {
  return (
    <section className="relative overflow-hidden bg-brandred">
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/30 blur-3xl" />
        <div className="absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-navy/40 blur-3xl" />
      </div>
      <Container className="relative flex flex-col items-center gap-8 py-16 text-center lg:flex-row lg:justify-between lg:text-left">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-relaxed text-white/90">{description}</p>
        </div>
        <div className="flex shrink-0 flex-wrap justify-center gap-4">
          <Button href="/contact-us" variant="gold" size="lg">
            Become Our Client
          </Button>
          <Button href="/services" variant="outline" size="lg">
            View Services
          </Button>
        </div>
      </Container>
    </section>
  );
}
