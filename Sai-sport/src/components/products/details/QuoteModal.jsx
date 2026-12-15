import { useCallback, useEffect, useRef, useState } from "react";
import { AlertCircle, ArrowUpRight, Mail, Phone, X } from "lucide-react";

import { useModalAnimation } from "../../../hooks/useProductDetailsAnimation";

const ENQUIRY_EMAIL = "puri.saisports@gmail.com";
const ENQUIRY_PHONE = "+91 9335907252";
const ENQUIRY_API_ENDPOINT = import.meta.env.VITE_ENQUIRY_API_URL || "";

const INITIAL_FORM = {
  fullName: "",
  organization: "",
  email: "",
  phone: "",
  quantity: "",
  message: "",
};

const validateQuoteForm = (values) => {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }

  if (!values.organization.trim()) {
    errors.organization = "Please enter your organization or team name.";
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  const phoneDigits = values.phone.replace(/\D/g, "");
  if (!values.phone.trim()) {
    errors.phone = "Please enter a contact phone number.";
  } else if (phoneDigits.length < 7) {
    errors.phone = "Please enter a valid phone number.";
  }

  const qty = Number(values.quantity);
  if (!values.quantity.toString().trim()) {
    errors.quantity = "Please enter the required quantity.";
  } else if (!Number.isSafeInteger(qty) || qty <= 0) {
    errors.quantity = "Quantity must be a whole number greater than zero.";
  }

  return errors;
};

/**
 * B2B Request a Quote modal with validation, GSAP entrance/exit, focus management, and scroll lock.
 */
