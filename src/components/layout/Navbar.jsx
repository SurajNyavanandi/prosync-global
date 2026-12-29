import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ArrowUpRight,
  Building2,
  Briefcase,
  FileText,
  Users,
  Mail,
  Globe,
  ChevronRight,
  Layers,
} from "lucide-react";
import { globalCompanyData } from "../../data/globalCompanyData";
import { NAV_LINKS } from "../../constants/navigation";
import { useScrollState } from "../../hooks/useScrollState";
import { trackEvent } from "../../utils";
import { Button, Sheet, SheetContent, SheetTitle, SheetTrigger, Separator } from "../ui";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isScrolled } = useScrollState(20);
  const { pathname } = useLocation();

  const drawerLinks = [
    { label: "Home", to: "/", icon: Building2, desc: "Your Extended Investment Research Team" },
    { label: "About Us", to: "/about", icon: Users, desc: "Research philosophy, QA & confidentiality" },
    { label: "Services", to: "/services", icon: Briefcase, desc: "Six institutional research verticals" },
    { label: "Who We Serve", to: "/who-we-serve", icon: Layers, desc: "Family offices, PE/VC, AIFs & fund houses" },
    { label: "Insights", to: "/insights", icon: FileText, desc: "Research perspectives & sample reports" },
    { label: "Contact", to: "/contact", icon: Mail, desc: "Discuss your research requirements" },
  ];

  const isActiveLink = (to) => {
    if (to === "/") return pathname === "/";
    return pathname.startsWith(to);
  };

  return (
    <header className="fixed top-3 left-4 right-4 z-40 pointer-events-none">
      <div
        className={`pointer-events-auto w-full max-w-6xl mx-auto px-4 sm:px-6 rounded-2xl transition-all duration-300 border border-black/8 flex items-center justify-between gap-4 ${
          isScrolled
            ? "py-2.5 bg-white/90 backdrop-blur-xl shadow-md"
            : "py-3 bg-white/80 backdrop-blur-md shadow-sm"
        }`}
      >
        {/* Brand Wordmark & Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 sm:gap-3 group shrink-0 select-none py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-xl"
          aria-label="Prosync Global Home"
        >
          <div className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 flex items-center justify-center rounded-xl bg-white shadow-2xs border border-black/6 p-0.5">
            <img
              src={globalCompanyData.iconUrl}
              alt="Prosync Global Logo"
              className="w-full h-full object-contain rounded-lg"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-[17px] sm:text-xl font-bold font-heading tracking-tight text-brand-navy group-hover:text-brand-orange transition-colors duration-200 leading-none">
              Prosync
            </span>
            <span className="text-[9px] sm:text-[10px] font-mono tracking-[0.22em] text-brand-orange uppercase mt-0.5 font-semibold">
              Global
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => {
            const active = isActiveLink(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors duration-200 select-none whitespace-nowrap rounded-md px-1.5 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                  active
                    ? "text-brand-orange font-semibold"
                    : "text-brand-text-dark hover:text-brand-orange"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right CTA + Cross-link */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href={globalCompanyData.indiaDomain}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("cross_link_click", { target: "prosyncindia", location: "header" })}
            className="text-xs font-medium text-brand-text-light hover:text-brand-navy transition-colors inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-black/8 bg-white/85 shadow-2xs hover:shadow-xs"
            title="Visit Prosync India"
          >
            <Globe className="w-3.5 h-3.5 text-brand-navy" />
            <span>Prosync India</span>
          </a>

          <Button asChild variant="navy" size="default">
            <Link
              to="/contact"
              onClick={() => trackEvent("cta_click", { cta: "discuss_research_requirements", location: "header" })}
            >
              <span>Discuss Your Research Requirements</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </Button>
        </div>

        {/* Mobile / Tablet Right Controls using shadcn Sheet */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <Button asChild variant="navy" size="sm" className="text-[11px] h-8 px-3.5">
            <Link
              to="/contact"
              onClick={() => trackEvent("cta_click", { cta: "discuss_mobile", location: "header" })}
            >
              <span>Discuss</span>
            </Link>
          </Button>

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <button
                className="p-1.5 text-brand-navy hover:text-brand-orange transition-colors flex items-center justify-center cursor-pointer rounded-lg"
                aria-label="Open Navigation Menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </SheetTrigger>

            <SheetContent aria-label="Mobile Navigation">
              <div className="px-5 pt-5 pb-4 border-b border-black/6 flex items-center justify-between bg-white/60">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-lg overflow-hidden bg-white p-0.5 border border-black/8 flex items-center justify-center">
                    <img
                      src={globalCompanyData.iconUrl}
                      alt="Prosync Global Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <SheetTitle className="leading-tight">Prosync</SheetTitle>
                    <span className="text-[9px] font-mono uppercase tracking-widest text-brand-orange block">
                      Global
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-10 h-10 rounded-xl bg-black/4 hover:bg-black/8 text-brand-navy flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close Navigation Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-5 space-y-1.5 overscroll-contain">
                {drawerLinks.map((item) => {
                  const Icon = item.icon;
                  const active = isActiveLink(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`group flex items-center justify-between p-3.5 rounded-2xl transition-all duration-150 min-h-12.5 ${
                        active
                          ? "bg-brand-navy text-white shadow-xs"
                          : "text-brand-text-dark hover:bg-brand-gray-surface active:bg-slate-100"
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            active
                              ? "bg-brand-orange text-white"
                              : "bg-brand-gray-surface text-brand-navy group-hover:bg-brand-navy group-hover:text-white"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="truncate">
                          <span
                            className={`text-sm font-bold font-heading block leading-snug ${
                              active ? "text-white" : "text-brand-navy"
                            }`}
                          >
                            {item.label}
                          </span>
                          <span
                            className={`text-[11px] font-body truncate block ${
                              active ? "text-slate-300" : "text-brand-text-light"
                            }`}
                          >
                            {item.desc}
                          </span>
                        </div>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                          active ? "text-brand-orange-light" : "text-slate-400"
                        }`}
                      />
                    </Link>
                  );
                })}

                <Separator className="my-4" />

                {/* Back-to-back link to Prosync India */}
                <div className="space-y-2">
                  <span className="px-3 pb-1 text-[10px] font-mono uppercase tracking-[0.2em] text-brand-text-light font-bold block">
                    Prosync Group
                  </span>
                  <a
                    href={globalCompanyData.indiaDomain}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-black/4 text-xs font-semibold font-body text-brand-navy transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <Globe className="w-4 h-4 text-brand-orange shrink-0" />
                      <span>Prosync India (prosyncindia.com)</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                </div>
              </div>

              <div className="p-4 border-t border-black/6 bg-white/90">
                <Button asChild variant="navy" className="w-full rounded-xl h-11">
                  <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
                    <span>Discuss Your Research Requirements</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
