import { ArrowUpRight, FileText, ShieldCheck } from "lucide-react";
import { Badge, Button, Reveal } from "../common";
import { trackEvent } from "../../utils";

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24 px-5 sm:px-8 border-b border-black/5 fintech-grid-bg">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-8 space-y-6">
          <Reveal delay={40}>
            <Badge variant="navy" dot>
              Institutional Investment Research Partner
            </Badge>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="type-hero text-brand-navy">
              Your Extended Investment Research Team.
            </h1>
          </Reveal>

          <Reveal delay={120}>
            <p className="type-body-lead max-w-2xl">
              Prosync Global is an institutional investment research and decision-support partner for family offices, AIFs, private equity and venture capital firms, asset managers, hedge funds, and investment advisors—delivering fundamental research, deal memos, due diligence, financial modelling, and portfolio monitoring.
            </p>
          </Reveal>

          <Reveal delay={160}>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                to="/contact"
                variant="primary"
                size="lg"
                icon={ArrowUpRight}
                onClick={() =>
                  trackEvent("cta_click", {
                    cta: "discuss_research_requirements",
                    location: "home_hero",
                  })
                }
              >
                Discuss Your Research Requirements
              </Button>
              <Button
                to="/insights#sample-reports"
                variant="secondary"
                size="lg"
                icon={FileText}
                onClick={() =>
                  trackEvent("cta_click", {
                    cta: "request_sample_report",
                    location: "home_hero",
                  })
                }
              >
                Request a Sample Report
              </Button>
            </div>
          </Reveal>
        </div>

        {/* Institutional Mandate Summary Card */}
        <div className="lg:col-span-4">
          <Reveal delay={180}>
            <div className="rounded-3xl bg-brand-navy text-white p-6 sm:p-8 shadow-xl border border-white/10 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-brand-orange-light font-semibold">
                  Operating Model
                </span>
                <ShieldCheck className="w-5 h-5 text-brand-orange" />
              </div>

              <div className="space-y-4 text-sm text-slate-200 font-body">
                <div className="pb-3 border-b border-white/10">
                  <div className="font-heading font-semibold text-white">Public &amp; Private Markets</div>
                  <div className="text-xs text-slate-300 mt-0.5">
                    Listed equities, PE/VC, AIFs &amp; unlisted company evaluations
                  </div>
                </div>
                <div className="pb-3 border-b border-white/10">
                  <div className="font-heading font-semibold text-white">Decision-Ready Deliverables</div>
                  <div className="text-xs text-slate-300 mt-0.5">
                    IC memos, integrated financial models &amp; diligence packs
                  </div>
                </div>
                <div>
                  <div className="font-heading font-semibold text-white">Priority Markets</div>
                  <div className="text-xs text-slate-300 mt-0.5">
                    Serving investment teams across India, the Middle East &amp; Singapore
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
