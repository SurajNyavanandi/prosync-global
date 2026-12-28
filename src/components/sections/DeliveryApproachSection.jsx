import { AppleCard, SectionHeader, Reveal } from "../common";
import { DELIVERY_STEPS } from "../../data/homeData";

export default function DeliveryApproachSection() {
  return (
    <section className="py-16 sm:py-20 px-5 sm:px-8 bg-brand-navy-dark text-white">
      <div className="max-w-7xl mx-auto space-y-12">
        <SectionHeader
          dark
          eyebrow="Delivery Approach"
          title="Structured Like an Internal Research Desk"
          subtitle="Disciplined workflow alignment from mandate scoping through senior analytical verification."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DELIVERY_STEPS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 60}>
              <AppleCard className="h-full space-y-3">
                <span className="text-xs font-mono font-bold text-brand-orange-light tracking-widest">
                  STEP {item.step}
                </span>
                <h3 className="text-lg font-heading font-semibold text-white">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </AppleCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
