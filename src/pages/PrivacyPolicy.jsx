import { PageLayout } from "../components/layout/PageLayout";

export default function PrivacyPolicy() {
  return (
    <PageLayout
      title="Privacy Policy | Prosync Global"
      description="Privacy policy and data handling practices for Prosync Global."
      canonical="https://global.prosyncindia.com/privacy-policy"
    >
      <section className="py-7 sm:py-9 px-4 sm:px-8 lg:px-12 bg-neutral-50 border-b border-neutral-200/80">
        <div className="max-w-4xl mx-auto">
          <h1 className="type-page-title text-brand-navy">Privacy Policy</h1>
        </div>
      </section>

      <section className="py-8 sm:py-12 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-base text-neutral-600 leading-[1.75]">
            Prosync Global collects only the information required for legitimate institutional enquiry handling and sample report delivery, and protects submitted data under strict confidentiality standards.
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
