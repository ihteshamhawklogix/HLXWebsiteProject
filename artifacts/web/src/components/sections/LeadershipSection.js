import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { leadership } from "@/data/leadership";

function initials(name) {
  return name
    .replace(/,.*$/, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function LeadershipSection() {
  return (
    <section id="leadership" className="scroll-mt-24 bg-slate-50 py-20">
      <Container>
        <SectionHeading
          eyebrow="Meet the Team"
          title="Our Leadership"
          description="A multidisciplinary team of experienced partners guiding HLX Staffing's mission of global excellence."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {leadership.map((person) => (
            <div
              key={person.name}
              className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-card transition-transform hover:-translate-y-1"
            >
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-navy-gradient text-xl font-bold text-gold">
                {initials(person.name)}
              </span>
              <h3 className="mt-4 text-base font-bold text-navy">{person.name}</h3>
              <p className="mt-1 text-sm text-brandred">{person.role}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
