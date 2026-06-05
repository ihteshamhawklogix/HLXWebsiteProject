import PageHero from "@/components/sections/PageHero";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import ContactForm from "@/components/sections/ContactForm";
import { siteData } from "@/data/siteData";
import { contactHero, contactIntro } from "@/data/contact";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with HLX Staffing. Call us 24/7, email our team, or send a message to start building your elite global team today.",
};

const contactCards = [
  {
    icon: "pin",
    label: "Location",
    value: `${siteData.address.line1}, ${siteData.address.line2}`,
    href: siteData.address.mapUrl,
  },
  {
    icon: "phone",
    label: "Call Us 24/7",
    value: siteData.phone,
    href: siteData.phoneHref,
  },
  {
    icon: "mail",
    label: "Email",
    value: siteData.email,
    href: siteData.emailHref,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title={contactHero.title}
        subtitle={contactHero.subtitle}
        breadcrumb={[{ label: "Contact Us" }]}
      />

      <section className="bg-white py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            {contactCards.map((card) => (
              <a
                key={card.label}
                href={card.href}
                target={card.icon === "pin" ? "_blank" : undefined}
                rel={card.icon === "pin" ? "noopener noreferrer" : undefined}
                className="group flex flex-col items-center rounded-2xl border border-slate-100 bg-slate-50/60 p-8 text-center transition-all hover:-translate-y-1 hover:bg-white hover:shadow-card"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brandred text-white">
                  <Icon name={card.icon} className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy">{card.label}</h3>
                <p className="mt-2 text-sm text-slate-600">{card.value}</p>
              </a>
            ))}
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <span className="eyebrow">{contactIntro.eyebrow}</span>
              <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">
                {contactIntro.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {contactIntro.description}
              </p>

              <div className="mt-8 space-y-4">
                {contactIntro.points.map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-white">
                      <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    <p className="text-sm text-slate-600">{point}</p>
                  </div>
                ))}
              </div>

              <div className="mt-10 overflow-hidden rounded-2xl border border-slate-100">
                <iframe
                  title="HLX Staffing location"
                  src="https://www.google.com/maps?q=3823+Tamiami+Trail+E+%231099+Naples+Florida+34112&output=embed"
                  className="h-64 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
