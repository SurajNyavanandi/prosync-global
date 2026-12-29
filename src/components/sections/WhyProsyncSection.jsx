import { CheckCircle2 } from "lucide-react";
import { Section, SectionHeader, ZigzagRow } from "../common";
import { Card } from "../ui";
import { WHY_PROSYNC_PILLARS } from "../../data/homeData";
const aboutArchitecture = "https://res.cloudinary.com/dfr0zghtc/image/upload/f_auto,q_auto/v1798545996/prosync-global/about_architecture_1798543815862.jpg";

export default function WhyProsyncSection() {
  return (
    <Section variant="light">
      <ZigzagRow
        image={aboutArchitecture}
        imageAlt="Minimalist geometric steel and limestone corporate pavilion"
        reverse={false}
      >
        <div className="space-y-7">
          <SectionHeader
            eyebrow="Why Prosync Global"
            title="Decision-Support Built on Analytical Rigour"
            subtitle="Designed for institutional investors who value precision, confidentiality, and transparent assumptions."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            {WHY_PROSYNC_PILLARS.map((pillar) => (
              <Card key={pillar.title} className="h-full p-5 space-y-2.5">
                <div className="w-9 h-9 rounded-full bg-neutral-100 text-brand-navy flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 stroke-[1.75]" />
                </div>
                <h3 className="text-base font-heading font-semibold text-brand-navy leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-[1.6]">
                  {pillar.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </ZigzagRow>
    </Section>
  );
}
