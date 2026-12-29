import { Link } from "react-router-dom";
import {
  TrendingUp,
  FileSpreadsheet,
  SearchCheck,
  Briefcase,
  Calculator,
  LineChart,
} from "lucide-react";
import { globalCompanyData } from "../../data/globalCompanyData";
import { SERVICE_VERTICALS } from "../../constants/navigation";

const ICON_MAP = [
  TrendingUp,
  FileSpreadsheet,
  SearchCheck,
  Briefcase,
  Calculator,
  LineChart,
];

/**
 * IconOrbit Component
 * Central Prosync Global circle surrounded by 6 white rounded icon tiles
 * connected by faint lines and dotted paths.
 */
export default function IconOrbit() {
  const leftTiles = SERVICE_VERTICALS.slice(0, 3);
  const rightTiles = SERVICE_VERTICALS.slice(3, 6);

  return (
    <div className="relative w-full max-w-3xl mx-auto py-8 px-4">
      {/* Subtle horizontal connecting line */}
      <div
        className="hidden sm:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[78%] h-px border-t border-dashed border-brand-navy/15 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
        {/* Left 3 Tiles */}
        <div className="grid grid-cols-3 sm:grid-cols-2 gap-3 sm:gap-4 items-center">
          {leftTiles.map((service, idx) => {
            const Icon = ICON_MAP[idx];
            return (
              <Link
                key={service.slug}
                to={service.to}
                title={service.title}
                aria-label={service.title}
                className="w-14 h-14 rounded-2xl bg-white border border-black/8 shadow-md hover:shadow-lg hover:border-brand-orange/40 hover:-translate-y-0.5 transition-all flex items-center justify-center text-brand-navy hover:text-brand-orange"
              >
                <Icon className="w-5 h-5" />
              </Link>
            );
          })}
        </div>

        {/* Central Circle */}
        <div className="relative shrink-0 flex items-center justify-center">
          <div className="w-20 h-20 rounded-full bg-brand-navy/5 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-navy to-brand-navy-dark border border-white/20 shadow-xl flex items-center justify-center p-2.5">
              <img
                src={globalCompanyData.iconUrl}
                alt="Prosync Global"
                className="w-full h-full object-contain rounded-full bg-white p-0.5"
              />
            </div>
          </div>
        </div>

        {/* Right 3 Tiles */}
        <div className="grid grid-cols-3 sm:grid-cols-2 gap-3 sm:gap-4 items-center">
          {rightTiles.map((service, idx) => {
            const Icon = ICON_MAP[idx + 3];
            return (
              <Link
                key={service.slug}
                to={service.to}
                title={service.title}
                aria-label={service.title}
                className="w-14 h-14 rounded-2xl bg-white border border-black/8 shadow-md hover:shadow-lg hover:border-brand-orange/40 hover:-translate-y-0.5 transition-all flex items-center justify-center text-brand-navy hover:text-brand-orange"
              >
                <Icon className="w-5 h-5" />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
