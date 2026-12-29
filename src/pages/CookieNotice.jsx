import { Link } from "react-router-dom";
import { PageLayout } from "../components/layout/PageLayout";

export default function CookieNotice() {
  return (
    <PageLayout
      title="Cookie Notice | Prosync Global"
      description="Cookie notice and analytics preferences for Prosync Global."
      canonical="https://global.prosyncindia.com/cookie-notice"
    >
      <section className="py-14 sm:py-20 px-6 sm:px-10 lg:px-12 bg-neutral-50 border-b border-neutral-200/80">
        <div className="max-w-4xl mx-auto space-y-3">
          <nav aria-label="Breadcrumb" className="text-xs text-neutral-500 flex items-center gap-1.5">
            <Link to="/" className="hover:text-brand-navy transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-neutral-700">Cookie Notice</span>
          </nav>
          <h1 className="type-hero text-brand-navy">Cookie Notice</h1>
          <p className="type-body-lead text-neutral-600">
            Information about essential and analytics cookies used on global.prosyncindia.com.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 px-6 sm:px-10 lg:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-base text-neutral-600 leading-[1.75]">
            We use essential cookies for site functionality and, where consented, analytics cookies (Google Analytics 4) to understand aggregate site usage and improve our research portal.
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
