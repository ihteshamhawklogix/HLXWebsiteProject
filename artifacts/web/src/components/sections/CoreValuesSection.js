import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";
import { coreValues } from "@/data/coreValues";

export default function CoreValuesSection() {
  return (
    <section className="bg-white py-20">
      <Container>
        <SectionHeading
          eyebrow="What We Stand For"
          title="Our Core Values"
          description="The principles that shape how we protect your data, support our people, and deliver results."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coreValues.map((value) => (
            <div
              key={value.title}
              className="group rounded-2xl border border-slate-100 bg-slate-50/60 p-7 transition-all hover:-translate-y-1 hover:bg-white hover:shadow-card"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-brandred/10 text-brandred transition-colors group-hover:bg-brandred group-hover:text-white">
                <Icon name={value.icon} className="h-7 w-7" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-navy">{value.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
