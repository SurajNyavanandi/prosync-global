import { ShieldCheck } from "lucide-react";

/**
 * Dark Rounded Window Card (matching reference terminal/window aesthetic)
 * Displays the existing Operating Model content in a crisp dark frame.
 */
export default function CodeWindow() {
  return (
    <div className="w-full max-w-3xl mx-auto rounded-2xl bg-brand-navy-dark text-white shadow-2xl border border-white/10 overflow-hidden text-left">
      {/* Window Chrome Bar */}
      <div className="px-4 py-3 bg-white/[0.03] border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
        </div>
        <span className="text-[11px] font-mono text-slate-400 tracking-wide">
          Operating Model
        </span>
        <ShieldCheck className="w-4 h-4 text-brand-orange" />
      </div>

      {/* Monospace / Structured Body */}
      <div className="p-6 sm:p-8 font-mono text-xs sm:text-sm space-y-4">
        <div>
          <div className="text-brand-orange-light font-semibold">
            01 // Public &amp; Private Markets
          </div>
          <div className="text-slate-300 mt-1 leading-relaxed">
            Listed equities, PE/VC, AIFs &amp; unlisted company evaluations
          </div>
        </div>
        <div className="border-t border-white/10 pt-4">
          <div className="text-brand-orange-light font-semibold">
            02 // Decision-Ready Deliverables
          </div>
          <div className="text-slate-300 mt-1 leading-relaxed">
            IC memos, integrated financial models &amp; diligence packs
          </div>
        </div>
        <div className="border-t border-white/10 pt-4">
          <div className="text-brand-orange-light font-semibold">
            03 // Priority Markets
          </div>
          <div className="text-slate-300 mt-1 leading-relaxed">
            Serving investment teams across India, the Middle East &amp; Singapore
          </div>
        </div>
      </div>
    </div>
  );
}
