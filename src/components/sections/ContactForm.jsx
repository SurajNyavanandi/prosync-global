import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { ArrowUpRight } from "lucide-react";
import {
  Button,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "../ui";
import { SERVICE_VERTICALS } from "../../constants/navigation";
import { submitEnquiry } from "../../services/api";
import { trackEnquirySubmit } from "../../utils";

/**
 * Reusable ContactForm powered by react-hook-form and Radix UI primitives.
 * Preserves all existing fields, labels, placeholders, honeypot, and submission flow verbatim.
 */
export default function ContactForm({ preselectedService }) {
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      company: "",
      designation: "",
      businessEmail: "",
      country: "",
      serviceRequirement: preselectedService || SERVICE_VERTICALS[0].title,
      message: "",
      website: "", // honeypot
    },
  });

  const onSubmit = async (data) => {
    setSubmitError("");

    // Honeypot spam check
    if (data.website) return;

    try {
      await submitEnquiry({
        name: data.name.trim(),
        company: data.company.trim(),
        designation: data.designation.trim(),
        businessEmail: data.businessEmail.trim(),
        country: data.country.trim(),
        serviceRequirement: data.serviceRequirement,
        message: data.message.trim(),
      });
      trackEnquirySubmit(data.serviceRequirement, data.country.trim());
      navigate("/thank-you");
    } catch (err) {
      setSubmitError(err.message || "Unable to submit your enquiry. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
        {...register("website")}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name *</Label>
          <Input
            id="name"
            type="text"
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            {...register("name", {
              required: "Please complete all required fields.",
            })}
          />
          {errors.name && (
            <p className="text-xs font-medium text-red-600">{errors.name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="company">Company / Organisation *</Label>
          <Input
            id="company"
            type="text"
            placeholder="Fund, Family Office, or Firm"
            aria-invalid={Boolean(errors.company)}
            {...register("company", {
              required: "Please complete all required fields.",
            })}
          />
          {errors.company && (
            <p className="text-xs font-medium text-red-600">{errors.company.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <Label htmlFor="designation">Designation</Label>
          <Input
            id="designation"
            type="text"
            placeholder="e.g., Portfolio Manager, Principal"
            {...register("designation")}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="businessEmail">Business Email *</Label>
          <Input
            id="businessEmail"
            type="email"
            placeholder="name@firm.com"
            aria-invalid={Boolean(errors.businessEmail)}
            {...register("businessEmail", {
              required: "Please complete all required fields.",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please enter a valid email address.",
              },
            })}
          />
          {errors.businessEmail && (
            <p className="text-xs font-medium text-red-600">{errors.businessEmail.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <Label htmlFor="country">Country *</Label>
          <Input
            id="country"
            type="text"
            placeholder="e.g., India, UAE, Singapore"
            aria-invalid={Boolean(errors.country)}
            {...register("country", {
              required: "Please complete all required fields.",
            })}
          />
          {errors.country && (
            <p className="text-xs font-medium text-red-600">{errors.country.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="serviceRequirement">Service Requirement *</Label>
          <Controller
            name="serviceRequirement"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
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
            )}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Research Scope / Notes</Label>
        <Textarea
          id="message"
          rows={5}
          placeholder="Briefly describe your coverage universe, timeline, or sample report interest."
          {...register("message")}
        />
      </div>

      {submitError && <p className="text-xs font-medium text-red-600">{submitError}</p>}

      <div className="pt-1">
        <Button
          type="submit"
          variant="navy"
          size="lg"
          disabled={isSubmitting}
          className="active:scale-[0.98]"
        >
          <span>{isSubmitting ? "Submitting..." : "Submit Enquiry"}</span>
          <ArrowUpRight className="w-4 h-4" />
        </Button>
      </div>
    </form>
  );
}
