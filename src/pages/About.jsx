import { ArrowUpRight, Globe, Shield, UserCheck } from "lucide-react";
import { motion } from "framer-motion";
import { PageLayout } from "../components/layout/PageLayout";
import { ZigzagRow } from "../components/common";
import { Button, Card } from "../components/ui";
import { ABOUT_PILLARS, LEADERSHIP_PROFILES } from "../data/aboutData";
import { globalCompanyData } from "../data/globalCompanyData";

const { aboutArchitecture, zigzagGlobal } = globalCompanyData.images;
import {
  trackEvent,
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildPersonSchema,
} from "../utils";

export default function About() {
  const aboutSchemas = [
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: "Home", url: "https://global.prosyncindia.com/" },
      { name: "About Us", url: "https://global.prosyncindia.com/about" },
    ]),
    ...LEADERSHIP_PROFILES.map((p) => buildPersonSchema(p)),
  ];

  return (
    <PageLayout
      title="About Us | Prosync Global"
      description="Learn about Prosync Global's institutional investment research philosophy, extended-team delivery model, quality-control approach, and confidentiality practices."
      canonical="https://global.prosyncindia.com/about"
      jsonLd={aboutSchemas}
    >
      {/* Clean Inner Page Header Band */}
      <section className="py-7 sm:py-9 px-4 sm:px-8 lg:px-12 bg-neutral-50 border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto space-y-2">
          <h1 className="type-page-title text-brand-navy max-w-3xl">
            Institutional Research Built on Precision &amp; Discretion
          </h1>

          <p className="text-sm sm:text-base max-w-2xl text-neutral-600 leading-[1.6]">
            Prosync Global operates as an extended investment research team for institutional investors, asset managers, family offices, and private-market funds—combining structured financial analysis with strict confidentiality.
          </p>
        </div>
      </section>

      {/* Zigzag Row 1: Image Left | Operating Principles Cards Right */}
      <section className="py-8 sm:py-12 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <ZigzagRow
            image={aboutArchitecture}
            imageAlt="Minimalist geometric steel and limestone corporate pavilion"
            reverse={false}
          >
            <div className="space-y-6">
              <h2 className="text-xl sm:text-2xl font-heading font-semibold tracking-[-0.025em] text-brand-navy">
                Research Philosophy, Quality Control &amp; Confidentiality
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                {ABOUT_PILLARS.map((pillar) => (
                  <Card key={pillar.title} className="h-full p-5 space-y-2.5">
                    <div className="w-8 h-8 rounded-full bg-neutral-100 text-brand-navy flex items-center justify-center shrink-0">
                      <Shield className="w-4 h-4 stroke-[1.75]" />
                    </div>
                    <h3 className="text-base font-heading font-semibold text-brand-navy">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-[1.6]">
                      {pillar.description}
                    </p>
                  </Card>
                ))}
              </div>
            </div>
          </ZigzagRow>
        </div>
      </section>

      {/* Leadership & Team Profiles — Staggered Cards */}
      <section className="py-8 sm:py-12 px-4 sm:px-8 lg:px-12 bg-neutral-50 border-y border-neutral-200/80">
        <div className="max-w-7xl mx-auto space-y-6">
          <h2 className="text-xl sm:text-2xl font-heading font-semibold tracking-[-0.025em] text-brand-navy">
            Verified Leadership &amp; Analytical Oversight
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {LEADERSHIP_PROFILES.map((profile, idx) => (
              <motion.div
                key={profile.role}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                <Card className="h-full p-6 sm:p-7 space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-neutral-100 flex items-center justify-center shrink-0 text-brand-navy">
                      <UserCheck className="w-4 h-4 stroke-[1.75]" />
                    </div>
                    <div className="space-y-0.5 pt-0.5">
                      <h3 className="text-lg font-heading font-semibold text-brand-navy">
                        {profile.name}
                      </h3>
                      <p className="text-xs font-medium text-neutral-500">
                        {profile.role}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-neutral-600 leading-[1.65]">
                    {profile.bio}
                  </p>
                  <span className="text-xs text-neutral-500 block">
                    {profile.credentialsStatus}
                  </span>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Zigzag Row 2 (Reversed): Prosync India Text Left | Glass Skybridge Image Right */}
      <section className="py-8 sm:py-12 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <ZigzagRow
            image={zigzagGlobal}
            imageAlt="Minimalist glass skybridge connecting two institutional buildings"
            reverse={true}
          >
            <div className="space-y-5">
              <h2 className="text-xl sm:text-2xl font-heading font-semibold tracking-[-0.025em] text-brand-navy inline-flex items-start gap-2.5">
                <Globe className="w-5 h-5 stroke-[1.75] shrink-0 mt-1 text-neutral-500" />
                <span>Looking for Domestic Debt &amp; Project Finance Advisory?</span>
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-[1.65]">
                Visit Prosync India for Indian corporate debt syndication, Detailed Project Reports (DPR), TEV studies, and domestic capital advisory.
              </p>
              <div className="pt-1">
                <Button asChild variant="navy" size="lg" className="active:scale-[0.98]">
                  <a
                    href={globalCompanyData.indiaDomain}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("cross_link_click", { target: "prosyncindia", location: "about_page" })
                    }
                  >
                    <span>Visit Prosync India</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </Button>
              </div>
            </div>
          </ZigzagRow>
        </div>
      </section>
    </PageLayout>
  );
}
