import { PageLayout } from "../components/layout/PageLayout";
import { SectionHeader } from "../components/common";

export default function PrivacyPolicy() {
  return (
    <PageLayout
      title="Privacy Policy | Prosync Global"
      description="Privacy policy and data handling practices for Prosync Global."
      canonical="https://global.prosyncindia.com/privacy-policy"
    >
      <section className="py-16 px-5 sm:px-8 max-w-4xl mx-auto space-y-6">
        <SectionHeader
          eyebrow="Legal & Privacy"
          title="Privacy Policy"
          subtitle="How Prosync Global collects, processes, and protects enquiry information."
        />
        <p className="type-body">
          Prosync Global collects only the information required for legitimate institutional enquiry handling and sample report delivery, and protects submitted data under strict confidentiality standards.
        </p>
      </section>
    </PageLayout>
  );
}
