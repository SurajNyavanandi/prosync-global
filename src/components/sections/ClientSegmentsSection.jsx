import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Section, SectionHeader, Reveal } from "../common";
import { Button, Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui";
import { WHO_WE_SERVE_SEGMENTS, PRIORITY_MARKETS } from "../../data/whoWeServeData";

export default function ClientSegmentsSection() {
  return (
    <Section variant="surface" containerClassName="space-y-12">
      <SectionHeader
        eyebrow="Who We Serve"
        title="Built for Institutional Capital"
        subtitle="Partnering with investment organisations across India, the Middle East, Singapore, and international financial centres."
        action={
          <Button asChild variant="navy" size="sm">
            <Link to="/who-we-serve">
              <span>Explore Client Segments</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {WHO_WE_SERVE_SEGMENTS.map((segment, idx) => (
          <Reveal key={segment.slug} delay={idx * 45}>
            <Link to={`/who-we-serve#${segment.slug}`} className="block h-full">
              <Card className="h-full hover:border-brand-orange/50 hover:shadow-md hover:-translate-y-0.5">
                <CardHeader className="space-y-2">
                  <CardTitle className="type-card-title">{segment.title}</CardTitle>
                  <CardDescription className="type-body-sm">{segment.tagline}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          </Reveal>
        ))}

        {/* Priority Markets Card */}
        <Reveal delay={250}>
          <Card className="h-full bg-gradient-to-br from-brand-navy to-brand-navy-dark text-white border-white/10 shadow-xl">
            <CardContent className="p-6 h-full flex flex-col justify-between space-y-3">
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
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
