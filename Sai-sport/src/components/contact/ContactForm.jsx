import { useId, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  ChevronDown,
  Mail,
  MessageSquare,
  Phone,
  Tag,
  User,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { CONTACT_FORM_DATA } from "../../data/contactData";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ENQUIRY_API_ENDPOINT = import.meta.env.VITE_ENQUIRY_API_URL || "";

const INITIAL_VALUES = {
  fullName: "",
  email: "",
  phone: "",
  interestedIn: "",
  message: "",
};

const FIELD_BASE_CLASS =
  "w-full rounded-[8px] border border-[#243B60]/15 bg-[#F5F7F6] pl-10 text-[14.5px] text-[#243B60] placeholder:text-[#60656B]/65 transition-[border-color,background-color,box-shadow] duration-200 focus:border-[#38834B] focus:bg-white focus:shadow-[0_0_0_3px_rgba(56,131,75,0.12)] focus:outline-none";

const INPUT_CLASS = `${FIELD_BASE_CLASS} h-[48px] pr-4`;

const SELECT_CLASS = `${FIELD_BASE_CLASS} h-[48px] py-[11px] leading-[24px] pr-10 cursor-pointer appearance-none [&::picker-icon]:hidden [&::-ms-expand]:hidden`;

const FIELD_ICON_WRAPPER_CLASS =
  "relative text-[#60656B]/70 transition-colors duration-200 focus-within:text-[#38834B]";

const LABEL_CLASS =
  "mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#243B60]";

const validateContactForm = (values) => {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  const phoneDigits = values.phone.replace(/\D/g, "");
  if (!values.phone.trim()) {
    errors.phone = "Please enter your phone number.";
  } else if (phoneDigits.length < 7) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!values.interestedIn) {
    errors.interestedIn = "Please select a product or enquiry area.";
  }

  if (!values.message.trim()) {
    errors.message = "Please describe your requirements.";
  }

  return errors;
};

