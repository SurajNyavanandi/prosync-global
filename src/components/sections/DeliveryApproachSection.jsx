import { Section, SectionHeader, Reveal } from "../common";
import { Card, CardHeader, CardTitle, CardDescription } from "../ui";
import { DELIVERY_STEPS } from "../../data/homeData";

export default function DeliveryApproachSection() {
  return (
    <Section variant="navy-dark" containerClassName="space-y-12">
      <SectionHeader
        dark
        eyebrow="Delivery Approach"
        title="Structured Like an Internal Research Desk"
        subtitle="Disciplined workflow alignment from mandate scoping through senior analytical verification."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {DELIVERY_STEPS.map((item, idx) => (
          <Reveal key={item.step} delay={idx * 60}>
            <Card className="h-full glass-card-dark text-white border-white/12 hover:border-brand-orange/50 hover:-translate-y-0.5">
              <CardHeader className="space-y-3">
                <span className="text-xs font-mono font-bold text-brand-orange-light tracking-widest">
                  STEP {item.step}
                </span>
                <CardTitle className="text-lg text-white">{item.title}</CardTitle>
                <CardDescription className="text-xs sm:text-sm text-slate-300">
                  {item.description}
                </CardDescription>
              </CardHeader>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
