import { PageLayout } from "../components/layout/PageLayout";
import { SectionHeader, Button } from "../components/common";

export default function ThankYou() {
  return (
    <PageLayout
      title="Thank You | Prosync Global"
      description="Thank you for contacting Prosync Global."
      canonical="https://global.prosyncindia.com/thank-you"
      noindex
    >
      <section className="py-20 px-5 sm:px-8 max-w-3xl mx-auto text-center space-y-6">
        <SectionHeader
          centered
          eyebrow="Enquiry Received"
          title="Thank You for Reaching Out"
          subtitle="Our research team has received your enquiry and will respond shortly."
        />
        <Button to="/" variant="navy">
          Return to Home
        </Button>
      </section>
    </PageLayout>
  );
}
