import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowUpRight, Mail, ShieldCheck } from "lucide-react";
import { PageLayout } from "../components/layout/PageLayout";
import { SectionHeader } from "../components/common";
import {
  Badge,
  Button,
  Card,
  CardContent,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "../components/ui";
import { SERVICE_VERTICALS } from "../constants/navigation";
import { globalCompanyData } from "../data/globalCompanyData";
import { submitEnquiry } from "../services/api";
import { buildBreadcrumbSchema, trackEnquirySubmit } from "../utils";

export default function Contact() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get("service") || SERVICE_VERTICALS[0].title;

  const [form, setForm] = useState({
    name: "",
    company: "",
    designation: "",
    businessEmail: "",
    country: "",
    serviceRequirement: preselectedService,
    message: "",
    website: "", // honeypot
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", url: "https://global.prosyncindia.com/" },
    { name: "Contact", url: "https://global.prosyncindia.com/contact" },
  ]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Honeypot spam check
    if (form.website) return;

    if (!form.name.trim() || !form.company.trim() || !form.businessEmail.trim() || !form.country.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    setSubmitting(true);
    try {
      await submitEnquiry({
        name: form.name.trim(),
        company: form.company.trim(),
        designation: form.designation.trim(),
        businessEmail: form.businessEmail.trim(),
        country: form.country.trim(),
        serviceRequirement: form.serviceRequirement,
        message: form.message.trim(),
      });
      trackEnquirySubmit(form.serviceRequirement, form.country.trim());
      navigate("/thank-you");
    } catch (err) {
      setError(err.message || "Unable to submit your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageLayout
      title="Contact | Discuss Your Research Requirements | Prosync Global"
      description="Connect with Prosync Global to discuss your institutional investment research requirements or request an illustrative sample report."
      canonical="https://global.prosyncindia.com/contact"
      jsonLd={breadcrumb}
    >
      <section className="py-16 px-5 sm:px-8 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Context */}
        <div className="lg:col-span-5 space-y-6">
          <Badge>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
            Institutional Enquiries
          </Badge>
          <SectionHeader
            title="Discuss Your Research Requirements"
            subtitle="Share your mandate scope, target coverage, or sample report request. Our research team responds promptly under strict confidentiality."
          />

          <Card className="bg-brand-gray-surface shadow-2xs">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-brand-navy">
                <Mail className="w-4 h-4 text-brand-orange" />
                <a href={`mailto:${globalCompanyData.email}`} className="hover:underline">
                  {globalCompanyData.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-brand-text-light leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-brand-navy shrink-0 mt-0.5" />
                <span>
                  We collect only the information needed to respond to your institutional enquiry. All discussions are treated as confidential.
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7">
          <Card className="rounded-3xl shadow-sm">
            <CardContent className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Honeypot */}
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      required
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="company">Company / Organisation *</Label>
                    <Input
                      id="company"
                      required
                      type="text"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Fund, Family Office, or Firm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="designation">Designation</Label>
                    <Input
                      id="designation"
                      type="text"
                      name="designation"
                      value={form.designation}
                      onChange={handleChange}
                      placeholder="e.g., Portfolio Manager, Principal"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="businessEmail">Business Email *</Label>
                    <Input
                      id="businessEmail"
                      required
                      type="email"
                      name="businessEmail"
                      value={form.businessEmail}
                      onChange={handleChange}
                      placeholder="name@firm.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="country">Country *</Label>
                    <Input
                      id="country"
                      required
                      type="text"
                      name="country"
                      value={form.country}
                      onChange={handleChange}
                      placeholder="e.g., India, UAE, Singapore"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="serviceRequirement">Service Requirement *</Label>
                    <Select
                      value={form.serviceRequirement}
                      onValueChange={(value) =>
                        setForm((prev) => ({ ...prev, serviceRequirement: value }))
                      }
                    >
                      <SelectTrigger id="serviceRequirement">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {SERVICE_VERTICALS.map((s) => (
                          <SelectItem key={s.slug} value={s.title}>
                            {s.title}
                          </SelectItem>
                        ))}
                        <SelectItem value="Request a Sample Report">
                          Request a Sample Report
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="message">Research Scope / Notes</Label>
                  <Textarea
                    id="message"
                    rows={4}
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Briefly describe your coverage universe, timeline, or sample report interest."
                  />
                </div>

                {error && <p className="text-xs font-medium text-red-600">{error}</p>}

                <Button type="submit" variant="default" size="lg" disabled={submitting}>
                  <span>{submitting ? "Submitting..." : "Submit Enquiry"}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </PageLayout>
  );
}
