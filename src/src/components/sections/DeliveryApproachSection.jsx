import { Section, SectionHeader, ZigzagRow } from "../common";
import { Card } from "../ui";
import { DELIVERY_STEPS } from "../../data/homeData";
const zigzagResearch = "https://res.cloudinary.com/dfr0zghtc/image/upload/f_auto,q_auto/v1798546005/prosync-global/zigzag_research_1798545069205.jpg";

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
            eyebrow="Delivery Approach"
            title="Structured Like an Internal Research Desk"
            subtitle="Disciplined workflow alignment from mandate scoping through senior analytical verification."
          />

          <div className="space-y-3.5">
            {DELIVERY_STEPS.map((item) => (
              <Card key={item.step} className="p-4 sm:p-5 flex items-start gap-4">
                <span className="w-9 h-9 rounded-full bg-brand-navy text-white text-xs font-semibold font-mono tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                  {item.step}
                </span>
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
