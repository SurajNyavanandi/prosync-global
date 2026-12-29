import { ArrowUpRight } from "lucide-react";
import { PageLayout } from "../components/layout/PageLayout";
import { Button, SectionHeader } from "../components/common";
import {
  HomeHero,
  ServiceVerticalsGrid,
  ClientSegmentsSection,
  DeliveryApproachSection,
  WhyProsyncSection,
  FeaturedInsightsSection,
} from "../components/sections";
import {
  trackEvent,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "../utils";

export default function Home() {
  const homeSchemas = [buildOrganizationSchema(), buildWebSiteSchema()];

  return (
    <PageLayout
      title="Prosync Global | Your Extended Investment Research Team"
      description="Institutional investment research and decision-support partner for family offices, AIFs, PE/VC firms, asset managers, hedge funds, and investment advisors."
      canonical="https://global.prosyncindia.com/"
      jsonLd={homeSchemas}
    >
      <HomeHero />
      <ServiceVerticalsGrid />
      <ClientSegmentsSection />
      <DeliveryApproachSection />
      <WhyProsyncSection />
      <FeaturedInsightsSection />

      {/* Bottom Mandate CTA Band: Wide Rounded Dark Navy Card */}
      <section className="py-16 sm:py-20 px-5 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-br from-brand-navy via-brand-navy to-brand-navy-dark text-white p-8 sm:p-12 shadow-2xl border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <SectionHeader
            dark
            eyebrow="Start a Conversation"
            title="Scale Your Research Bandwidth"
            subtitle="Discuss dedicated analyst support, IC memo preparation, or transaction diligence with our team."
          />
          <div className="flex flex-wrap gap-3 shrink-0 w-full md:w-auto">
            <Button
              to="/contact"
              variant="primary"
              size="lg"
              icon={ArrowUpRight}
              className="w-full md:w-auto"
              onClick={() =>
                trackEvent("cta_click", {
                  cta: "discuss_research_requirements",
                  location: "home_footer_cta",
                })
              }
            >
              Discuss Your Research Requirements
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
