import { PageLayout } from "../components/layout/PageLayout";
import { Button } from "../components/ui";
import { Link } from "react-router-dom";

export default function ThankYou() {
  return (
    <PageLayout
      title="Thank You | Prosync Global"
      description="Thank you for contacting Prosync Global."
      canonical="https://global.prosyncindia.com/thank-you"
      noindex
    >
      <section className="py-16 sm:py-24 px-6 sm:px-10 lg:px-12 bg-neutral-50 border-b border-neutral-200/80">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h1 className="type-hero text-brand-navy">Thank You for Reaching Out</h1>
          <p className="type-body-lead text-neutral-600">
            Our research team has received your enquiry and will respond shortly.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 sm:px-10 lg:px-12 bg-white text-center">
        <Button asChild variant="navy" size="lg">
          <Link to="/">Return to Home</Link>
        </Button>
      </section>
    </PageLayout>
  );
}
