import { ArrowUpRight, ChevronRight, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "../common";
import { Button, Card, CardHeader, CardTitle, CardDescription, CardFooter } from "../ui";
import { FEATURED_INSIGHTS_PREVIEW, SAMPLE_REPORTS_PREVIEW } from "../../data/homeData";
const zigzagAnalytics = "https://res.cloudinary.com/dfr0zghtc/image/upload/f_auto,q_auto/v1798546001/prosync-global/zigzag_analytics_1798545069880.jpg";
const zigzagGlobal = "https://res.cloudinary.com/dfr0zghtc/image/upload/f_auto,q_auto/v1798546003/prosync-global/zigzag_global_1798545070519.jpg";
const approachArchitecture = "https://res.cloudinary.com/dfr0zghtc/image/upload/f_auto,q_auto/v1798545998/prosync-global/approach_architecture_1798543816087.jpg";

const INSIGHT_IMAGES = [
  { src: zigzagAnalytics, alt: "Bright contemporary limestone and glass atrium" },
  { src: zigzagGlobal, alt: "Glass skybridge connecting modern office buildings" },
  { src: approachArchitecture, alt: "Geometric architectural glass tower facade" },
];

export default function FeaturedInsightsSection() {
  return (
    <Section variant="surface" containerClassName="space-y-16">
      {/* Featured Insights — Staggered Image Card Grid */}
      <div className="space-y-10">
        <SectionHeader
          eyebrow="Featured Insights"
          title="Research Perspectives & Analytical Frameworks"
          subtitle="Original investment research notes and methodology perspectives from our research desk."
          action={
            <Button asChild variant="secondary" size="sm" className="active:scale-[0.98]">
              <Link to="/insights">
                <span>All Insights</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </Button>
          }
        />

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
                <Link
                  to="/insights"
                  className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy rounded-2xl"
                >
                  <Card className="h-full flex flex-col overflow-hidden">
                    <div className="w-full aspect-[16/10] bg-neutral-100 overflow-hidden shrink-0">
                      <img
                        src={img.src}
                        alt={img.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <CardHeader className="flex-1 space-y-2.5">
                      <span className="text-xs font-medium text-neutral-500">
                        {item.category}
                      </span>
                      <CardTitle className="text-lg leading-snug">
                        {item.title}
                      </CardTitle>
                      <CardDescription className="text-sm leading-[1.6]">
                        {item.summary}
                      </CardDescription>
                    </CardHeader>
                    <CardFooter className="flex items-center justify-between pt-0 text-xs text-neutral-500">
                      <span className="font-mono">{item.date}</span>
                      <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-brand-navy group-hover:translate-x-0.5 transition-all" />
                    </CardFooter>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Illustrative Sample Reports — Elevated Cards */}
      <div className="space-y-8 pt-2">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-medium tracking-[0.08em] uppercase text-neutral-500 block">
              Illustrative Samples Only
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-semibold tracking-[-0.025em] text-brand-navy">
              Illustrative Sample Reports
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-[1.65]">
              Review the structure, formatting, and analytical depth of our deliverables. All samples are illustrative examples and do not represent actual client mandates.
            </p>
          </div>
          <Button asChild variant="navy" size="lg" className="shrink-0 active:scale-[0.98]">
            <Link to="/insights#sample-reports">
              <FileText className="w-4 h-4" />
              <span>Request a Sample Report</span>
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {SAMPLE_REPORTS_PREVIEW.map((sample, idx) => (
            <motion.div
              key={sample.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <Card className="h-full p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-neutral-100 text-brand-navy flex items-center justify-center">
                  <FileText className="w-4 h-4 stroke-[1.75]" />
                </div>
                <span className="text-[11px] font-medium text-neutral-500 block">
                  {sample.label}
                </span>
                <h3 className="text-base font-heading font-semibold text-brand-navy leading-snug">
                  {sample.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {sample.scope}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
