import {
  ArrowUpRight,
  ChevronRight,
  FileText,
  TrendingUp,
  FileSpreadsheet,
  SearchCheck,
  Briefcase,
  Calculator,
  LineChart,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PageLayout } from "../components/layout/PageLayout";
import { Button, Card, CardHeader, CardTitle, CardDescription, CardFooter } from "../components/ui";
import { SERVICES_DATA } from "../data/servicesData";
import { trackEvent, buildBreadcrumbSchema } from "../utils";
import { globalCompanyData } from "../data/globalCompanyData";

const {
  heroArchitecture,
  zigzagResearch,
  zigzagMarkets,
  zigzagAnalytics,
  zigzagGlobal,
  aboutArchitecture,
} = globalCompanyData.images;

const CARD_MEDIA = [
  { icon: TrendingUp, img: heroArchitecture, alt: "Contemporary limestone and glass building facade" },
  { icon: FileSpreadsheet, img: zigzagResearch, alt: "Executive boardroom overlooking city skyline" },
  { icon: SearchCheck, img: zigzagAnalytics, alt: "Bright limestone and glass architectural atrium" },
  { icon: Briefcase, img: zigzagMarkets, alt: "Financial district towers rising in morning mist" },
  { icon: Calculator, img: aboutArchitecture, alt: "Geometric steel and limestone corporate pavilion" },
  { icon: LineChart, img: zigzagGlobal, alt: "Glass skybridge connecting two modern offices" },
];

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
      {/* Clean Inner Page Header Band */}
      <section className="py-7 sm:py-9 px-4 sm:px-8 lg:px-12 bg-neutral-50 border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto space-y-2.5">
          <h1 className="type-page-title text-brand-navy max-w-3xl">
            Six Specialized Investment Research Verticals
          </h1>

          <p className="text-sm sm:text-base max-w-2xl text-neutral-600 leading-[1.6]">
            Prosync Global operates as an extended research team across public equities, private markets, transaction diligence, financial modelling, and ongoing portfolio monitoring.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild variant="navy" size="lg" className="active:scale-[0.98]">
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
            <Button asChild variant="secondary" size="lg" className="active:scale-[0.98]">
              <Link to="/insights#sample-reports">
                <FileText className="w-4 h-4" />
                <span>Request a Sample Report</span>
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Staggered 3-Column Rounded-2xl Card Grid */}
      <section className="py-8 sm:py-12 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {SERVICES_DATA.map((service, idx) => {
              const { icon: Icon, img, alt } = CARD_MEDIA[idx % CARD_MEDIA.length];
              return (
                <motion.div
                  key={service.slug}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full"
                >
                  <Card className="group h-full flex flex-col overflow-hidden">
                    <div className="w-full aspect-[16/10] bg-neutral-100 overflow-hidden shrink-0">
                      <img
                        src={img}
                        alt={alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <CardHeader className="flex-1 space-y-3">
                      <div className="w-8 h-8 rounded-lg bg-neutral-100 text-brand-navy flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 stroke-[1.75]" />
                      </div>
                      <CardTitle className="text-lg leading-snug">
                        {service.title}
                      </CardTitle>
                      <CardDescription className="text-sm leading-[1.6]">
                        {service.heroSummary}
                      </CardDescription>
                      <div className="pt-2 space-y-1">
                        <h4 className="text-xs font-medium text-neutral-500">
                          Key Deliverables
                        </h4>
                        <ul className="space-y-1 text-xs text-neutral-700">
                          {service.deliverables.slice(0, 3).map((d) => (
                            <li key={d} className="truncate">
                              • {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardHeader>
                    <CardFooter className="pt-0">
                      <Button asChild variant="navy" size="sm" className="w-full justify-between active:scale-[0.98]">
                        <Link to={service.to}>
                          <span>View Scope &amp; FAQs</span>
                          <ChevronRight className="w-4 h-4" />
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer Contextual Links */}
      <section className="py-8 sm:py-10 px-4 sm:px-8 lg:px-12 bg-neutral-50 border-t border-neutral-200/80">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <h2 className="text-lg sm:text-xl font-heading font-semibold text-brand-navy max-w-xl">
            Explore by Client Type or Sample Reports
          </h2>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/who-we-serve"
              className="px-5 py-2.5 rounded-full bg-white border border-neutral-200 shadow-[0_1px_3px_rgba(11,31,51,0.05)] text-xs font-semibold text-brand-navy hover:border-brand-navy transition-colors inline-flex items-center gap-1"
            >
              <span>Who We Serve →</span>
            </Link>
            <Link
              to="/insights#sample-reports"
              className="px-5 py-2.5 rounded-full bg-white border border-neutral-200 shadow-[0_1px_3px_rgba(11,31,51,0.05)] text-xs font-semibold text-brand-navy hover:border-brand-navy transition-colors inline-flex items-center gap-1"
            >
              <span>Sample Reports →</span>
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
