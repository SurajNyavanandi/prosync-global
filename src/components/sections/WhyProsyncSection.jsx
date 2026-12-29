import { CheckCircle2 } from "lucide-react";
import { Section, SectionHeader, Reveal } from "../common";
import { Card, CardContent } from "../ui";
import { WHY_PROSYNC_PILLARS } from "../../data/homeData";

export default function WhyProsyncSection() {
  return (
    <Section variant="light" containerClassName="space-y-10">
      <SectionHeader
        eyebrow="Why Prosync Global"
        title="Decision-Support Built on Analytical Rigour"
        subtitle="Designed for institutional investors who value precision, confidentiality, and transparent assumptions."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {WHY_PROSYNC_PILLARS.map((pillar, idx) => (
          <Reveal key={pillar.title} delay={idx * 50}>
            <Card className="h-full hover:border-brand-orange/40 hover:shadow-md">
              <CardContent className="p-6 flex items-start gap-4">
                <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <h3 className="type-card-title text-brand-navy font-semibold">{pillar.title}</h3>
                  <p className="type-body-sm">{pillar.description}</p>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
