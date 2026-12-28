import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowUpRight, CheckCircle2, ChevronDown, ChevronRight, FileText } from "lucide-react";
import { PageLayout } from "../components/layout/PageLayout";
import { Badge, Button, SectionHeader, Reveal } from "../components/common";
import { SERVICES_DATA } from "../data/servicesData";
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
  const [openFaq, setOpenFaq] = useState(0);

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
      {/* Breadcrumb & Hero */}
      <section className="py-14 sm:py-20 px-5 sm:px-8 border-b border-black/5 fintech-grid-bg">
        <div className="max-w-5xl mx-auto space-y-5">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-brand-text-light">
            <Link to="/" className="hover:text-brand-navy transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/services" className="hover:text-brand-navy transition-colors">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-brand-navy font-medium">{service.shortTitle}</span>
          </nav>

          <Badge variant="navy" dot>
            Service Vertical
          </Badge>

          <h1 className="type-hero text-brand-navy">{service.title}</h1>

          <p className="type-body-lead max-w-3xl">{service.heroSummary}</p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              to={`/contact?service=${encodeURIComponent(service.title)}`}
              variant="primary"
              size="lg"
              icon={ArrowUpRight}
              onClick={() =>
                trackEvent("cta_click", {
                  cta: "service_detail_enquiry",
                  service: service.slug,
                })
              }
            >
              {service.ctaLabel}
            </Button>
            <Button to="/insights#sample-reports" variant="secondary" size="lg" icon={FileText}>
              Request a Sample Report
            </Button>
          </div>
        </div>
      </section>

      {/* Scope & Typical Deliverables */}
      <section className="py-16 px-5 sm:px-8 max-w-5xl mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal>
            <div className="h-full rounded-2xl border border-black/8 bg-white p-6 sm:p-8 space-y-4 shadow-2xs">
              <h2 className="text-xl sm:text-2xl font-heading font-semibold text-brand-navy">
                Research Scope
              </h2>
              <ul className="space-y-3">
                {service.scope.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-brand-text-dark">
                    <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="h-full rounded-2xl border border-black/8 bg-brand-gray-card p-6 sm:p-8 space-y-4">
              <h2 className="text-xl sm:text-2xl font-heading font-semibold text-brand-navy">
                Typical Deliverables
              </h2>
              <ul className="space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-brand-text-dark">
                    <FileText className="w-4 h-4 text-brand-navy shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Target Users & Engagement Approach */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 rounded-2xl border border-black/8 bg-white p-6 sm:p-7 space-y-4">
            <h2 className="text-lg font-heading font-semibold text-brand-navy">Target Users</h2>
            <p className="type-body-sm">
              Client organisations that regularly engage this research vertical:
            </p>
            <div className="flex flex-col gap-2">
              {service.targetUsers.map((user) => (
                <Link
                  key={user.to}
                  to={user.to}
                  className="px-3.5 py-2.5 rounded-xl bg-brand-gray-surface hover:bg-brand-navy hover:text-white text-xs font-semibold text-brand-navy transition-colors flex items-center justify-between"
                >
                  <span>{user.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>

          <div className="md:col-span-7 rounded-2xl bg-brand-navy text-white p-6 sm:p-8 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-brand-orange-light font-semibold">
                Engagement Approach
              </span>
              <h2 className="text-xl sm:text-2xl font-heading font-semibold text-white">
                Integrated With Your Investment Workflow
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed">{service.engagementApproach}</p>
            </div>
            <div className="pt-2">
              <Button
                to={`/contact?service=${encodeURIComponent(service.title)}`}
                variant="primary"
                size="md"
                icon={ArrowUpRight}
              >
                Discuss Your Research Requirements
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Natural-Language GEO FAQs */}
      <section className="py-16 px-5 sm:px-8 bg-brand-gray-surface border-y border-black/5">
        <div className="max-w-4xl mx-auto space-y-8">
          <SectionHeader
            eyebrow="Frequently Asked Questions"
            title={`${service.shortTitle} FAQs`}
            subtitle="Clear answers on scope, deliverables, and engagement structure."
          />

          <div className="space-y-3">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl bg-white border border-black/8 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <h3 className="text-sm sm:text-base font-heading font-semibold text-brand-navy">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`w-4 h-4 text-brand-orange shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-brand-text-muted leading-relaxed border-t border-black/5 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Services & Insights Links */}
      <section className="py-14 px-5 sm:px-8 max-w-5xl mx-auto space-y-6">
        <h2 className="type-subheading text-brand-navy font-semibold">
          Related Research Verticals &amp; Resources
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {related.map((rel) => (
            <Link
              key={rel.slug}
              to={rel.to}
              className="rounded-2xl border border-black/8 bg-white p-5 hover:border-brand-orange/50 transition-colors space-y-2"
            >
              <span className="text-[10px] font-mono uppercase tracking-wider text-brand-orange font-semibold">
                Related Service
              </span>
              <h3 className="text-sm font-heading font-semibold text-brand-navy">{rel.title}</h3>
              <p className="text-xs text-brand-text-light line-clamp-2">{rel.heroSummary}</p>
            </Link>
          ))}

          <Link
            to="/insights#sample-reports"
            className="rounded-2xl border border-brand-navy/15 bg-brand-gray-card p-5 hover:border-brand-orange/50 transition-colors space-y-2"
          >
            <span className="text-[10px] font-mono uppercase tracking-wider text-brand-navy font-semibold">
              Illustrative Samples
            </span>
            <h3 className="text-sm font-heading font-semibold text-brand-navy">
              Explore Insights &amp; Sample Reports
            </h3>
            <p className="text-xs text-brand-text-light">
              Review illustrative deliverable formats and research perspectives.
            </p>
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}
