import { Link } from "react-router-dom";
import { PageLayout } from "../components/layout/PageLayout";
import { Button } from "../components/ui";

export default function NotFound() {
  return (
    <PageLayout
      title="Page Not Found | Prosync Global"
      description="The requested page could not be found."
      canonical="https://global.prosyncindia.com/"
      noindex
    >
      <section className="py-16 sm:py-24 px-6 sm:px-10 lg:px-12 bg-neutral-50 border-b border-neutral-200/80">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <p className="text-xs font-mono text-neutral-500">404</p>
          <h1 className="type-hero text-brand-navy">Page Not Found</h1>
          <p className="type-body-lead text-neutral-600">
            The page you are looking for does not exist or has been moved.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 sm:px-10 lg:px-12 bg-white text-center">
        <Button asChild variant="navy" size="lg">
          <Link to="/">Back to Prosync Global</Link>
        </Button>
      </section>
    </PageLayout>
  );
}
