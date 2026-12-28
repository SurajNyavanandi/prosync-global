import { PageLayout } from "../components/layout/PageLayout";
import { SectionHeader, Button } from "../components/common";

export default function NotFound() {
  return (
    <PageLayout
      title="Page Not Found | Prosync Global"
      description="The requested page could not be found."
      canonical="https://global.prosyncindia.com/"
      noindex
    >
      <section className="py-20 px-5 sm:px-8 max-w-3xl mx-auto text-center space-y-6">
        <SectionHeader
          centered
          eyebrow="404"
          title="Page Not Found"
          subtitle="The page you are looking for does not exist or has been moved."
        />
        <Button to="/" variant="navy">
          Back to Prosync Global
        </Button>
      </section>
    </PageLayout>
  );
}
