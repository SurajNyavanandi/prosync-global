import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button, SectionHeader, Reveal } from "../common";
import { WHO_WE_SERVE_SEGMENTS, PRIORITY_MARKETS } from "../../data/whoWeServeData";

export default function ClientSegmentsSection() {
  return (
    <section className="py-16 sm:py-20 px-5 sm:px-8 bg-brand-gray-surface border-y border-black/5">
      <div className="max-w-7xl mx-auto space-y-12">
        <SectionHeader
          eyebrow="Who We Serve"
          title="Built for Institutional Capital"
          subtitle="Partnering with investment organisations across India, the Middle East, Singapore, and international financial centres."
          action={
            <Button to="/who-we-serve" variant="navy" size="sm" icon={ArrowUpRight}>
              Explore Client Segments
            </Button>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHO_WE_SERVE_SEGMENTS.map((segment, idx) => (
            <Reveal key={segment.slug} delay={idx * 45}>
              <Link
                to={`/who-we-serve#${segment.slug}`}
                className="block h-full rounded-2xl bg-white border border-black/8 p-6 hover:border-brand-orange/50 hover:shadow-sm transition-all space-y-2"
              >
                <h3 className="type-card-title text-brand-navy font-semibold">{segment.title}</h3>
                <p className="type-body-sm">{segment.tagline}</p>
              </Link>
            </Reveal>
          ))}

          {/* Priority Markets Card */}
          <Reveal delay={250}>
            <div className="h-full rounded-2xl bg-brand-navy text-white p-6 flex flex-col justify-between space-y-3">
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-brand-orange-light font-semibold">
                  Priority Markets
                </span>
                <h3 className="text-lg font-heading font-semibold text-white">
                  {PRIORITY_MARKETS.map((m) => m.region).join(" • ")}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Cross-border institutional research delivery supporting investment mandates across key global financial centres.
                </p>
              </div>
              <Link
                to="/who-we-serve#markets"
                className="text-xs font-semibold text-brand-orange-light hover:underline inline-flex items-center gap-1"
              >
                <span>View Market Coverage</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
