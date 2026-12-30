/**
 * Operating Model Horizontal Bar
 * Styled as a clean, elevated white horizontal bar with vertical hairline dividers
 * matching the architectural floating strip pattern while keeping existing text verbatim.
 */
export default function CodeWindow() {
  return (
    <div className="w-full rounded-2xl bg-white border border-black/8 shadow-[0_12px_40px_rgba(11,31,51,0.06)] overflow-hidden text-left">
      <div className="px-4 sm:px-8 py-2.5 sm:py-3 border-b border-black/6 bg-brand-gray-surface/70 flex items-center justify-between">
        <span className="text-[11px] font-medium tracking-[0.08em] uppercase text-brand-text-light">
          Operating Model
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/8">
        <div className="p-4 sm:px-8 sm:py-6 space-y-1.5">
          <div className="text-sm font-heading font-semibold text-brand-navy tracking-tight">
            Public &amp; Private Markets
          </div>
          <div className="text-sm text-brand-text-muted leading-relaxed">
            Listed equities, PE/VC, AIFs &amp; unlisted company evaluations
          </div>
        </div>

        <div className="p-4 sm:px-8 sm:py-6 space-y-1.5">
          <div className="text-sm font-heading font-semibold text-brand-navy tracking-tight">
            Decision-Ready Deliverables
          </div>
          <div className="text-sm text-brand-text-muted leading-relaxed">
            IC memos, integrated financial models &amp; diligence packs
          </div>
        </div>

        <div className="p-4 sm:px-8 sm:py-6 space-y-1.5">
          <div className="text-sm font-heading font-semibold text-brand-navy tracking-tight">
            Priority Markets
          </div>
          <div className="text-sm text-brand-text-muted leading-relaxed">
            Serving investment teams across India, the Middle East &amp; Singapore
          </div>
        </div>
      </div>
    </div>
  );
}
