import { ArrowUpRight, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Badge, Button } from "../ui";
import CodeWindow from "./CodeWindow";
import IconOrbit from "./IconOrbit";
import { globalCompanyData } from "../../data/globalCompanyData";
import { trackEvent } from "../../utils";

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-white pt-16 sm:pt-24 pb-16 px-5 sm:px-8 border-b border-black/5">
      {/* Soft radial glow behind centered hero */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(0,34,68,0.16) 0%, rgba(255,85,0,0.08) 45%, rgba(255,255,255,0) 75%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-5xl mx-auto text-center space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="space-y-6 flex flex-col items-center"
        >
          {/* Overlapping circular badges above headline */}
          <div className="flex items-center justify-center -space-x-2" aria-hidden="true">
            <img
              src={globalCompanyData.iconUrl}
              alt=""
              className="w-8 h-8 rounded-full border-2 border-white bg-white object-contain shadow-xs"
            />
            <span className="w-8 h-8 rounded-full border-2 border-white bg-brand-navy text-white text-[10px] font-mono font-bold flex items-center justify-center shadow-xs">
              IN
            </span>
            <span className="w-8 h-8 rounded-full border-2 border-white bg-brand-orange text-white text-[10px] font-mono font-bold flex items-center justify-center shadow-xs">
              ME
            </span>
            <span className="w-8 h-8 rounded-full border-2 border-white bg-slate-800 text-white text-[10px] font-mono font-bold flex items-center justify-center shadow-xs">
              SG
            </span>
          </div>

          <Badge>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
            Institutional Investment Research Partner
          </Badge>

          <h1 className="type-hero text-brand-navy max-w-4xl tracking-tight">
            Your Extended Investment Research Team.
          </h1>

          <p className="type-body-lead max-w-2xl mx-auto">
            Prosync Global is an institutional investment research and decision-support partner for family offices, AIFs, private equity and venture capital firms, asset managers, hedge funds, and investment advisors—delivering fundamental research, deal memos, due diligence, financial modelling, and portfolio monitoring.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 w-full sm:w-auto">
            <Button asChild variant="default" size="lg" className="w-full sm:w-auto">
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

        {/* Dark Rounded Window Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        >
          <CodeWindow />
        </motion.div>

        {/* Icon Orbit Section */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18, ease: "easeOut" }}
        >
          <IconOrbit />
        </motion.div>
      </div>
    </section>
  );
}
