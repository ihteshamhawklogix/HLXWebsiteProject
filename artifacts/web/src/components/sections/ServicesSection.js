import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { services } from "@/data/services";

export default function ServicesSection({ limit }) {
  const list = limit ? services.slice(0, limit) : services;

  return (
    <section className="bg-slate-50 py-20">
      <Container>
        <SectionHeading
          eyebrow="What We Do"
          title="Our Staffing Services"
          description="From IT support to clinical informatics and virtual assistants, HLX delivers specialized teams tailored to your business."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((service, i) => (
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
        {limit && (
          <div className="mt-12 text-center">
            <Button href="/services" variant="secondary" size="lg">
              View All Services
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
