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
      <section className="py-8 sm:py-12 px-4 sm:px-8 lg:px-12 bg-neutral-50 border-b border-neutral-200/80">
        <div className="max-w-3xl mx-auto text-center space-y-2.5">
          <p className="text-xs font-mono text-neutral-500">404</p>
          <h1 className="type-page-title text-brand-navy">Page Not Found</h1>
          <p className="text-sm sm:text-base text-neutral-600 leading-[1.6]">
            The page you are looking for does not exist or has been moved.
          </p>
        </div>
      </section>

      <section className="py-8 sm:py-12 px-4 sm:px-8 lg:px-12 bg-white text-center">
        <Button asChild variant="navy" size="lg">
          <Link to="/">Back to Prosync Global</Link>
        </Button>
      </section>
    </PageLayout>
  );
}
