import { Link, useLocation } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { PageLayout } from "../components/layout/PageLayout";
import { Button } from "../components/ui";

export default function ThankYou() {
  const { state } = useLocation();
  const whatsappUrl = state?.whatsappUrl || "";

  return (
    <PageLayout
      title="Thank You | Prosync Global"
      description="Thank you for contacting Prosync Global."
      canonical="https://global.prosyncindia.com/thank-you"
      noindex
    >
      <section className="py-8 sm:py-12 px-4 sm:px-10 lg:px-12 bg-neutral-50 border-b border-neutral-200/80">
        <div className="max-w-3xl mx-auto text-center space-y-2.5">
          <h1 className="type-page-title text-brand-navy">Thank You for Reaching Out</h1>
          <p className="text-sm sm:text-base text-neutral-600 leading-[1.6]">
            Our research team has received your enquiry and will respond shortly.
          </p>
        </div>
      </section>

      <section className="py-8 sm:py-12 px-4 sm:px-10 lg:px-12 bg-white">
        <div className="max-w-xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3">
          {whatsappUrl && (
            <Button asChild variant="navy" size="lg" className="w-full sm:w-auto min-h-[44px]">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-4 h-4" />
                <span>Send on WhatsApp</span>
              </a>
            </Button>
          )}
          <Button asChild variant={whatsappUrl ? "secondary" : "navy"} size="lg" className="w-full sm:w-auto min-h-[44px]">
            <Link to="/">Return to Home</Link>
          </Button>
        </div>
      </section>
    </PageLayout>
  );
}
