import { CheckCircle2 } from "lucide-react";
import { Section, SectionHeader, ZigzagRow } from "../common";
import { Card } from "../ui";
import { DELIVERY_STEPS } from "../../data/homeData";
import { globalCompanyData } from "../../data/globalCompanyData";

const { zigzagResearch } = globalCompanyData.images;

export default function DeliveryApproachSection() {
  return (
    <Section variant="surface">
      <ZigzagRow
        image={zigzagResearch}
        imageAlt="Minimalist executive boardroom overlooking city skyline"
        reverse={true}
      >
        <div className="space-y-7">
          <SectionHeader
            title="Structured Like an Internal Research Desk"
            subtitle="Disciplined workflow alignment from mandate scoping through senior analytical verification."
          />

          <div className="space-y-3.5">
            {DELIVERY_STEPS.map((item) => (
              <Card key={item.step} className="p-4 sm:p-5 flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-full bg-neutral-100 text-brand-navy flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4 stroke-[1.75]" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-heading font-semibold text-brand-navy leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-[1.6]">
                    {item.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </ZigzagRow>
    </Section>
  );
}
