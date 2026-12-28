import { FileText, ArrowUpRight } from "lucide-react";
import { PageLayout } from "../components/layout/PageLayout";
import { Badge, Button, SectionHeader } from "../components/common";
import { FEATURED_INSIGHTS_PREVIEW, SAMPLE_REPORTS_PREVIEW } from "../data/homeData";
import {
  buildBreadcrumbSchema,
  buildArticleSchema,
  trackSampleReportRequest,
} from "../utils";

export default function Insights() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", url: "https://global.prosyncindia.com/" },
      { name: "Insights", url: "https://global.prosyncindia.com/insights" },
    ]),
    ...FEATURED_INSIGHTS_PREVIEW.map((item) =>
      buildArticleSchema({
        ...item,
        datePublished: "2026-12-01",
        authorName: "Prosync Global Research Team",
      })
    ),
  ];

  return (
    <PageLayout
      title="Insights & Illustrative Sample Reports | Prosync Global"
      description="Original investment research perspectives, sector analysis, and clearly labeled illustrative sample reports from Prosync Global."
      canonical="https://global.prosyncindia.com/insights"
      jsonLd={schemas}
    >
      <section className="py-16 sm:py-20 px-5 sm:px-8 border-b border-black/5 fintech-grid-bg">
        <div className="max-w-5xl mx-auto space-y-5">
          <Badge variant="navy" dot>
            Insights &amp; Samples
          </Badge>
          <h1 className="type-hero text-brand-navy">
            Research Perspectives &amp; Illustrative Sample Reports
          </h1>
          <p className="type-body-lead max-w-3xl">
            Analytical frameworks, sector perspectives, and clearly labeled illustrative sample deliverables from our research desk.
          </p>
        </div>
      </section>

      <section className="py-16 px-5 sm:px-8 max-w-6xl mx-auto space-y-10">
        <SectionHeader
          eyebrow="Research Perspectives"
          title="Published Analytical Notes"
          subtitle="Attributed to the Prosync Global Research Team with clear publication context."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURED_INSIGHTS_PREVIEW.map((item) => (
            <article
              key={item.slug}
              className="rounded-2xl border border-black/8 bg-white p-6 flex flex-col justify-between gap-4 shadow-2xs"
            >
              <div className="space-y-2.5">
                <Badge variant="navy" size="xs">
                  {item.category}
                </Badge>
                <h2 className="type-card-title text-brand-navy font-semibold">{item.title}</h2>
                <p className="type-body-sm">{item.summary}</p>
              </div>
              <div className="text-[11px] font-mono text-brand-text-light pt-2 border-t border-black/5">
                Prosync Global Research Team • {item.date}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="sample-reports" className="py-16 px-5 sm:px-8 bg-brand-gray-surface border-t border-black/5">
        <div className="max-w-6xl mx-auto space-y-8">
          <SectionHeader
            eyebrow="Illustrative Samples Only"
            title="Request an Illustrative Sample Report"
            subtitle="Samples demonstrate report structure and analytical rigour. They are illustrative examples and do not represent actual client mandates."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SAMPLE_REPORTS_PREVIEW.map((sample) => (
              <div
                key={sample.id}
                className="rounded-2xl bg-white border border-black/8 p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2">
                  <Badge variant="orange" size="xs">
                    {sample.label}
                  </Badge>
                  <h3 className="type-card-title text-brand-navy font-semibold">{sample.title}</h3>
                  <p className="type-body-sm">{sample.scope}</p>
                </div>
                <Button
                  to={`/contact?service=${encodeURIComponent("Request a Sample Report")}`}
                  variant="navy"
                  size="sm"
                  icon={FileText}
                  onClick={() => trackSampleReportRequest(sample.id)}
                >
                  Request Sample
                </Button>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Button to="/contact" variant="primary" size="md" icon={ArrowUpRight}>
              Discuss Your Research Requirements
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
