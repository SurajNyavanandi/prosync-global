import { ArrowUpRight, Globe, Shield, UserCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PageLayout } from "../components/layout/PageLayout";
import { ZigzagRow } from "../components/common";
import { Button, Card } from "../components/ui";
import { ABOUT_PILLARS, LEADERSHIP_PROFILES } from "../data/aboutData";
import { globalCompanyData } from "../data/globalCompanyData";
const aboutArchitecture = "https://res.cloudinary.com/dfr0zghtc/image/upload/f_auto,q_auto/v1798545996/prosync-global/about_architecture_1798543815862.jpg";
const zigzagGlobal = "https://res.cloudinary.com/dfr0zghtc/image/upload/f_auto,q_auto/v1798546003/prosync-global/zigzag_global_1798545070519.jpg";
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
      {/* Simple Light Neutral Gray Header Band */}
      <section className="py-14 sm:py-20 px-6 sm:px-10 lg:px-12 bg-neutral-50 border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-neutral-500 flex items-center gap-1.5">
            <Link to="/" className="hover:text-brand-navy transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-neutral-700">About Us</span>
          </nav>

          <h1 className="type-hero text-brand-navy max-w-4xl">
            Institutional Research Built on Precision &amp; Discretion
          </h1>

          <p className="type-body-lead max-w-3xl text-neutral-600">
            Prosync Global operates as an extended investment research team for institutional investors, asset managers, family offices, and private-market funds—combining structured financial analysis with strict confidentiality.
          </p>
        </div>
      </section>

      {/* Zigzag Row 1: Image Left | Operating Principles Cards Right */}
      <section className="py-16 sm:py-24 px-6 sm:px-10 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <ZigzagRow
            image={aboutArchitecture}
            imageAlt="Minimalist geometric steel and limestone corporate pavilion"
            reverse={false}
          >
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-heading font-semibold tracking-[-0.025em] text-brand-navy">
                  Research Philosophy, Quality Control &amp; Confidentiality
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 leading-[1.65]">
                  How our analysts integrate with your investment workflow.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                {ABOUT_PILLARS.map((pillar, idx) => (
                  <Card key={pillar.title} className="h-full p-5 space-y-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-neutral-100 text-brand-navy flex items-center justify-center shrink-0">
                        <Shield className="w-4 h-4 stroke-[1.75]" />
                      </div>
                      <span className="text-xs font-mono text-neutral-400 tabular-nums">
                        0{idx + 1}
                      </span>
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
      <section className="py-16 sm:py-24 px-6 sm:px-10 lg:px-12 bg-neutral-50 border-y border-neutral-200/80">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-heading font-semibold tracking-[-0.025em] text-brand-navy">
              Verified Leadership &amp; Analytical Oversight
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-[1.65]">
              Profiles are published strictly with approved, verifiable credentials.
            </p>
          </div>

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
      <section className="py-16 sm:py-24 px-6 sm:px-10 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <ZigzagRow
            image={zigzagGlobal}
            imageAlt="Minimalist glass skybridge connecting two institutional buildings"
            reverse={true}
          >
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] uppercase text-neutral-500">
                <Globe className="w-4 h-4 stroke-[1.75]" />
                <span>Prosync Group</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-semibold tracking-[-0.025em] text-brand-navy">
                Looking for Domestic Debt &amp; Project Finance Advisory?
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
