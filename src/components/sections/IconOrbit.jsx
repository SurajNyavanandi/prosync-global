import { Link } from "react-router-dom";
import {
  TrendingUp,
  FileSpreadsheet,
  SearchCheck,
  Briefcase,
  Calculator,
  LineChart,
} from "lucide-react";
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
 * Monochrome Horizontal Service Strip
 * Smooth infinite horizontal marquee using existing service verticals only.
 */
export default function IconOrbit() {
  return (
    <div className="w-full pt-8 border-t border-black/6 overflow-hidden marquee-wrapper marquee-mask">
      <div className="marquee-track items-center gap-10 pr-10">
        {SERVICE_VERTICALS.map((service, idx) => {
          const Icon = ICON_MAP[idx];
          return (
            <Link
              key={`primary-${service.slug}`}
              to={service.to}
              title={service.title}
              aria-label={service.title}
              className="group flex items-center gap-2.5 text-brand-text-light hover:text-brand-navy transition-colors whitespace-nowrap shrink-0"
            >
              <Icon className="w-4 h-4 shrink-0 stroke-[1.5]" />
              <span className="text-xs font-medium tracking-tight">
                {service.shortTitle || service.title}
              </span>
            </Link>
          );
        })}
        {SERVICE_VERTICALS.map((service, idx) => {
          const Icon = ICON_MAP[idx];
          return (
            <Link
              key={`clone-${service.slug}`}
              to={service.to}
              tabIndex={-1}
              aria-hidden="true"
              className="group flex items-center gap-2.5 text-brand-text-light hover:text-brand-navy transition-colors whitespace-nowrap shrink-0"
            >
              <Icon className="w-4 h-4 shrink-0 stroke-[1.5]" />
              <span className="text-xs font-medium tracking-tight">
                {service.shortTitle || service.title}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
