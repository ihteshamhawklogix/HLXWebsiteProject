import PageHero from "@/components/sections/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import { careersHero, whyWorkSection, openingsSection } from "@/data/careers";

export const metadata = {
  title: "Build Your Career",
  description:
    "Join HLX Staffing and build a rewarding career with a global leader in elite staffing solutions. Explore why our people love working with us and apply today.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        title={careersHero.title}
        subtitle={careersHero.subtitle}
        breadcrumb={[{ label: "Build your career" }]}
      />

      <section id="why-work" className="scroll-mt-24 bg-white py-20">
        <Container>
          <SectionHeading
            eyebrow={whyWorkSection.eyebrow}
            title={whyWorkSection.title}
            description={whyWorkSection.description}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyWorkSection.perks.map((perk) => (
              <div key={perk.title} className="rounded-2xl border border-slate-100 bg-slate-50/60 p-7 transition-shadow hover:shadow-card">
                <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-navy text-gold">
                  <Icon name={perk.icon} className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy">{perk.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{perk.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="apply" className="scroll-mt-24 bg-slate-50 py-20">
        <Container>
          <SectionHeading
            eyebrow={openingsSection.eyebrow}
            title={openingsSection.title}
            description={openingsSection.description}
          />
          <div className="mx-auto mt-12 max-w-3xl space-y-4">
            {openingsSection.openings.map((job) => (
              <div
                key={job.role}
                className="flex flex-col gap-4 rounded-xl border border-slate-100 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3 className="text-base font-bold text-navy">{job.role}</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {job.area} · {job.type}
                  </p>
                </div>
                <Button href="/contact-us" variant="outline-navy" size="sm">
                  Apply Now
                </Button>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button href="/contact-us" variant="primary" size="lg">
              Send Us Your Resume
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
