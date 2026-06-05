import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-navy-gradient">
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brandred/40 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-gold/30 blur-3xl" />
      </div>
      <Container className="relative flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <p className="text-7xl font-extrabold text-gold sm:text-8xl">404</p>
        <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-4 max-w-md text-base text-navy-100">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/" variant="gold" size="lg">
            Back to Home
          </Button>
          <Button href="/contact-us" variant="outline" size="lg">
            Contact Us
          </Button>
        </div>
      </Container>
    </section>
  );
}
