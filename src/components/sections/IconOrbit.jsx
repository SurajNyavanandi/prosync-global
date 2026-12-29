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
 * Mirrors the calm single-row trust strip aesthetic from the architectural references.
 */
export default function IconOrbit() {
  return (
    <div className="w-full pt-8 border-t border-black/6">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-5 gap-x-6 items-center">
        {SERVICE_VERTICALS.map((service, idx) => {
          const Icon = ICON_MAP[idx];
          return (
            <Link
              key={service.slug}
              to={service.to}
              title={service.title}
              aria-label={service.title}
              className="group flex items-center gap-2.5 text-brand-text-light hover:text-brand-navy transition-colors"
            >
              <Icon className="w-4 h-4 shrink-0 stroke-[1.5]" />
              <span className="text-xs font-medium tracking-tight truncate">
                {service.shortTitle || service.title}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
