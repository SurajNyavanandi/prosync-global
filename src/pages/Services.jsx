import { ArrowUpRight, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { PageLayout } from "../components/layout/PageLayout";
import { SectionHeader, Reveal } from "../components/common";
import { Badge, Button, Card, CardContent, CardFooter, CardHeader, CardTitle, Separator } from "../components/ui";
import { SERVICES_DATA } from "../data/servicesData";
import { trackEvent, buildBreadcrumbSchema } from "../utils";

export default function Services() {
  const servicesBreadcrumb = buildBreadcrumbSchema([
    { name: "Home", url: "https://global.prosyncindia.com/" },
    { name: "Services", url: "https://global.prosyncindia.com/services" },
  ]);

  return (
    <PageLayout
      title="Investment Research Services | Prosync Global"
      description="Explore Prosync Global's six institutional investment research verticals: Equity Research, IC Reports, Due Diligence, Private Markets, Financial Modelling, and Portfolio Monitoring."
      canonical="https://global.prosyncindia.com/services"
      jsonLd={servicesBreadcrumb}
    >
      {/* Hero */}
      <section className="py-16 sm:py-20 px-5 sm:px-8 border-b border-black/5 fintech-grid-bg">
        <div className="max-w-6xl mx-auto space-y-5">
          <Badge>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
            Institutional Capabilities
          </Badge>
          <h1 className="type-hero text-brand-navy max-w-4xl">
            Six Specialized Investment Research Verticals
          </h1>
          <p className="type-body-lead max-w-3xl">
            Prosync Global operates as an extended research team across public equities, private markets, transaction diligence, financial modelling, and ongoing portfolio monitoring.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild variant="default" size="lg">
              <Link
                to="/contact"
                onClick={() =>
                  trackEvent("cta_click", {
                    cta: "discuss_research_requirements",
                    location: "services_overview",
                  })
                }
              >
                <span>Discuss Your Research Requirements</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link to="/insights#sample-reports">
                <FileText className="w-4 h-4" />
                <span>Request a Sample Report</span>
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Six Vertical Cards */}
      <section className="py-16 px-5 sm:px-8 max-w-7xl mx-auto space-y-10">
        <SectionHeader
          eyebrow="Service Verticals"
          title="Select a Research Practice"
          subtitle="Each vertical has a dedicated scope, standard deliverables, and engagement model."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service, idx) => (
            <Reveal key={service.slug} delay={idx * 45}>
              <Card className="h-full flex flex-col justify-between hover:border-brand-orange/40 hover:shadow-md hover:-translate-y-0.5">
                <CardHeader className="space-y-3">
                  <span className="text-[11px] font-mono font-semibold text-brand-orange uppercase tracking-wider">
                    Vertical 0{idx + 1}
                  </span>
                  <CardTitle className="type-card-title">{service.title}</CardTitle>
                  <p className="type-body-sm leading-relaxed">{service.heroSummary}</p>

                  <Separator className="my-2" />
                  <div className="space-y-1.5">
                    <h3 className="text-[11px] font-mono uppercase tracking-wider text-brand-text-light font-semibold">
                      Key Deliverables
                    </h3>
                    <ul className="space-y-1 text-xs text-brand-text-dark">
                      {service.deliverables.slice(0, 3).map((d) => (
                        <li key={d} className="truncate">
                          • {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardHeader>

                <CardFooter>
                  <Button asChild variant="navy" size="sm">
                    <Link to={service.to}>
                      <span>View Scope &amp; FAQs</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Contextual Internal Links */}
      <section className="py-14 px-5 sm:px-8 bg-brand-gray-surface border-t border-black/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="type-subheading text-brand-navy font-semibold">
              Explore by Client Type or Review Illustrative Deliverables
            </h2>
            <p className="type-body-sm">
              See how our research vertical capabilities map to Family Offices, PE/VC funds, AIFs, Asset Managers, and Hedge Funds.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/who-we-serve"
              className="px-4 py-2.5 rounded-full bg-white border border-black/10 text-xs font-semibold text-brand-navy hover:border-brand-orange hover:text-brand-orange transition-colors shadow-2xs"
            >
              Who We Serve →
            </Link>
            <Link
              to="/insights#sample-reports"
              className="px-4 py-2.5 rounded-full bg-white border border-black/10 text-xs font-semibold text-brand-navy hover:border-brand-orange hover:text-brand-orange transition-colors shadow-2xs"
            >
              Illustrative Sample Reports →
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
