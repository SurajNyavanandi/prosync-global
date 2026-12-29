import { useEffect } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { ArrowUpRight, CheckCircle2, Globe } from "lucide-react";
import { PageLayout } from "../components/layout/PageLayout";
import { SectionHeader, Reveal } from "../components/common";
import { Badge, Button, Card, CardContent, Separator } from "../components/ui";
import { WHO_WE_SERVE_SEGMENTS, PRIORITY_MARKETS } from "../data/whoWeServeData";
import { buildBreadcrumbSchema } from "../utils";

export default function WhoWeServe() {
  const { segment } = useParams();
  const { hash } = useLocation();
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", url: "https://global.prosyncindia.com/" },
    { name: "Who We Serve", url: "https://global.prosyncindia.com/who-we-serve" },
  ]);

  useEffect(() => {
    const targetId = segment || (hash ? hash.replace("#", "") : "");
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [segment, hash]);

  return (
    <PageLayout
      title="Who We Serve | Family Offices, PE/VC, AIFs & Asset Managers | Prosync Global"
      description="Prosync Global supports family offices, AIFs, PE/VC funds, asset managers, hedge funds, and investment advisors across India, the Middle East, and Singapore."
      canonical="https://global.prosyncindia.com/who-we-serve"
      jsonLd={breadcrumb}
    >
      {/* Header */}
      <section className="py-16 sm:py-20 px-5 sm:px-8 border-b border-black/5 fintech-grid-bg">
        <div className="max-w-5xl mx-auto space-y-5">
          <Badge>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
            Client Segments
          </Badge>
          <h1 className="type-hero text-brand-navy">Who We Serve</h1>
          <p className="type-body-lead max-w-3xl">
            Dedicated institutional research, deal evaluation, and portfolio monitoring tailored to the workflows of public and private-market investors.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {WHO_WE_SERVE_SEGMENTS.map((item) => (
              <a
                key={item.slug}
                href={`#${item.slug}`}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white border border-black/10 text-brand-navy hover:border-brand-orange hover:text-brand-orange transition-colors shadow-2xs"
              >
                {item.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Segment Sections */}
      <section className="py-14 px-5 sm:px-8 max-w-6xl mx-auto space-y-8">
        {WHO_WE_SERVE_SEGMENTS.map((item, idx) => (
          <Reveal key={item.slug} delay={idx * 40}>
            <Card
              id={item.slug}
              className="scroll-mt-28 rounded-3xl hover:shadow-md"
            >
              <CardContent className="p-7 sm:p-9 space-y-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-brand-orange font-semibold">
                      Client Segment 0{idx + 1}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-brand-navy">
                      {item.title}
                    </h2>
                    <p className="text-sm font-medium text-brand-text-muted">{item.tagline}</p>
                  </div>
                  <Button asChild variant="navy" size="sm" className="shrink-0">
                    <Link to="/contact">
                      <span>Discuss Requirements</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </Button>
                </div>

                <Separator />

                <p className="type-body">{item.overview}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {item.supportAreas.map((area) => (
                    <div
                      key={area}
                      className="flex items-start gap-2.5 rounded-xl bg-brand-gray-card border border-black/5 p-3.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-brand-text-dark">{area}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </section>

      {/* Priority Markets */}
      <section id="markets" className="py-16 px-5 sm:px-8 bg-gradient-to-br from-brand-navy to-brand-navy-dark text-white">
        <div className="max-w-6xl mx-auto space-y-10">
          <SectionHeader
            dark
            eyebrow="Geographic Focus"
            title="Priority Markets"
            subtitle="Remote institutional research delivery supporting investment teams across India, the Middle East, Singapore, and global financial centres."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRIORITY_MARKETS.map((market) => (
              <Card
                key={market.region}
                className="glass-card-dark text-white border-white/12"
              >
                <CardContent className="p-6 space-y-2.5">
                  <div className="flex items-center gap-2 text-brand-orange-light">
                    <Globe className="w-4 h-4" />
                    <h3 className="text-lg font-heading font-semibold text-white">{market.region}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {market.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
