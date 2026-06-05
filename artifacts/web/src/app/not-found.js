import Button from "@/components/Button";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-6 py-28 text-center">
        <p className="text-7xl font-bold text-brand-600 md:text-8xl">404</p>
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
          This page could not be found
        </h1>
        <p className="mt-4 max-w-md text-lg text-slate-600">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <Button href="/" size="lg">
            Back to home
          </Button>
          <Button href="/contact" variant="outline" size="lg">
            Contact support
          </Button>
        </div>
      </div>
    </section>
  );
}
