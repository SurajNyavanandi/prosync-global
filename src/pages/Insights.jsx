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
  CardFooter,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "../components/ui";
import { FEATURED_INSIGHTS_PREVIEW, SAMPLE_REPORTS_PREVIEW } from "../data/homeData";
const zigzagAnalytics = "https://res.cloudinary.com/dfr0zghtc/image/upload/f_auto,q_auto/v1798546001/prosync-global/zigzag_analytics_1798545069880.jpg";
const zigzagGlobal = "https://res.cloudinary.com/dfr0zghtc/image/upload/f_auto,q_auto/v1798546003/prosync-global/zigzag_global_1798545070519.jpg";
const approachArchitecture = "https://res.cloudinary.com/dfr0zghtc/image/upload/f_auto,q_auto/v1798545998/prosync-global/approach_architecture_1798543816087.jpg";
import {
  buildBreadcrumbSchema,
  buildArticleSchema,
  trackSampleReportRequest,
} from "../utils";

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
      {/* Simple Light Neutral Gray Header Band */}
      <section className="py-14 sm:py-20 px-6 sm:px-10 lg:px-12 bg-neutral-50 border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-neutral-500 flex items-center gap-1.5">
            <Link to="/" className="hover:text-brand-navy transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-neutral-700">Insights</span>
          </nav>

          <h1 className="type-hero text-brand-navy max-w-4xl">
            Research Perspectives &amp; Illustrative Sample Reports
          </h1>

          <p className="type-body-lead max-w-3xl text-neutral-600">
            Analytical frameworks, sector perspectives, and clearly labeled illustrative sample deliverables from our research desk.
          </p>
        </div>
      </section>

      {/* Pure White Radix Tabs with Staggered Rounded-2xl Cards */}
      <section className="py-16 sm:py-24 px-6 sm:px-10 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <Tabs value={activeTab} onValueChange={setSelectedTab}>
            <TabsList>
              <TabsTrigger value="insights">Research Perspectives</TabsTrigger>
              <TabsTrigger value="samples">Illustrative Samples Only</TabsTrigger>
            </TabsList>

            <TabsContent value="insights">
              <div className="pt-4 space-y-10">
                <div className="space-y-2 max-w-2xl">
                  <h2 className="text-2xl sm:text-3xl font-heading font-semibold tracking-[-0.025em] text-brand-navy">
                    Published Analytical Notes
                  </h2>
                  <p className="text-sm sm:text-base text-neutral-600">
                    Attributed to the Prosync Global Research Team with clear publication context.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                  {FEATURED_INSIGHTS_PREVIEW.map((item, idx) => {
                    const img = INSIGHT_IMAGES[idx % INSIGHT_IMAGES.length];
                    return (
                      <motion.div
                        key={item.slug}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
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
                          <CardHeader className="flex-1 space-y-2.5">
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
                          <CardFooter className="text-xs font-mono text-neutral-500 pt-0">
                            Prosync Global Research Team • {item.date}
                          </CardFooter>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="samples" id="sample-reports">
              <div className="pt-4 space-y-10">
                <div className="space-y-2 max-w-2xl">
                  <h2 className="text-2xl sm:text-3xl font-heading font-semibold tracking-[-0.025em] text-brand-navy">
                    Request an Illustrative Sample Report
                  </h2>
                  <p className="text-sm sm:text-base text-neutral-600">
                    Samples demonstrate report structure and analytical rigour. They are illustrative examples and do not represent actual client mandates.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                  {SAMPLE_REPORTS_PREVIEW.map((sample, idx) => (
                    <motion.div
                      key={sample.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full"
                    >
                      <Card className="h-full flex flex-col justify-between p-6 space-y-5">
                        <div className="space-y-3">
                          <div className="w-10 h-10 rounded-xl bg-neutral-100 text-brand-navy flex items-center justify-center">
                            <FileText className="w-4 h-4 stroke-[1.75]" />
                          </div>
                          <span className="text-xs font-medium text-neutral-500 block">
                            {sample.label}
                          </span>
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

                <div className="pt-2">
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
