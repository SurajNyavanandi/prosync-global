import { Link } from "react-router-dom";
import { PageLayout } from "../components/layout/PageLayout";

export default function PrivacyPolicy() {
  return (
    <PageLayout
      title="Privacy Policy | Prosync Global"
      description="Privacy policy and data handling practices for Prosync Global."
      canonical="https://global.prosyncindia.com/privacy-policy"
    >
      <section className="py-14 sm:py-20 px-6 sm:px-10 lg:px-12 bg-neutral-50 border-b border-neutral-200/80">
        <div className="max-w-4xl mx-auto space-y-3">
          <nav aria-label="Breadcrumb" className="text-xs text-neutral-500 flex items-center gap-1.5">
            <Link to="/" className="hover:text-brand-navy transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-neutral-700">Privacy Policy</span>
          </nav>
          <h1 className="type-hero text-brand-navy">Privacy Policy</h1>
          <p className="type-body-lead text-neutral-600">
            How Prosync Global collects, processes, and protects enquiry information.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 px-6 sm:px-10 lg:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-base text-neutral-600 leading-[1.75]">
            Prosync Global collects only the information required for legitimate institutional enquiry handling and sample report delivery, and protects submitted data under strict confidentiality standards.
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
