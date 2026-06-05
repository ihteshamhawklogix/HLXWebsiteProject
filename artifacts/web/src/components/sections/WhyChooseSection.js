import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import { whyChoose } from "@/data/whyChoose";

export default function WhyChooseSection() {
  return (
    <section id="why-choose" className="scroll-mt-24 bg-white py-20">
      <Container>
        <SectionHeading
          eyebrow="Why HLX"
          title="Why Choose HLX Staffing?"
          description="A trusted partner committed to excellence, adaptability, and precision for businesses worldwide."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {whyChoose.map((item) => (
            <div
              key={item.title}
              className="flex gap-5 rounded-2xl border border-slate-100 bg-slate-50/60 p-7 transition-shadow hover:shadow-card"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-navy text-white">
                <Icon name={item.icon} className="h-7 w-7" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-navy">{item.title}</h3>
                <ul className="mt-3 space-y-2">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2 text-sm leading-relaxed text-slate-600">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brandred" strokeWidth={2.5} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Button href="/about-us" variant="secondary" size="lg">
            Explore More
          </Button>
          <Button href="/contact-us" variant="primary" size="lg">
            Become Our Client
          </Button>
        </div>
      </Container>
    </section>
  );
}
