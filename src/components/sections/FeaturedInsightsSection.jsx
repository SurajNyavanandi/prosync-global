import { ArrowUpRight, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge, Button, SectionHeader, Reveal } from "../common";
import { FEATURED_INSIGHTS_PREVIEW, SAMPLE_REPORTS_PREVIEW } from "../../data/homeData";

export default function FeaturedInsightsSection() {
  return (
    <section className="py-16 sm:py-20 px-5 sm:px-8 bg-brand-gray-surface border-t border-black/5">
      <div className="max-w-7xl mx-auto space-y-14">
        {/* Featured Insights */}
        <div className="space-y-8">
          <SectionHeader
            eyebrow="Featured Insights"
            title="Research Perspectives & Analytical Frameworks"
            subtitle="Original investment research notes and methodology perspectives from our research desk."
            action={
              <Button to="/insights" variant="outline" size="sm" icon={ArrowUpRight}>
                All Insights
              </Button>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURED_INSIGHTS_PREVIEW.map((item, idx) => (
              <Reveal key={item.slug} delay={idx * 50}>
                <Link
                  to="/insights"
                  className="h-full rounded-2xl bg-white border border-black/8 p-6 flex flex-col justify-between gap-4 hover:border-brand-orange/40 transition-colors"
                >
                  <div className="space-y-2.5">
                    <Badge variant="navy" size="xs">
                      {item.category}
                    </Badge>
                    <h3 className="type-card-title text-brand-navy font-semibold">{item.title}</h3>
                    <p className="type-body-sm">{item.summary}</p>
                  </div>
                  <span className="text-[11px] font-mono text-brand-text-light">{item.date}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Illustrative Sample Reports */}
        <div className="rounded-3xl bg-white border border-black/8 p-6 sm:p-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <Badge variant="orange" size="sm">
                Illustrative Samples Only
              </Badge>
              <h3 className="type-subheading text-brand-navy font-semibold">
                Illustrative Sample Reports
              </h3>
              <p className="type-body-sm max-w-2xl">
                Review the structure, formatting, and analytical depth of our deliverables. All samples are illustrative examples and do not represent actual client mandates.
              </p>
            </div>
            <Button to="/insights#sample-reports" variant="primary" size="md" icon={FileText}>
              Request a Sample Report
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
            {SAMPLE_REPORTS_PREVIEW.map((sample) => (
              <div
                key={sample.id}
                className="rounded-2xl bg-brand-gray-card border border-black/6 p-5 space-y-2"
              >
                <span className="text-[10px] font-mono uppercase tracking-wider text-brand-orange font-semibold">
                  {sample.label}
                </span>
                <h4 className="text-sm font-heading font-semibold text-brand-navy">{sample.title}</h4>
                <p className="text-xs text-brand-text-light leading-relaxed">{sample.scope}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
