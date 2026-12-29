import { useEffect, useState } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { ArrowUpRight, CheckCircle2, Globe } from "lucide-react";
import { PageLayout } from "../components/layout/PageLayout";
import { ZigzagRow } from "../components/common";
import {
  Button,
  Card,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "../components/ui";
import { WHO_WE_SERVE_SEGMENTS, PRIORITY_MARKETS } from "../data/whoWeServeData";
import { buildBreadcrumbSchema } from "../utils";
const zigzagMarkets = "https://res.cloudinary.com/dfr0zghtc/image/upload/f_auto,q_auto/v1798546004/prosync-global/zigzag_markets_1798545069851.jpg";
const zigzagAnalytics = "https://res.cloudinary.com/dfr0zghtc/image/upload/f_auto,q_auto/v1798546001/prosync-global/zigzag_analytics_1798545069880.jpg";

export default function WhoWeServe() {
  const { segment } = useParams();
  const { hash } = useLocation();
  const [selectedTab, setSelectedTab] = useState(null);
  const routeSegment = segment || (hash ? hash.replace("#", "") : "");
  const matchedRouteSegment = WHO_WE_SERVE_SEGMENTS.find((s) => s.slug === routeSegment)?.slug;
  const activeTab = selectedTab || matchedRouteSegment || WHO_WE_SERVE_SEGMENTS[0].slug;

  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", url: "https://global.prosyncindia.com/" },
    { name: "Who We Serve", url: "https://global.prosyncindia.com/who-we-serve" },
  ]);

  useEffect(() => {
    if (routeSegment === "markets") {
      const el = document.getElementById("markets");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [routeSegment]);

  return (
    <PageLayout
      title="Who We Serve | Family Offices, PE/VC, AIFs & Asset Managers | Prosync Global"
      description="Prosync Global supports family offices, AIFs, PE/VC funds, asset managers, hedge funds, and investment advisors across India, the Middle East, and Singapore."
      canonical="https://global.prosyncindia.com/who-we-serve"
      jsonLd={breadcrumb}
    >
      {/* Simple Light Neutral Gray Header Band */}
      <section className="py-14 sm:py-20 px-6 sm:px-10 lg:px-12 bg-neutral-50 border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-neutral-500 flex items-center gap-1.5">
            <Link to="/" className="hover:text-brand-navy transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-neutral-700">Who We Serve</span>
          </nav>

          <h1 className="type-hero text-brand-navy">Who We Serve</h1>

          <p className="type-body-lead max-w-3xl text-neutral-600">
            Dedicated institutional research, deal evaluation, and portfolio monitoring tailored to the workflows of public and private-market investors.
          </p>
        </div>
      </section>

      {/* Pure White Radix Tabs with Alternating ZigzagRow Content */}
      <section className="py-16 sm:py-24 px-6 sm:px-10 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <Tabs value={activeTab} onValueChange={setSelectedTab}>
            <TabsList>
              {WHO_WE_SERVE_SEGMENTS.map((item) => (
                <TabsTrigger key={item.slug} value={item.slug}>
                  {item.title}
                </TabsTrigger>
              ))}
            </TabsList>

            {WHO_WE_SERVE_SEGMENTS.map((item, idx) => (
              <TabsContent key={item.slug} value={item.slug} id={item.slug}>
                <div className="pt-4">
                  <ZigzagRow
                    image={idx % 2 === 0 ? zigzagMarkets : zigzagAnalytics}
                    imageAlt="Institutional architectural backdrop"
                    reverse={idx % 2 === 1}
                  >
                    <div className="space-y-5">
                      <span className="text-xs font-mono text-neutral-400 tabular-nums block">
                        Client Segment 0{idx + 1}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-heading font-semibold tracking-[-0.025em] text-brand-navy leading-tight">
                        {item.title}
                      </h2>
                      <p className="text-sm font-medium text-neutral-600 leading-relaxed">
                        {item.tagline}
                      </p>
                      <p className="text-sm sm:text-base text-neutral-600 leading-[1.7]">
                        {item.overview}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        {item.supportAreas.map((area) => (
                          <Card key={area} className="p-3.5 flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-brand-navy shrink-0 mt-0.5 stroke-[1.75]" />
                            <span className="text-xs sm:text-sm text-neutral-800 leading-relaxed">
                              {area}
                            </span>
                          </Card>
                        ))}
                      </div>

                      <div className="pt-2">
                        <Button asChild variant="navy" size="default" className="active:scale-[0.98]">
                          <Link to="/contact">
                            <span>Discuss Requirements</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </ZigzagRow>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Priority Markets Cards */}
      <section id="markets" className="py-16 sm:py-24 px-6 sm:px-10 lg:px-12 bg-neutral-50 border-t border-neutral-200/80">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-heading font-semibold tracking-[-0.025em] text-brand-navy">
              Priority Markets
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-[1.65]">
              Remote institutional research delivery supporting investment teams across India, the Middle East, Singapore, and global financial centres.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {PRIORITY_MARKETS.map((market) => (
              <Card key={market.region} className="h-full p-6 space-y-3">
                <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-brand-navy">
                  <Globe className="w-4 h-4 stroke-[1.75]" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-brand-navy">
                  {market.region}
                </h3>
                <p className="text-sm text-neutral-600 leading-[1.65]">
                  {market.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
