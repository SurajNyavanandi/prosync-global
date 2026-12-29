import { Link, useSearchParams } from "react-router-dom";
import { Mail, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { PageLayout } from "../components/layout/PageLayout";
import { Card } from "../components/ui";
import { ContactForm } from "../components/sections";
import { globalCompanyData } from "../data/globalCompanyData";
import { buildBreadcrumbSchema } from "../utils";

export default function Contact() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get("service");

  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", url: "https://global.prosyncindia.com/" },
    { name: "Contact", url: "https://global.prosyncindia.com/contact" },
  ]);

  return (
    <PageLayout
      title="Contact | Discuss Your Research Requirements | Prosync Global"
      description="Connect with Prosync Global to discuss your institutional investment research requirements or request an illustrative sample report."
      canonical="https://global.prosyncindia.com/contact"
      jsonLd={breadcrumb}
    >
      {/* Simple Light Neutral Gray Header Band */}
      <section className="w-full bg-neutral-50 border-b border-neutral-200/80 py-14 sm:py-20 px-6 sm:px-10 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-3">
          <nav aria-label="Breadcrumb" className="text-xs text-neutral-500 flex items-center gap-1.5">
            <Link to="/" className="hover:text-brand-navy transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-neutral-700">Contact</span>
          </nav>

          <h1 className="type-hero text-brand-navy">
            Discuss Your Research Requirements
          </h1>
        </div>
      </section>

      {/* Pure White 2-Column Split with Reusable react-hook-form ContactForm */}
      <section className="w-full bg-white py-16 sm:py-24 px-6 sm:px-10 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Context & Circular Icon Badges */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-heading font-semibold tracking-[-0.02em] text-brand-navy">
                Institutional Enquiries
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-[1.7]">
                Share your mandate scope, target coverage, or sample report request. Our research team responds promptly under strict confidentiality.
              </p>
            </div>

            <div className="space-y-5 pt-1">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-neutral-100 flex items-center justify-center shrink-0 text-brand-navy">
                  <Mail className="w-4 h-4 stroke-[1.75]" />
                </div>
                <div className="space-y-0.5 pt-0.5">
                  <span className="text-xs font-medium text-neutral-500 block">
                    Email
                  </span>
                  <a
                    href={`mailto:${globalCompanyData.email}`}
                    className="text-sm sm:text-base font-medium text-brand-navy hover:underline"
                  >
                    {globalCompanyData.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-neutral-100 flex items-center justify-center shrink-0 text-brand-navy">
                  <ShieldCheck className="w-4 h-4 stroke-[1.75]" />
                </div>
                <p className="text-sm text-neutral-600 leading-[1.65] pt-0.5">
                  We collect only the information needed to respond to your institutional enquiry. All discussions are treated as confidential.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <Card className="p-6 sm:p-8 hover:translate-y-0">
              <ContactForm preselectedService={preselectedService} />
            </Card>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
