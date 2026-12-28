import { ArrowUpRight } from "lucide-react";
import { Button, SectionHeader, Reveal } from "../common";
import { SERVICE_VERTICALS } from "../../constants/navigation";

export default function ServiceVerticalsGrid() {
  return (
    <section className="py-16 sm:py-20 px-5 sm:px-8 max-w-7xl mx-auto space-y-10">
      <SectionHeader
        eyebrow="Research Verticals"
        title="Six Dedicated Investment Research Practices"
        subtitle="Structured analytical support built for investment committees, deal teams, and portfolio managers."
        action={
          <Button to="/services" variant="outline" size="sm" icon={ArrowUpRight}>
            View All Services
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICE_VERTICALS.map((service, idx) => (
          <Reveal key={service.slug} delay={idx * 50}>
            <div className="h-full rounded-2xl border border-black/8 bg-brand-gray-card hover:bg-white hover:border-brand-orange/40 hover:shadow-md transition-all duration-300 p-6 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <span className="text-[11px] font-mono font-semibold text-brand-orange uppercase tracking-wider">
                  0{idx + 1}
                </span>
                <h3 className="type-card-title text-brand-navy font-semibold">{service.title}</h3>
                <p className="type-body-sm">{service.summary}</p>
              </div>
              <Button to={service.to} variant="outline" size="sm" icon={ArrowUpRight} className="w-fit">
                Explore Vertical
              </Button>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
