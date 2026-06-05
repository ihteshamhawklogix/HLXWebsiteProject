import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import CTASection from "@/components/sections/CTASection";
import { industries, getIndustryBySlug } from "@/data/industries";

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return { title: "Industry Not Found" };
  return {
    title: `${industry.title} Staffing`,
    description: industry.excerpt,
  };
}

export default async function IndustryDetailPage({ params }) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const related = industries.filter((i) => i.slug !== industry.slug).slice(0, 3);

  return (
    <>
      <PageHero
        title={industry.title}
        subtitle={industry.excerpt}
        breadcrumb={[
          { label: "Industries", href: "/industries" },
          { label: industry.title },
        ]}
      />

      <section className="bg-white py-20">
        <Container className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-navy text-gold">
              <Icon name={industry.icon} className="h-8 w-8" />
            </span>
            <h2 className="mt-6 text-2xl font-bold text-navy sm:text-3xl">
              How We Help
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {industry.overview}
            </p>

            <h3 className="mt-10 text-xl font-bold text-navy">Roles We Staff</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {industry.roles.map((role) => (
                <div
                  key={role}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-4"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brandred text-white">
                    <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="text-sm font-medium text-navy">{role}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-2xl bg-navy-gradient p-8 text-white">
                <h3 className="text-xl font-bold">
                  Hire for {industry.title}
                </h3>
                <p className="mt-3 text-sm text-navy-100">
                  Build a dedicated offshore team tailored to your sector. Talk
                  to our specialists today.
                </p>
                <Button href="/contact-us" variant="gold" size="md" className="mt-6 w-full">
                  Become Our Client
                </Button>
              </div>

              <div className="rounded-2xl border border-slate-100 p-6">
                <h4 className="text-sm font-bold uppercase tracking-wider text-navy">
                  Other Industries
                </h4>
                <ul className="mt-4 space-y-1">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/industries/${item.slug}`}
                        className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-navy-50 hover:text-brandred"
                      >
                        {item.title}
                        <Icon name="arrow" className="h-4 w-4" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
