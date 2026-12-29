import { ArrowUpRight, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { Section, SectionHeader, Reveal } from "../common";
import { Badge, Button, Card, CardHeader, CardTitle, CardDescription, CardFooter, CardContent } from "../ui";
import { FEATURED_INSIGHTS_PREVIEW, SAMPLE_REPORTS_PREVIEW } from "../../data/homeData";

export default function FeaturedInsightsSection() {
  return (
    <Section variant="surface" containerClassName="space-y-14">
      {/* Featured Insights */}
      <div className="space-y-8">
        <SectionHeader
          eyebrow="Featured Insights"
          title="Research Perspectives & Analytical Frameworks"
          subtitle="Original investment research notes and methodology perspectives from our research desk."
          action={
            <Button asChild variant="outline" size="sm">
              <Link to="/insights">
                <span>All Insights</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </Button>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURED_INSIGHTS_PREVIEW.map((item, idx) => (
            <Reveal key={item.slug} delay={idx * 50}>
              <Link to="/insights" className="block h-full">
                <Card className="h-full flex flex-col justify-between hover:border-brand-orange/40 hover:shadow-md hover:-translate-y-0.5">
                  <CardHeader className="space-y-2.5">
                    <Badge className="w-fit">{item.category}</Badge>
                    <CardTitle className="type-card-title">{item.title}</CardTitle>
                    <CardDescription className="type-body-sm">{item.summary}</CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <span className="text-[11px] font-mono text-brand-text-light">{item.date}</span>
                  </CardFooter>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Illustrative Sample Reports */}
      <Card className="rounded-3xl shadow-sm">
        <CardContent className="p-6 sm:p-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <Badge variant="orange">Illustrative Samples Only</Badge>
              <h3 className="type-subheading text-brand-navy font-semibold">
                Illustrative Sample Reports
              </h3>
              <p className="type-body-sm max-w-2xl">
                Review the structure, formatting, and analytical depth of our deliverables. All samples are illustrative examples and do not represent actual client mandates.
              </p>
            </div>
            <Button asChild variant="default" size="lg">
              <Link to="/insights#sample-reports">
                <FileText className="w-4 h-4" />
                <span>Request a Sample Report</span>
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
            {SAMPLE_REPORTS_PREVIEW.map((sample) => (
              <Card key={sample.id} className="bg-brand-gray-card border-black/6 shadow-none">
                <CardHeader className="p-5 space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-brand-orange font-semibold">
                    {sample.label}
                  </span>
                  <CardTitle className="text-sm">{sample.title}</CardTitle>
                  <CardDescription className="text-xs">{sample.scope}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </Section>
  );
}