const QuoteModal = ({
  isOpen,
  productName,
  productDetails,
  onClose,
  onSubmitEnquiry,
}) => {
  const [formValues, setFormValues] = useState(() => ({
    ...INITIAL_FORM,
    quantity: productDetails?.quantity
      ? String(productDetails.quantity)
      : "",
  }));
  const [errors, setErrors] = useState({});
  const [submissionStatus, setSubmissionStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const backdropRef = useRef(null);
  const panelRef = useRef(null);
  const firstInputRef = useRef(null);

  const { animateClose } = useModalAnimation(backdropRef, panelRef);

  const requestClose = useCallback(() => {
    if (isSubmitting) return;
    animateClose(() => {
      onClose?.();
    });
  }, [animateClose, isSubmitting, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 30);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        requestClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, requestClose]);

  if (!isOpen) return null;

  const handleFieldChange = (field) => (event) => {
    const nextValue = event.target.value;
    setFormValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (submissionStatus) {
      setSubmissionStatus(null);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Quote Enquiry: ${productName} (${formValues.quantity} units)`
    );
    const selectedBranding = Array.isArray(
      productDetails?.brandingPreference
    )
      ? productDetails.brandingPreference.join(", ")
      : productDetails?.brandingPreference;
    const body = encodeURIComponent(
      [
        `Product: ${productName}`,
        ...(productDetails
          ? [
              `Collection: ${productDetails.collection}`,
              `Category: ${productDetails.category}`,
              `Product Code: ${productDetails.productCode}`,
              `Colour: ${productDetails.colour}`,
              `Size: ${productDetails.size}`,
              `Branding Preference: ${selectedBranding || "Not selected"}`,
              productDetails.brandingNote
                ? `Branding Note: ${productDetails.brandingNote}`
                : null,
            ]
          : []),
        `Full Name: ${formValues.fullName.trim()}`,
        `Organization: ${formValues.organization.trim()}`,
        `Email: ${formValues.email.trim()}`,
        `Phone: ${formValues.phone.trim()}`,
        `Required Quantity: ${formValues.quantity.trim()}`,
        formValues.message.trim()
          ? `Message / Requirements: ${formValues.message.trim()}`
          : null,
      ]
        .filter(Boolean)
        .join("\n")
    );
    return `mailto:${ENQUIRY_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateQuoteForm(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      productName,
      ...(productDetails
        ? {
            collection: productDetails.collection,
            category: productDetails.category,
            productCode: productDetails.productCode,
            colour: productDetails.colour,
            size: productDetails.size,
            brandingPreference: productDetails.brandingPreference,
            brandingNote: productDetails.brandingNote,
          }
        : {}),
      fullName: formValues.fullName.trim(),
      organization: formValues.organization.trim(),
      email: formValues.email.trim(),
      phone: formValues.phone.trim(),
      quantity: Number(formValues.quantity),
      message: formValues.message.trim(),
    };

    if (typeof onSubmitEnquiry === "function") {
      try {
        setIsSubmitting(true);
        await onSubmitEnquiry(payload);
        setSubmissionStatus({
          type: "submitted",
          message: "Your enquiry has been sent to Sai Sports India.",
        });
      } catch (err) {
        setSubmissionStatus({
          type: "error",
          message:
            err?.message ||
            "Unable to submit enquiry right now. Please try again or reach us directly.",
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

    // Honest integration notice when no backend enquiry API is connected
    setSubmissionStatus({
      type: "unconfigured",
      message:
        "Online form submission requires connecting the backend enquiry API (VITE_ENQUIRY_API_URL). Your enquiry is validated and ready to send directly via email.",
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
    >
      {/* Backdrop */}
      <div
        ref={backdropRef}
        onClick={requestClose}
        className="fixed inset-0 bg-[#102638]/55 backdrop-blur-[2px]"
      />

      {/* Modal Panel */}
      <div
        ref={panelRef}
        className="relative z-10 w-full max-w-[540px] max-h-[90svh] overflow-y-auto bg-white border-t-[3px] border-[#38834B] shadow-[0_24px_60px_-15px_rgba(16,38,56,0.28)]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#102638]/[0.08] px-6 py-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38834B]">
              BULK &amp; CUSTOM ENQUIRY
            </p>
            <h2
              id="quote-modal-title"
              className="mt-1 font-heading text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#243B60]"
            >
              Request a Quote
            </h2>
          </div>

          <button
            type="button"
            onClick={requestClose}
            aria-label="Close quote modal"
            className="p-1.5 text-[#60656B] transition-colors duration-150 hover:text-[#243B60] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
          >
            <X size={20} strokeWidth={1.75} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
          {/* Pre-populated Selected Product */}
          <div>
            <label
              htmlFor="quote-product"
              className="block text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#243B60]"
            >
              Selected Product
            </label>
            <input
              id="quote-product"
              type="text"
              value={productName}
              readOnly
              className="mt-1.5 w-full border border-[#102638]/12 bg-[#F5F7F6] px-3.5 py-2.5 text-[14px] font-semibold text-[#243B60] focus:outline-none"
            />
          </div>

          {productDetails && (
            <dl className="grid grid-cols-1 gap-x-4 gap-y-2 border-y border-[#102638]/[0.08] py-3 text-[12px] sm:grid-cols-2">
              <div>
                <dt className="text-[#60656B]">Collection</dt>
                <dd className="font-semibold text-[#243B60]">
                  {productDetails.collection}
                </dd>
              </div>
              <div>
                <dt className="text-[#60656B]">Product Code</dt>
                <dd className="font-semibold text-[#243B60]">
                  {productDetails.productCode}
                </dd>
              </div>
              <div>
                <dt className="text-[#60656B]">Colour</dt>
                <dd className="font-semibold text-[#243B60]">
                  {productDetails.colour}
                </dd>
              </div>
              <div>
                <dt className="text-[#60656B]">Size</dt>
                <dd className="font-semibold text-[#243B60]">
                  {productDetails.size}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-[#60656B]">Branding Preference</dt>
                <dd className="font-semibold text-[#243B60]">
                  {Array.isArray(productDetails.brandingPreference) &&
                  productDetails.brandingPreference.length > 0
                    ? productDetails.brandingPreference.join(", ")
                    : "Not selected"}
                </dd>
                {productDetails.brandingNote && (
                  <p className="mt-1 text-[#60656B]">
                    {productDetails.brandingNote}
                  </p>
                )}
              </div>
            </dl>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="quote-fullname"
                className="block text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#243B60]"
              >
                Full Name <span className="text-[#38834B]">*</span>
              </label>
              <input
                ref={firstInputRef}
                id="quote-fullname"
                type="text"
                required
                value={formValues.fullName}
                onChange={handleFieldChange("fullName")}
                placeholder="Your name"
                className="mt-1.5 w-full border border-[#102638]/18 bg-white px-3.5 py-2.5 text-[14px] text-[#243B60] placeholder:text-[#60656B]/60 focus:border-[#38834B] focus:outline-none"
              />
              {errors.fullName && (
                <p className="mt-1 text-[12px] text-red-700">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="quote-organization"
                className="block text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#243B60]"
              >
                Organization Name <span className="text-[#38834B]">*</span>
              </label>
              <input
                id="quote-organization"
                type="text"
                required
                value={formValues.organization}
                onChange={handleFieldChange("organization")}
                placeholder="Club, school, or company"
                className="mt-1.5 w-full border border-[#102638]/18 bg-white px-3.5 py-2.5 text-[14px] text-[#243B60] placeholder:text-[#60656B]/60 focus:border-[#38834B] focus:outline-none"
              />
              {errors.organization && (
                <p className="mt-1 text-[12px] text-red-700">
                  {errors.organization}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="quote-email"
                className="block text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#243B60]"
              >
                Email Address <span className="text-[#38834B]">*</span>
              </label>
              <input
                id="quote-email"
                type="email"
                required
                value={formValues.email}
                onChange={handleFieldChange("email")}
                placeholder="name@organization.com"
                className="mt-1.5 w-full border border-[#102638]/18 bg-white px-3.5 py-2.5 text-[14px] text-[#243B60] placeholder:text-[#60656B]/60 focus:border-[#38834B] focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1 text-[12px] text-red-700">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="quote-phone"
                className="block text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#243B60]"
              >
                Phone Number <span className="text-[#38834B]">*</span>
              </label>
              <input
                id="quote-phone"
                type="tel"
                required
                value={formValues.phone}
                onChange={handleFieldChange("phone")}
                placeholder="+91 98XXXXXXXX"
                className="mt-1.5 w-full border border-[#102638]/18 bg-white px-3.5 py-2.5 text-[14px] text-[#243B60] placeholder:text-[#60656B]/60 focus:border-[#38834B] focus:outline-none"
              />
              {errors.phone && (
                <p className="mt-1 text-[12px] text-red-700">{errors.phone}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="quote-quantity"
              className="block text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#243B60]"
            >
              Required Quantity <span className="text-[#38834B]">*</span>
            </label>
            <input
              id="quote-quantity"
              type="number"
              min="1"
              required
              value={formValues.quantity}
              onChange={handleFieldChange("quantity")}
              placeholder="e.g. 100"
              className="mt-1.5 w-full border border-[#102638]/18 bg-white px-3.5 py-2.5 text-[14px] text-[#243B60] placeholder:text-[#60656B]/60 focus:border-[#38834B] focus:outline-none"
            />
            {errors.quantity && (
              <p className="mt-1 text-[12px] text-red-700">{errors.quantity}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="quote-message"
              className="block text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#243B60]"
            >
              Message or Custom Requirements
            </label>
            <textarea
              id="quote-message"
              rows={3}
              value={formValues.message}
              onChange={handleFieldChange("message")}
              placeholder="Share embroidery, sublimation, fabric weight, or delivery timeline requirements..."
              className="mt-1.5 w-full border border-[#102638]/18 bg-white px-3.5 py-2.5 text-[14px] text-[#243B60] placeholder:text-[#60656B]/60 focus:border-[#38834B] focus:outline-none resize-y"
            />
          </div>

          {submissionStatus && (
            <div
              role="status"
              className={`border p-4 text-[13px] leading-[1.55] ${
                submissionStatus.type === "submitted"
                  ? "border-[#38834B]/40 bg-[#F0F4F0] text-[#243B60]"
                  : "border-[#243B60]/20 bg-[#F5F7F6] text-[#243B60]"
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
                    <div className="mt-3 flex flex-wrap items-center gap-4 text-[12.5px] font-semibold">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-1.5 text-[#38834B] underline underline-offset-4 hover:text-[#243B60]"
                      >
                        <Mail size={14} aria-hidden="true" />
                        <span>Send via Email ({ENQUIRY_EMAIL})</span>
                      </a>
                      <a
                        href={`tel:${ENQUIRY_PHONE.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-1.5 text-[#243B60] hover:text-[#38834B]"
                      >
                        <Phone size={14} aria-hidden="true" />
                        <span>{ENQUIRY_PHONE}</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={requestClose}
              className="border border-[#102638]/20 px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#243B60] hover:border-[#38834B] hover:text-[#38834B] transition-colors duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 bg-[#38834B] px-6 py-3 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-200 hover:bg-[#2F6F3F] disabled:opacity-60"
            >
              <span>{isSubmitting ? "Submitting..." : "Submit Enquiry"}</span>
              <ArrowUpRight size={15} strokeWidth={1.85} aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default QuoteModal;
