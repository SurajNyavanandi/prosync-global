import { PageLayout } from "../components/layout/PageLayout";
import { SectionHeader } from "../components/common";

export default function CookieNotice() {
  return (
    <PageLayout
      title="Cookie Notice | Prosync Global"
      description="Cookie notice and analytics preferences for Prosync Global."
      canonical="https://global.prosyncindia.com/cookie-notice"
    >
      <section className="py-16 px-5 sm:px-8 max-w-4xl mx-auto space-y-6">
        <SectionHeader
          eyebrow="Legal & Privacy"
          title="Cookie Notice"
          subtitle="Information about essential and analytics cookies used on global.prosyncindia.com."
        />
        <p className="type-body">
          We use essential cookies for site functionality and, where consented, analytics cookies (Google Analytics 4) to understand aggregate site usage and improve our research portal.
        </p>
      </section>
    </PageLayout>
  );
}
