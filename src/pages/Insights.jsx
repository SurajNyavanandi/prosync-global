import { useState } from "react";
import { FileText, ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { PageLayout } from "../components/layout/PageLayout";
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "../components/ui";
import { FEATURED_INSIGHTS_PREVIEW, SAMPLE_REPORTS_PREVIEW } from "../data/homeData";
import { globalCompanyData } from "../data/globalCompanyData";
import {
  buildBreadcrumbSchema,
  buildArticleSchema,
  trackSampleReportRequest,
} from "../utils";

const { zigzagAnalytics, zigzagGlobal, approachArchitecture } = globalCompanyData.images;

const INSIGHT_IMAGES = [
  { src: zigzagAnalytics, alt: "Bright contemporary limestone and glass atrium" },
  { src: zigzagGlobal, alt: "Glass skybridge connecting modern office buildings" },
  { src: approachArchitecture, alt: "Geometric architectural glass tower facade" },
];

export default function Insights() {
  const { hash } = useLocation();
  const [selectedTab, setSelectedTab] = useState(null);
  const activeTab = selectedTab || (hash === "#sample-reports" ? "samples" : "insights");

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
      {/* Clean Inner Page Header Band */}
      <section className="py-7 sm:py-9 px-4 sm:px-8 lg:px-12 bg-neutral-50 border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto">
          <h1 className="type-page-title text-brand-navy max-w-3xl">
            Research Perspectives &amp; Sample Reports
          </h1>
        </div>
      </section>

      {/* Pure White Radix Tabs with Crisp Elevated Cards */}
      <section className="py-7 sm:py-10 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <Tabs value={activeTab} onValueChange={setSelectedTab}>
            <TabsList>
              <TabsTrigger value="insights">Research Perspectives</TabsTrigger>
              <TabsTrigger value="samples">Sample Reports</TabsTrigger>
            </TabsList>

            <TabsContent value="insights">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                {FEATURED_INSIGHTS_PREVIEW.map((item, idx) => {
                  const img = INSIGHT_IMAGES[idx % INSIGHT_IMAGES.length];
                  return (
                    <motion.div
                      key={item.slug}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full"
                    >
                      <Card className="group h-full flex flex-col overflow-hidden">
                        <div className="w-full aspect-[16/10] bg-neutral-100 overflow-hidden shrink-0">
                          <img
                            src={img.src}
                            alt={img.alt}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          />
                        </div>
                        <CardHeader className="flex-1 space-y-2">
                          <span className="text-xs font-medium text-neutral-500 block">
                            {item.category}
                          </span>
                          <CardTitle className="text-lg leading-snug">
                            {item.title}
                          </CardTitle>
                          <CardDescription className="text-sm leading-[1.6]">
                            {item.summary}
                          </CardDescription>
                        </CardHeader>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </TabsContent>

            <TabsContent value="samples" id="sample-reports">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                  {SAMPLE_REPORTS_PREVIEW.map((sample) => (
                    <motion.div
                      key={sample.id}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full"
                    >
                      <Card className="h-full flex flex-col justify-between p-6 space-y-5">
                        <div className="space-y-3">
                          <div className="w-10 h-10 rounded-xl bg-neutral-100 text-brand-navy flex items-center justify-center">
                            <FileText className="w-4 h-4 stroke-[1.75]" />
                          </div>
                          <h3 className="text-lg font-heading font-semibold text-brand-navy leading-snug">
                            {sample.title}
                          </h3>
                          <p className="text-sm text-neutral-600 leading-[1.6]">
                            {sample.scope}
                          </p>
                        </div>
                        <Button asChild variant="navy" size="sm" className="w-fit active:scale-[0.98]">
                          <Link
                            to={`/contact?service=${encodeURIComponent("Request a Sample Report")}`}
                            onClick={() => trackSampleReportRequest(sample.id)}
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Request Sample</span>
                          </Link>
                        </Button>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                <div>
                  <Button asChild variant="outline" size="lg" className="active:scale-[0.98]">
                    <Link to="/contact">
                      <span>Discuss Your Research Requirements</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </PageLayout>
  );
}
