import {
  ArrowUpRight,
  TrendingUp,
  FileSpreadsheet,
  SearchCheck,
  Briefcase,
  Calculator,
  LineChart,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Section, SectionHeader, Reveal } from "../common";
import { Button } from "../ui";
import { SERVICE_VERTICALS } from "../../constants/navigation";

const ICON_MAP = [
  TrendingUp,
  FileSpreadsheet,
  SearchCheck,
  Briefcase,
  Calculator,
  LineChart,
];

export default function ServiceVerticalsGrid() {
  return (
    <Section variant="navy-dark" containerClassName="space-y-12">
      <SectionHeader
        dark
        eyebrow="Research Verticals"
        title="Six Dedicated Investment Research Practices"
        subtitle="Structured analytical support built for investment committees, deal teams, and portfolio managers."
        action={
          <Button asChild variant="secondary" size="sm">
            <Link to="/services">
              <span>View All Services</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 pt-2">
        {SERVICE_VERTICALS.map((service, idx) => {
          const Icon = ICON_MAP[idx];
          return (
            <Reveal key={service.slug} delay={idx * 45}>
              <Link
                to={service.to}
                className="group block space-y-2.5 rounded-2xl p-4 -m-4 hover:bg-white/[0.04] transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-brand-orange shrink-0" />
                  <h3 className="text-base font-heading font-semibold text-white group-hover:text-brand-orange-light transition-colors">
                    {service.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {service.summary}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-orange-light pt-1">
                  <span>Explore Vertical</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
