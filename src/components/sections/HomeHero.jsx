import { ArrowUpRight, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "../ui";
import CodeWindow from "./CodeWindow";
import IconOrbit from "./IconOrbit";
import { globalCompanyData } from "../../data/globalCompanyData";
import { trackEvent } from "../../utils";

const { heroArchitecture } = globalCompanyData.images;

export default function HomeHero() {
  return (
    <section className="relative bg-white border-b border-black/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-8 sm:pt-16 lg:pt-20 pb-10 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Typographic Anchor */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-5 sm:space-y-7 text-left"
          >
            <p className="text-xs font-medium tracking-[0.1em] uppercase text-brand-text-light">
              Institutional Investment Research Partner
            </p>

            <h1 className="font-heading text-[2rem] sm:text-[3.25rem] lg:text-[4rem] leading-[1.08] sm:leading-[1.05] tracking-[-0.035em] text-brand-navy [text-wrap:balance]">
              <span className="font-light block text-brand-slate">
                Your Extended
              </span>
              <span className="font-semibold block">
                Investment Research Team.
              </span>
            </h1>

            <p className="text-base sm:text-[1.0625rem] text-brand-text-muted leading-[1.7] max-w-xl">
              Prosync Global is an institutional investment research and decision-support partner for family offices, AIFs, private equity and venture capital firms, asset managers, hedge funds, and investment advisors—delivering fundamental research, deal memos, due diligence, financial modelling, and portfolio monitoring.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Button asChild variant="navy" size="lg" className="w-full sm:w-auto">
                <Link
                  to="/contact"
                  onClick={() =>
                    trackEvent("cta_click", {
                      cta: "discuss_research_requirements",
                      location: "home_hero",
                    })
                  }
                >
                  <span>Discuss Your Research Requirements</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
                <Link
                  to="/insights#sample-reports"
                  onClick={() =>
                    trackEvent("cta_click", {
                      cta: "request_sample_report",
                      location: "home_hero",
                    })
                  }
                >
                  <FileText className="w-4 h-4" />
                  <span>Request a Sample Report</span>
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Right Architectural Media Frame */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl overflow-hidden bg-brand-gray-surface aspect-[4/3] w-full">
              <img
                src={heroArchitecture}
                alt="Institutional architecture exterior representing Prosync Global"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>

        {/* Sleek Floating Horizontal Bar (Dream Homes pattern, verbatim Operating Model content) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-14"
        >
          <CodeWindow />
        </motion.div>

        {/* Minimal Monochrome Practice Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-12"
        >
          <IconOrbit />
        </motion.div>
      </div>
    </section>
  );
}
