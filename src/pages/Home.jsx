import { ArrowUpRight } from "lucide-react";
import { PageLayout } from "../components/layout/PageLayout";
import { Button, Section, SectionHeader, ZigzagRow } from "../components/common";
import {
  HomeHero,
  ServiceVerticalsGrid,
  ClientSegmentsSection,
  DeliveryApproachSection,
  WhyProsyncSection,
  FeaturedInsightsSection,
} from "../components/sections";
import { globalCompanyData } from "../data/globalCompanyData";
import {
  trackEvent,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "../utils";

const { ctaArchitecture } = globalCompanyData.images;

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

      {/* Closing CTA Zigzag Row (Text Left, Architectural Image Right) */}
      <Section variant="light">
        <ZigzagRow
          image={ctaArchitecture}
          imageAlt="Sunlit minimalist limestone wall beside dark-framed window"
          reverse={true}
        >
          <div className="space-y-6">
            <SectionHeader
              title="Scale Your Research Bandwidth"
              subtitle="Discuss dedicated analyst support, IC memo preparation, or transaction diligence with our team."
            />
            <Button
              to="/contact"
              variant="navy"
              size="lg"
              icon={ArrowUpRight}
              className="active:scale-[0.98]"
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
        </ZigzagRow>
      </Section>
    </PageLayout>
  );
}
