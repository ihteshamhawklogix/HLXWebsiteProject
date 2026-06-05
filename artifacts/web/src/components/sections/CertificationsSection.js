import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";
import { certifications, trustBadges } from "@/data/coreValues";

export default function CertificationsSection() {
  return (
    <section className="bg-slate-50 py-20">
      <Container>
        <SectionHeading
          eyebrow="Certified Excellence"
          title="Our Quality & Security Certifications"
          description="HLX Staffing proudly holds internationally recognized dual certifications — a firm commitment to delivering secure, high-quality staffing solutions that meet global standards."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {certifications.map((cert) => (
            <div
              key={cert.standard}
              className="flex items-center gap-6 rounded-2xl border border-slate-100 bg-white p-7 shadow-card"
            >
              <span className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-xl bg-navy text-white">
                <Icon name={cert.icon} className="h-8 w-8 text-gold" />
                <span className="mt-1 text-xs font-bold">{cert.standard}</span>
              </span>
              <div>
                <h3 className="text-lg font-bold text-navy">{cert.system}</h3>
                <p className="mt-1 text-sm font-semibold text-brandred">{cert.standard}</p>
                <p className="mt-2 text-xs text-slate-500">{cert.certNo}</p>
                <p className="text-xs font-medium text-slate-600">✓ {cert.note}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustBadges.map((badge) => (
            <div key={badge.title} className="rounded-xl border border-slate-100 bg-white p-5 text-center">
              <h4 className="text-sm font-bold text-navy">{badge.title}</h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">{badge.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
