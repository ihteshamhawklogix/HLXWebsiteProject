import PageHero from "@/components/sections/PageHero";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import CTASection from "@/components/sections/CTASection";
import { services } from "@/data/services";

export const metadata = {
  title: "Our Services",
  description:
    "Explore HLX Staffing's full range of services — IT support, call centre solutions, virtual assistants, medical assistants, schedulers, credentialing, accounting, and more.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Staffing Services"
        subtitle="Specialized, scalable teams tailored to your business — from IT support to clinical informatics and virtual assistants."
        breadcrumb={[{ label: "Our Services" }]}
      />
      <section className="bg-slate-50 py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Card
                key={service.slug}
                icon={service.icon}
                title={service.title}
                description={service.excerpt}
                href={`/services/${service.slug}`}
                index={i + 1}
              />
            ))}
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
