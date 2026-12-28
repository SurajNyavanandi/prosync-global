import { CheckCircle2 } from "lucide-react";
import { SectionHeader, Reveal } from "../common";
import { WHY_PROSYNC_PILLARS } from "../../data/homeData";

export default function WhyProsyncSection() {
  return (
    <section className="py-16 sm:py-20 px-5 sm:px-8 max-w-7xl mx-auto space-y-10">
      <SectionHeader
        eyebrow="Why Prosync Global"
        title="Decision-Support Built on Analytical Rigour"
        subtitle="Designed for institutional investors who value precision, confidentiality, and transparent assumptions."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {WHY_PROSYNC_PILLARS.map((pillar, idx) => (
          <Reveal key={pillar.title} delay={idx * 50}>
            <div className="rounded-2xl border border-black/8 bg-white p-6 flex items-start gap-4 shadow-2xs">
              <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
              <div className="space-y-1.5">
                <h3 className="type-card-title text-brand-navy font-semibold">{pillar.title}</h3>
                <p className="type-body-sm">{pillar.description}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
