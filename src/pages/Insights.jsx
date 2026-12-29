import { FileText, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PageLayout } from "../components/layout/PageLayout";
import { SectionHeader } from "../components/common";
import { Badge, Button, Card, CardContent, CardFooter, CardHeader, CardTitle, Separator } from "../components/ui";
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
          <Badge>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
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
            <Card key={item.slug} className="flex flex-col justify-between hover:shadow-md">
              <CardHeader className="space-y-2.5">
                <Badge className="w-fit">{item.category}</Badge>
                <CardTitle className="type-card-title">{item.title}</CardTitle>
                <p className="type-body-sm">{item.summary}</p>
              </CardHeader>
              <CardFooter className="flex-col items-start gap-3">
                <Separator />
                <span className="text-[11px] font-mono text-brand-text-light">
                  Prosync Global Research Team • {item.date}
                </span>
              </CardFooter>
            </Card>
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
              <Card key={sample.id} className="flex flex-col justify-between hover:shadow-md">
                <CardHeader className="space-y-2">
                  <Badge variant="orange" className="w-fit">
                    {sample.label}
                  </Badge>
                  <CardTitle className="type-card-title">{sample.title}</CardTitle>
                  <p className="type-body-sm">{sample.scope}</p>
                </CardHeader>
                <CardFooter>
                  <Button asChild variant="navy" size="sm">
                    <Link
                      to={`/contact?service=${encodeURIComponent("Request a Sample Report")}`}
                      onClick={() => trackSampleReportRequest(sample.id)}
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Request Sample</span>
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="pt-2">
            <Button asChild variant="default" size="default">
              <Link to="/contact">
                <span>Discuss Your Research Requirements</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
