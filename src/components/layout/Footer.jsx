import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  X as CloseIcon,
  FileText,
  AlertTriangle,
} from "lucide-react";
import { globalCompanyData } from "../../data/globalCompanyData";
import { SERVICE_VERTICALS } from "../../constants/navigation";

const LinkedInIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
  </svg>
);

const InstagramIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const XSocialIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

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

  const socialLinks = [
    {
      label: "Prosync Global on LinkedIn",
      href: "https://www.linkedin.com/company/prosyncglobal/",
      icon: LinkedInIcon,
      external: true,
    },
    {
      label: "Prosync Global on Instagram",
      href: "#",
      icon: InstagramIcon,
      external: false,
    },
    {
      label: "Prosync Global on X",
      href: "#",
      icon: XSocialIcon,
      external: false,
    },
    {
      label: "Email Prosync Global",
      href: `mailto:${globalCompanyData.email}`,
      icon: Mail,
      external: false,
    },
  ];

  return (
    <footer className="w-full bg-brand-navy text-white font-body antialiased mt-auto">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-5 pb-4">
        {/* Main Grid: Ultra-Compact Institutional Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-3 pb-4 border-b border-white/12 items-start">
          {/* Column 1: Brand & Positioning */}
          <div className="lg:col-span-4 space-y-1">
            <Link to="/" className="inline-flex items-center gap-1.5 group">
              <div className="w-5 h-5 rounded overflow-hidden bg-white p-0.5 flex items-center justify-center">
                <img
                  src={globalCompanyData.iconUrl}
                  alt="Prosync Global"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-sm font-semibold font-heading tracking-[-0.02em] text-white">
                Prosync <span className="font-normal text-slate-300">Global</span>
              </span>
            </Link>

            <p className="text-[11px] font-medium font-heading text-slate-200 leading-tight">
              {globalCompanyData.tagline}
            </p>

            <p className="text-[11px] text-slate-400 leading-[1.35] max-w-sm">
              An institutional investment research and decision-support partner for family offices, AIFs, private equity and venture capital firms, asset managers, hedge funds, and investment advisors.
            </p>
          </div>

          {/* Column 2: Quick Links (2-column compact grid) */}
          <div className="lg:col-span-2 space-y-1">
            <h4 className="text-[10px] font-medium tracking-[0.08em] uppercase text-slate-400">
              Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-0.5">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[11px] text-slate-300 hover:text-white transition-colors leading-tight inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Six Service Verticals (2-column compact grid) */}
          <div className="lg:col-span-4 space-y-1">
            <h4 className="text-[10px] font-medium tracking-[0.08em] uppercase text-slate-400">
              Research Verticals
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-0.5">
              {SERVICE_VERTICALS.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={service.to}
                    className="text-[11px] text-slate-300 hover:text-white transition-colors leading-tight inline-block"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect & Social */}
          <div className="lg:col-span-2 space-y-1.5">
            <h4 className="text-[10px] font-medium tracking-[0.08em] uppercase text-slate-400">
              Connect
            </h4>

            <div className="flex items-center gap-1.5 text-[11px]">
              <Mail className="w-3 h-3 text-slate-400 shrink-0" />
              <a
                href={`mailto:${globalCompanyData.email}`}
                className="text-slate-200 hover:text-white hover:underline font-medium transition-colors truncate"
              >
                {globalCompanyData.email}
              </a>
            </div>

            <div className="flex items-center gap-1.5 pt-0.5">
              <h4 className="text-[10px] font-medium tracking-[0.08em] uppercase text-slate-400 mr-1">
                Social
              </h4>
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    onClick={item.href === "#" ? (e) => e.preventDefault() : undefined}
                    className="w-6 h-6 rounded-full bg-white/6 border border-white/15 flex items-center justify-center text-slate-300 hover:border-white/40 hover:text-white hover:bg-white/12 transition-colors"
                  >
                    <Icon className="w-3 h-3" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400 leading-none">
          <div>
            © {new Date().getFullYear()} Prosync Global. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-3 gap-y-1.5 font-medium">
            <Link to="/privacy-policy" className="hover:text-white hover:underline transition-colors">
              Privacy Policy
            </Link>
            <span className="text-white/20">•</span>
            <Link to="/cookie-notice" className="hover:text-white hover:underline transition-colors">
              Cookie Notice
            </Link>
            <span className="text-white/20">•</span>
            <button
              onClick={() => setActiveModal("terms")}
              className="hover:text-white hover:underline cursor-pointer transition-colors"
            >
              Terms of Use
            </button>
            <span className="text-white/20">•</span>
            <button
              onClick={() => setActiveModal("disclaimer")}
              className="hover:text-white hover:underline cursor-pointer transition-colors"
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
