import { ArrowUpRight, Globe, Shield, UserCheck } from "lucide-react";
import { PageLayout } from "../components/layout/PageLayout";
import { Badge, Button, SectionHeader, Reveal } from "../components/common";
import { ABOUT_PILLARS, LEADERSHIP_PROFILES } from "../data/aboutData";
import { globalCompanyData } from "../data/globalCompanyData";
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
      {/* Hero */}
      <section className="py-16 sm:py-20 px-5 sm:px-8 border-b border-black/5 fintech-grid-bg">
        <div className="max-w-5xl mx-auto space-y-5">
          <Badge variant="navy" dot>
            About Prosync Global
          </Badge>
          <h1 className="type-hero text-brand-navy">
            Institutional Research Built on Precision &amp; Discretion
          </h1>
          <p className="type-body-lead max-w-3xl">
            Prosync Global operates as an extended investment research team for institutional investors, asset managers, family offices, and private-market funds—combining structured financial analysis with strict confidentiality.
          </p>
        </div>
      </section>

      {/* Philosophy, Delivery, Quality Control & Confidentiality */}
      <section className="py-16 px-5 sm:px-8 max-w-6xl mx-auto space-y-10">
        <SectionHeader
          eyebrow="Operating Principles"
          title="Research Philosophy, Quality Control & Confidentiality"
          subtitle="How our analysts integrate with your investment workflow."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ABOUT_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.title} delay={idx * 50}>
              <div className="h-full rounded-2xl border border-black/8 bg-white p-6 sm:p-7 space-y-2.5 shadow-2xs">
                <div className="flex items-center gap-2 text-brand-orange">
                  <Shield className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-mono uppercase tracking-wider font-semibold">
                    0{idx + 1}
                  </span>
                </div>
                <h2 className="type-card-title text-brand-navy font-semibold">{pillar.title}</h2>
                <p className="type-body-sm leading-relaxed">{pillar.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Leadership & Team Profiles (Approved Credentials Only) */}
      <section className="py-16 px-5 sm:px-8 bg-brand-gray-surface border-y border-black/5">
        <div className="max-w-6xl mx-auto space-y-8">
          <SectionHeader
            eyebrow="Leadership & Research Team"
            title="Verified Leadership & Analytical Oversight"
            subtitle="Profiles are published strictly with approved, verifiable credentials."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LEADERSHIP_PROFILES.map((profile) => (
              <div
                key={profile.role}
                className="rounded-2xl bg-white border border-black/8 p-6 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="type-card-title text-brand-navy font-semibold">
                      {profile.name}
                    </h3>
                    <p className="text-xs font-mono text-brand-orange font-semibold mt-0.5">
                      {profile.role}
                    </p>
                  </div>
                  <UserCheck className="w-5 h-5 text-brand-navy/50 shrink-0" />
                </div>
                <p className="type-body-sm">{profile.bio}</p>
                <Badge variant="neutral" size="xs">
                  {profile.credentialsStatus}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-link Card to Prosync India */}
      <section className="py-16 px-5 sm:px-8 max-w-6xl mx-auto">
        <div className="rounded-3xl bg-brand-navy text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-brand-orange-light">
              <Globe className="w-4 h-4" />
              <span>Prosync Group</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-white">
              Looking for Domestic Debt &amp; Project Finance Advisory?
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Visit Prosync India for Indian corporate debt syndication, Detailed Project Reports (DPR), TEV studies, and domestic capital advisory.
            </p>
          </div>
          <Button
            href={globalCompanyData.indiaDomain}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="lg"
            icon={ArrowUpRight}
            onClick={() =>
              trackEvent("cross_link_click", { target: "prosyncindia", location: "about_page" })
            }
          >
            Visit Prosync India
          </Button>
        </div>
      </section>
    </PageLayout>
  );
}
