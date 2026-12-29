import { ArrowUpRight, Building2, ChevronRight, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import { Section, SectionHeader, ZigzagRow } from "../common";
import { Button, Card, CardContent } from "../ui";
import { WHO_WE_SERVE_SEGMENTS, PRIORITY_MARKETS } from "../../data/whoWeServeData";
const zigzagMarkets = "https://res.cloudinary.com/dfr0zghtc/image/upload/f_auto,q_auto/v1798546004/prosync-global/zigzag_markets_1798545069851.jpg";

export default function ClientSegmentsSection() {
  return (
    <Section variant="light" containerClassName="space-y-12">
      <ZigzagRow
        image={zigzagMarkets}
        imageAlt="Modern financial district glass towers rising in morning mist"
        reverse={false}
      >
        <div className="space-y-7">
          <SectionHeader
            eyebrow="Who We Serve"
            title="Built for Institutional Capital"
            subtitle="Partnering with investment organisations across India, the Middle East, Singapore, and international financial centres."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-stretch">
            {WHO_WE_SERVE_SEGMENTS.map((segment) => (
              <Link
                key={segment.slug}
                to={`/who-we-serve#${segment.slug}`}
                className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy rounded-2xl"
              >
                <Card className="h-full p-4 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <Building2 className="w-4 h-4 text-brand-slate shrink-0 stroke-[1.75]" />
                      <h3 className="text-sm font-heading font-semibold text-brand-navy truncate">
                        {segment.title}
                      </h3>
                    </div>
                    <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-brand-navy group-hover:translate-x-0.5 transition-all shrink-0" />
                  </div>
                  <p className="text-xs text-neutral-600 leading-relaxed line-clamp-2">
                    {segment.tagline}
                  </p>
                </Card>
              </Link>
            ))}
          </div>

          <div className="pt-1">
            <Button asChild variant="navy" size="default" className="active:scale-[0.98]">
              <Link to="/who-we-serve">
                <span>Explore Client Segments</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </ZigzagRow>

      {/* Priority Markets Card */}
      <Card className="bg-brand-navy text-white border-brand-navy hover:-translate-y-0.5">
        <CardContent className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-3xl">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0 text-white">
              <Globe className="w-4 h-4 stroke-[1.75]" />
            </div>
            <div className="space-y-1.5">
              <span className="text-xs font-medium tracking-[0.08em] uppercase text-slate-300 block">
                Priority Markets
              </span>
              <h3 className="text-lg sm:text-xl font-heading font-semibold text-white">
                {PRIORITY_MARKETS.map((m) => m.region).join(" • ")}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Cross-border institutional research delivery supporting investment mandates across key global financial centres.
              </p>
            </div>
          </div>
          <Link
            to="/who-we-serve#markets"
            className="text-sm font-medium text-white hover:text-slate-200 inline-flex items-center gap-1.5 shrink-0 w-fit transition-colors"
          >
            <span>View Market Coverage</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </CardContent>
      </Card>
    </Section>
  );
}