const ContactForm = ({ onSubmitEnquiry }) => {
  const [formValues, setFormValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);

  const formWrapperRef = useRef(null);

  const uid = useId();
  const fullNameId = `contact-fullname-${uid}`;
  const emailId = `contact-email-${uid}`;
  const phoneId = `contact-phone-${uid}`;
  const interestedId = `contact-interested-${uid}`;
  const messageId = `contact-message-${uid}`;

  useGSAP(
    () => {
      if (!formWrapperRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const select = gsap.utils.selector(formWrapperRef);
        const headerEls = select(".contact-form-header");
        const fieldEls = select(".contact-form-item");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: formWrapperRef.current,
            start: "top 88%",
            once: true,
          },
          delay: 0.12,
        });

        if (headerEls.length) {
          tl.from(
            headerEls,
            {
              y: 16,
              opacity: 0,
              duration: 0.65,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0
          );
        }

        if (fieldEls.length) {
          tl.from(
            fieldEls,
            {
              y: 18,
              opacity: 0,
              duration: 0.65,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.14
          );
        }
      });

      return () => mm.revert();
    },
    { scope: formWrapperRef }
  );

  const handleFieldChange = (field) => (event) => {
    const value = event.target.value;
    setFormValues((prev) => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }

    if (submissionStatus) {
      setSubmissionStatus(null);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Website Enquiry: ${formValues.interestedIn || "General Enquiry"}`
    );
    const body = encodeURIComponent(
      [
        `Full Name: ${formValues.fullName.trim()}`,
        `Email Address: ${formValues.email.trim()}`,
        `Phone Number: ${formValues.phone.trim()}`,
        `Interested In: ${formValues.interestedIn}`,
        `Message: ${formValues.message.trim()}`,
      ].join("\n")
    );
    return `mailto:${CONTACT_FORM_DATA.enquiryEmail}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateContactForm(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      fullName: formValues.fullName.trim(),
      email: formValues.email.trim(),
      phone: formValues.phone.trim(),
      interestedIn: formValues.interestedIn,
      message: formValues.message.trim(),
    };

    if (typeof onSubmitEnquiry === "function") {
      try {
        setIsSubmitting(true);
        await onSubmitEnquiry(payload);
        setFormValues(INITIAL_VALUES);
        setSubmissionStatus({
          type: "submitted",
          message: "Your enquiry has been sent to Sai Sports India.",
        });
      } catch (err) {
        setSubmissionStatus({
          type: "error",
          message:
            err?.message ||
            "Unable to submit your enquiry right now. Please try again or reach us directly.",
        });
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    if (ENQUIRY_API_ENDPOINT) {
      try {
        setIsSubmitting(true);
        const response = await fetch(ENQUIRY_API_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!response.ok) {
          throw new Error("Enquiry submission failed.");
        }
        setFormValues(INITIAL_VALUES);
        setSubmissionStatus({
          type: "submitted",
          message: "Your enquiry has been received by Sai Sports India.",
        });
      } catch {
        setSubmissionStatus({
          type: "error",
          message:
            "Enquiry service request could not be completed. Please send your validated request via email below.",
        });
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    // Honest notice when no backend enquiry API is connected
    setSubmissionStatus({
      type: "unconfigured",
      message:
        "Online form submission requires connecting the backend enquiry API (VITE_ENQUIRY_API_URL). Your enquiry is validated and ready to send directly via email.",
    });
  };

  return (
    <div
      ref={formWrapperRef}
      className="flex h-full flex-col rounded-[16px] border border-[#243B60]/12 bg-white p-6 sm:p-7 lg:p-8"
    >
      {/* Header with Subtle Top-Right Decorative Outline Envelope */}
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="contact-form-header font-heading text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-[#243B60] sm:text-[30px] lg:text-[32px]">
            {CONTACT_FORM_DATA.headingLead}{" "}
            <span className="text-[#38834B]">
              {CONTACT_FORM_DATA.headingAccent}
            </span>
          </h2>

          <p className="contact-form-header mt-2 text-[14.5px] leading-[1.6] text-[#60656B]">
            {CONTACT_FORM_DATA.description}
          </p>
        </div>

        <Mail
          size={36}
          strokeWidth={1.25}
          aria-hidden="true"
          className="contact-form-header pointer-events-none mt-0.5 shrink-0 text-[#243B60]/15"
        />
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-1 flex-col gap-4"
      >
        {/* Row 1: Full Name & Email Address */}
        <div className="contact-form-item grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={fullNameId} className={LABEL_CLASS}>
              Full Name <span className="text-[#38834B]">*</span>
            </label>
            <div className={FIELD_ICON_WRAPPER_CLASS}>
              <User
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <input
                id={fullNameId}
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={formValues.fullName}
                onChange={handleFieldChange("fullName")}
                placeholder="Enter your full name"
                aria-invalid={Boolean(errors.fullName)}
                className={INPUT_CLASS}
              />
            </div>
            {errors.fullName && (
              <p className="mt-1 text-[12px] text-red-700">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label htmlFor={emailId} className={LABEL_CLASS}>
              Email Address <span className="text-[#38834B]">*</span>
            </label>
            <div className={FIELD_ICON_WRAPPER_CLASS}>
              <Mail
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <input
                id={emailId}
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formValues.email}
                onChange={handleFieldChange("email")}
                placeholder="name@organization.com"
                aria-invalid={Boolean(errors.email)}
                className={INPUT_CLASS}
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-[12px] text-red-700">{errors.email}</p>
            )}
          </div>
        </div>

        {/* Row 2: Phone Number & Interested In */}
        <div className="contact-form-item grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={phoneId} className={LABEL_CLASS}>
              Phone Number <span className="text-[#38834B]">*</span>
            </label>
            <div className={FIELD_ICON_WRAPPER_CLASS}>
              <Phone
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <input
                id={phoneId}
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                value={formValues.phone}
                onChange={handleFieldChange("phone")}
                placeholder="+91 98XXXXXXXX"
                aria-invalid={Boolean(errors.phone)}
                className={INPUT_CLASS}
              />
            </div>
            {errors.phone && (
              <p className="mt-1 text-[12px] text-red-700">{errors.phone}</p>
            )}
          </div>

          <div>
            <label htmlFor={interestedId} className={LABEL_CLASS}>
              Interested In <span className="text-[#38834B]">*</span>
            </label>
            <div className={FIELD_ICON_WRAPPER_CLASS}>
              <Tag
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <select
                id={interestedId}
                name="interestedIn"
                required
                value={formValues.interestedIn}
                onChange={handleFieldChange("interestedIn")}
                aria-invalid={Boolean(errors.interestedIn)}
                style={{
                  WebkitAppearance: "none",
                  MozAppearance: "none",
                  appearance: "none",
                }}
                className={`${SELECT_CLASS} ${
                  formValues.interestedIn ? "text-[#243B60]" : "text-[#60656B]/80"
                }`}
              >
                <option value="" disabled>
                  Select requirement
                </option>
                {CONTACT_FORM_DATA.interestedInOptions.map((option) => (
                  <option key={option} value={option} className="text-[#243B60]">
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
              />
            </div>
            {errors.interestedIn && (
              <p className="mt-1 text-[12px] text-red-700">
                {errors.interestedIn}
              </p>
            )}
          </div>
        </div>

        {/* Row 3: Full-Width Message */}
        <div className="contact-form-item flex flex-1 flex-col">
          <label htmlFor={messageId} className={LABEL_CLASS}>
            Your Message <span className="text-[#38834B]">*</span>
          </label>
          <div className={`${FIELD_ICON_WRAPPER_CLASS} flex flex-1 flex-col`}>
            <MessageSquare
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-3.5"
            />
            <textarea
              id={messageId}
              name="message"
              rows={4}
              required
              value={formValues.message}
              onChange={handleFieldChange("message")}
              placeholder="Share product details, estimated quantity, customization needs, or delivery schedule..."
              aria-invalid={Boolean(errors.message)}
              className={`${FIELD_BASE_CLASS} min-h-[124px] flex-1 resize-y py-3 pr-4 leading-[1.55]`}
            />
          </div>
          {errors.message && (
            <p className="mt-1 text-[12px] text-red-700">{errors.message}</p>
          )}
        </div>

        {/* Honest Submission Feedback */}
        {submissionStatus && (
          <div
            role="status"
            className={`rounded-[8px] border p-4 text-[13.5px] leading-[1.55] ${
              submissionStatus.type === "submitted"
                ? "border-[#38834B]/40 bg-[#F3F8F4] text-[#243B60]"
                : "border-[#243B60]/15 bg-[#F5F7F6] text-[#243B60]"
            }`}
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle
                size={16}
                strokeWidth={1.85}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-[#38834B]"
              />
              <div>
                <p>{submissionStatus.message}</p>

                {submissionStatus.type !== "submitted" && (
                  <div className="mt-2.5 flex flex-wrap items-center gap-4 text-[12.5px] font-semibold">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 text-[#38834B] underline underline-offset-4 hover:text-[#243B60]"
                    >
                      <Mail size={14} aria-hidden="true" />
                      <span>
                        Send via Email ({CONTACT_FORM_DATA.enquiryEmail})
                      </span>
                    </a>
                    <a
                      href={CONTACT_FORM_DATA.enquiryPhoneHref}
                      className="inline-flex items-center gap-1.5 text-[#243B60] hover:text-[#38834B]"
                    >
                      <Phone size={14} aria-hidden="true" />
                      <span>{CONTACT_FORM_DATA.enquiryPhoneDisplay}</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="contact-form-item pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="group relative inline-flex h-[48px] items-center justify-center gap-2.5 overflow-hidden rounded-[8px] bg-[#38834B] px-7 text-sm font-semibold text-white transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#243B60] focus-visible:ring-offset-2 disabled:opacity-60 motion-reduce:transition-none"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-[#243B60] transition-transform duration-300 ease-out group-hover:translate-x-0 group-focus-visible:translate-x-0 motion-reduce:transition-none"
            />
            <span className="relative z-10">
              {isSubmitting ? "Sending..." : "Send Enquiry"}
            </span>
            <ArrowUpRight
              size={17}
              strokeWidth={1.85}
              aria-hidden="true"
              className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            />
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
