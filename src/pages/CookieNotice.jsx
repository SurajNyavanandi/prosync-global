import { PageLayout } from "../components/layout/PageLayout";

export default function CookieNotice() {
  return (
    <PageLayout
      title="Cookie Notice | Prosync Global"
      description="Cookie notice and analytics preferences for Prosync Global."
      canonical="https://global.prosyncindia.com/cookie-notice"
    >
      <section className="py-7 sm:py-9 px-4 sm:px-8 lg:px-12 bg-neutral-50 border-b border-neutral-200/80">
        <div className="max-w-4xl mx-auto">
          <h1 className="type-page-title text-brand-navy">Cookie Notice</h1>
        </div>
      </section>

      <section className="py-8 sm:py-12 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-base text-neutral-600 leading-[1.75]">
            We use essential cookies for site functionality and, where consented, analytics cookies (Google Analytics 4) to understand aggregate site usage and improve our research portal.
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
