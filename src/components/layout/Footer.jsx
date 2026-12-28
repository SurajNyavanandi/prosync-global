import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Globe,
  ArrowUpRight,
  X as CloseIcon,
  FileText,
  AlertTriangle,
} from "lucide-react";
import { globalCompanyData } from "../../data/globalCompanyData";
import { SERVICE_VERTICALS } from "../../constants/navigation";
import { trackEvent } from "../../utils";

export default function Footer() {
  const [activeModal, setActiveModal] = useState(null); // 'terms' | 'disclaimer' | null

  const quickLinks = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Services", to: "/services" },
    { label: "Who We Serve", to: "/who-we-serve" },
    { label: "Insights", to: "/insights" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <footer className="w-full bg-[#EDF3F9] text-[#0f172a] border-t border-brand-navy/15 font-body antialiased mt-auto">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-14 pb-10">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-brand-navy/15">
          {/* Column 1: Brand & Positioning */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg overflow-hidden bg-white p-0.5 border border-black/8 flex items-center justify-center">
                <img
                  src={globalCompanyData.iconUrl}
                  alt="Prosync Global"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-2xl font-black font-heading tracking-tight text-brand-navy uppercase">
                PROSYNC <span className="text-brand-orange">GLOBAL</span>
              </span>
            </Link>

            <p className="text-xs sm:text-sm font-semibold font-heading text-brand-navy">
              {globalCompanyData.tagline}
            </p>

            <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed max-w-sm">
              An institutional investment research and decision-support partner for family offices, AIFs, private equity and venture capital firms, asset managers, hedge funds, and investment advisors.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-[0.18em] text-brand-navy font-bold">
              Navigation
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-xs sm:text-[13px] text-[#334155] hover:text-brand-orange hover:underline underline-offset-4 transition-colors leading-snug inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Six Service Verticals */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-[0.18em] text-brand-navy font-bold">
              Research Verticals
            </h4>
            <ul className="space-y-2">
              {SERVICE_VERTICALS.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={service.to}
                    className="text-xs sm:text-[13px] text-[#334155] hover:text-brand-orange hover:underline underline-offset-4 transition-colors leading-snug inline-block"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Back-to-Back Cross-Link */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-[0.18em] text-brand-navy font-bold">
              Connect
            </h4>

            <div className="space-y-2.5 text-xs text-[#334155]">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                <a
                  href={`mailto:${globalCompanyData.email}`}
                  className="hover:underline text-brand-navy font-medium"
                >
                  {globalCompanyData.email}
                </a>
              </div>

              <div className="pt-2 space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-brand-text-light font-bold block">
                  Prosync Group
                </span>
                <a
                  href={globalCompanyData.indiaDomain}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("cross_link_click", { target: "prosyncindia", location: "footer" })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-brand-navy/12 text-xs font-semibold text-brand-navy hover:border-brand-orange hover:text-brand-orange transition-colors"
                >
                  <Globe className="w-3.5 h-3.5 text-brand-orange" />
                  <span>Prosync India (prosyncindia.com)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 border-t border-brand-navy/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <div className="font-mono text-[11px]">
            © {new Date().getFullYear()} Prosync Global. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <Link to="/privacy-policy" className="hover:text-brand-navy hover:underline">
              Privacy Policy
            </Link>
            <span className="text-slate-300">•</span>
            <Link to="/cookie-notice" className="hover:text-brand-navy hover:underline">
              Cookie Notice
            </Link>
            <span className="text-slate-300">•</span>
            <button
              onClick={() => setActiveModal("terms")}
              className="hover:text-brand-navy hover:underline cursor-pointer"
            >
              Terms of Use
            </button>
            <span className="text-slate-300">•</span>
            <button
              onClick={() => setActiveModal("disclaimer")}
              className="hover:text-brand-navy hover:underline cursor-pointer"
            >
              Disclaimer
            </button>
          </div>
        </div>
      </div>

      {/* Legal Modals */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-gray-200 text-brand-text-dark relative max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-5 right-5 p-1.5 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <CloseIcon className="w-5 h-5" />
            </button>

            {activeModal === "terms" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 text-brand-navy">
                  <FileText className="w-6 h-6 text-brand-orange" />
                  <h3 className="text-xl font-bold font-heading">Terms of Use</h3>
                </div>
                <div className="text-xs sm:text-sm font-body text-[#4B5563] space-y-3 leading-relaxed pt-2 border-t border-gray-100">
                  <p>
                    Prosync Global provides institutional investment research, financial modelling, due diligence support, and portfolio monitoring deliverables exclusively to institutional clients and professional investment organizations.
                  </p>
                  <p>
                    All client engagements are governed by executed Master Services Agreements (MSAs) and strict bilateral Non-Disclosure Agreements (NDAs).
                  </p>
                </div>
              </div>
            )}

            {activeModal === "disclaimer" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 text-brand-navy">
                  <AlertTriangle className="w-6 h-6 text-brand-orange" />
                  <h3 className="text-xl font-bold font-heading">Research Disclaimer</h3>
                </div>
                <div className="text-xs sm:text-sm font-body text-[#4B5563] space-y-3 leading-relaxed pt-2 border-t border-gray-100">
                  <p>
                    Materials published on global.prosyncindia.com—including insights and illustrative sample reports—are provided for informational purposes only and do not constitute investment advice, a solicitation, or an offer to buy or sell any security.
                  </p>
                  <p>
                    Prosync Global acts as an extended investment research partner; final investment decisions remain solely with the client organisation and its investment committee.
                  </p>
                </div>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2 text-xs font-semibold font-heading text-white bg-brand-navy hover:bg-[#001830] rounded-lg transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
