import { useParams, Link } from "react-router-dom";
import { ArrowUpRight, CheckCircle2, ChevronRight, FileText } from "lucide-react";
import { PageLayout } from "../components/layout/PageLayout";
import { ZigzagRow } from "../components/common";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
  Card,
} from "../components/ui";
import { SERVICES_DATA } from "../data/servicesData";
const zigzagResearch = "https://res.cloudinary.com/dfr0zghtc/image/upload/f_auto,q_auto/v1798546005/prosync-global/zigzag_research_1798545069205.jpg";
import {
  trackEvent,
  buildBreadcrumbSchema,
  buildServiceSchema,
  buildFaqSchema,
} from "../utils";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = SERVICES_DATA.find((s) => s.slug === slug) || SERVICES_DATA[0];
  const related = SERVICES_DATA.filter((s) => service.relatedServices.includes(s.slug));

  const serviceSchemas = [
    buildServiceSchema(service),
    buildFaqSchema(service.faqs),
    buildBreadcrumbSchema([
      { name: "Home", url: "https://global.prosyncindia.com/" },
      { name: "Services", url: "https://global.prosyncindia.com/services" },
      { name: service.shortTitle, url: `https://global.prosyncindia.com${service.to}` },
    ]),
  ];

  return (
    <PageLayout
      title={service.seoTitle}
      description={service.seoDescription}
      canonical={`https://global.prosyncindia.com${service.to}`}
      jsonLd={serviceSchemas}
    >
      {/* Simple Light Neutral Gray Header Band */}
      <section className="py-14 sm:py-20 px-6 sm:px-10 lg:px-12 bg-neutral-50 border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto space-y-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-neutral-500">
            <Link to="/" className="hover:text-brand-navy transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/services" className="hover:text-brand-navy transition-colors">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-neutral-700">{service.shortTitle}</span>
          </nav>

          <h1 className="type-hero text-brand-navy max-w-4xl">{service.title}</h1>

          <p className="type-body-lead max-w-3xl text-neutral-600">{service.heroSummary}</p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild variant="navy" size="lg" className="active:scale-[0.98]">
              <Link
                to={`/contact?service=${encodeURIComponent(service.title)}`}
                onClick={() =>
                  trackEvent("cta_click", {
                    cta: "service_detail_enquiry",
                    service: service.slug,
                  })
                }
              >
                <span>{service.ctaLabel}</span>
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

      {/* Scope & Deliverables Elevated Cards */}
      <section className="py-16 sm:py-24 px-6 sm:px-10 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <Card className="h-full p-6 sm:p-8 space-y-5">
              <h2 className="text-xl sm:text-2xl font-heading font-semibold tracking-[-0.02em] text-brand-navy">
                Research Scope
              </h2>
              <ul className="space-y-3.5">
                {service.scope.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-brand-navy shrink-0 mt-1 stroke-[1.75]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="h-full p-6 sm:p-8 space-y-5">
              <h2 className="text-xl sm:text-2xl font-heading font-semibold tracking-[-0.02em] text-brand-navy">
                Typical Deliverables
              </h2>
              <ul className="space-y-3.5">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 leading-relaxed">
                    <FileText className="w-4 h-4 text-brand-navy shrink-0 mt-1 stroke-[1.75]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Zigzag Row: Workflow Text Left | Visual Right */}
          <ZigzagRow
            image={zigzagResearch}
            imageAlt="Executive boardroom for institutional research review"
            reverse={true}
          >
            <div className="space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-medium text-neutral-500 block">
                  Engagement Approach
                </span>
                <h2 className="text-2xl sm:text-3xl font-heading font-semibold tracking-[-0.02em] text-brand-navy">
                  Integrated With Your Investment Workflow
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 leading-[1.7]">
                  {service.engagementApproach}
                </p>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-sm font-heading font-semibold text-brand-navy">
                  Target Users
                </h3>
                <div className="flex flex-wrap gap-2">
                  {service.targetUsers.map((user) => (
                    <Link
                      key={user.to}
                      to={user.to}
                      className="px-3.5 py-2 rounded-full border border-neutral-200 bg-neutral-50 hover:border-brand-navy text-xs font-medium text-brand-navy transition-colors inline-flex items-center gap-1"
                    >
                      <span>{user.label}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-1">
                <Button asChild variant="navy" size="lg" className="active:scale-[0.98]">
                  <Link to={`/contact?service=${encodeURIComponent(service.title)}`}>
                    <span>Discuss Your Research Requirements</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </ZigzagRow>
        </div>
      </section>

      {/* FAQs using Radix Accordion */}
      <section className="py-16 sm:py-24 px-6 sm:px-10 lg:px-12 bg-neutral-50 border-y border-neutral-200/80">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-heading font-semibold tracking-[-0.025em] text-brand-navy">
              {service.shortTitle} FAQs
            </h2>
            <p className="text-sm sm:text-base text-neutral-600">
              Clear answers on scope, deliverables, and engagement structure.
            </p>
          </div>

          <Accordion type="single" collapsible defaultValue="faq-0" className="border-t border-neutral-200">
            {service.faqs.map((faq, idx) => (
              <AccordionItem key={faq.question} value={`faq-${idx}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Related Services Elevated Cards */}
      <section className="py-16 sm:py-20 px-6 sm:px-10 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto space-y-8">
          <h2 className="text-xl font-heading font-semibold text-brand-navy">
            Related Research Verticals &amp; Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {related.map((rel) => (
              <Link key={rel.slug} to={rel.to} className="group block h-full">
                <Card className="h-full p-6 space-y-2.5 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-xs font-medium text-neutral-500 block">
                      Related Service
                    </span>
                    <h3 className="text-base font-heading font-semibold text-brand-navy">
                      {rel.title}
                    </h3>
                    <p className="text-sm text-neutral-600 line-clamp-2 leading-relaxed">
                      {rel.heroSummary}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-brand-navy group-hover:translate-x-0.5 transition-all" />
                </Card>
              </Link>
            ))}

            <Link to="/insights#sample-reports" className="group block h-full">
              <Card className="h-full p-6 space-y-2.5 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-xs font-medium text-neutral-500 block">
                    Illustrative Samples
                  </span>
                  <h3 className="text-base font-heading font-semibold text-brand-navy">
                    Explore Insights &amp; Sample Reports
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Review illustrative deliverable formats and research perspectives.
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-brand-navy group-hover:translate-x-0.5 transition-all" />
              </Card>
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
