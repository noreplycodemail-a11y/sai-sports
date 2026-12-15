import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  User,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

import FileUpload from "./FileUpload";
import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const CAREER_API_ENDPOINT = import.meta.env.VITE_CAREER_API_URL || "";
const DIRECT_CV_EMAIL = "puri.saisports@gmail.com";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_VALUES = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
};

const LABEL_CLASS =
  "mb-1.5 block text-[13px] font-semibold tracking-[0.01em] text-[#243B60]";

const INPUT_BASE_CLASS =
  "h-[46px] w-full rounded-[8px] border bg-white pl-10.5 pr-3.5 text-[14px] text-[#243B60] placeholder:text-[#7D8A97] transition-all duration-200 focus:outline-none focus:ring-2";

const CareerForm = ({ onSubmitApplication }) => {
  const formPanelRef = useRef(null);

  const [values, setValues] = useState(INITIAL_VALUES);
  const [resumeFile, setResumeFile] = useState(null);
  const [coverLetterFile, setCoverLetterFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error | unconfigured
  const [statusMessage, setStatusMessage] = useState("");

  useGsapContext(
    formPanelRef,
    (rootEl) => {
      const fields = selectInScope(rootEl, ".career-form-field");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootEl,
          start: "top 88%",
          once: true,
        },
      });

      tl.from(
        rootEl,
        {
          x: 36,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0
      );

      if (fields.length) {
        tl.from(
          fields,
          {
            y: 18,
            opacity: 0,
            duration: 0.62,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.18
        );
      }
    },
    {
      onReducedMotion: (rootEl) => {
        const targets = selectInScope(rootEl, ".career-form-field");
        gsap.set(rootEl, { clearProps: "all" });
        if (targets.length) gsap.set(targets, { clearProps: "all" });
      },
    }
  );

  const validateAll = () => {
    const nextErrors = {};

    const trimmedName = values.fullName.trim();
    if (!trimmedName) {
      nextErrors.fullName = "Please enter your full name.";
    } else if (trimmedName.length < 2) {
      nextErrors.fullName = "Full name must be at least 2 characters.";
    }

    const trimmedEmail = values.email.trim();
    if (!trimmedEmail) {
      nextErrors.email = "Please enter your email address.";
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    const phoneDigits = values.phone.replace(/\D/g, "");
    if (!values.phone.trim()) {
      nextErrors.phone = "Please enter your phone number.";
    } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      nextErrors.phone = "Please enter a valid phone number.";
    }

    if (!resumeFile) {
      nextErrors.resume = "Please attach your Resume / CV (PDF, DOC, or DOCX).";
    }

    return nextErrors;
  };

  const handleFieldChange = (field) => (e) => {
    const nextValue = e.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (status === "error" || status === "unconfigured" || status === "success") {
      setStatus("idle");
      setStatusMessage("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateAll();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("error");
      setStatusMessage("Please fix the highlighted fields before submitting.");
      return;
    }

    setErrors({});
    setStatus("submitting");
    setStatusMessage("");

    try {
      const formData = new FormData();
      formData.append("fullName", values.fullName.trim());
      formData.append("email", values.email.trim());
      formData.append("phone", values.phone.trim());
      formData.append("address", values.address.trim());
      formData.append("resume", resumeFile);
      if (coverLetterFile) {
        formData.append("coverLetter", coverLetterFile);
      }

      if (typeof onSubmitApplication === "function") {
        await onSubmitApplication({
          ...values,
          resume: resumeFile,
          coverLetter: coverLetterFile,
          formData,
        });
        setStatus("success");
        setStatusMessage(
          "Your application has been submitted. Our HR team will contact you shortly."
        );
        setValues(INITIAL_VALUES);
        setResumeFile(null);
        setCoverLetterFile(null);
        return;
      }

      if (!CAREER_API_ENDPOINT) {
        setStatus("unconfigured");
        setStatusMessage(
          `Your application details and CV look great! Online career portal submissions are not active yet — please email your CV directly to ${DIRECT_CV_EMAIL}.`
        );
        return;
      }

      const response = await fetch(CAREER_API_ENDPOINT, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setStatus("success");
      setStatusMessage(
        "Thank you! Your career application has been received and our team will review it soon."
      );
      setValues(INITIAL_VALUES);
      setResumeFile(null);
      setCoverLetterFile(null);
    } catch {
      setStatus("error");
      setStatusMessage(
        `We couldn't submit your application right now. Please try again or email your CV to ${DIRECT_CV_EMAIL}.`
      );
    }
  };

  return (
    <div
      ref={formPanelRef}
      className="rounded-[12px] border border-[#243B60]/10 bg-[#F8FAF9] p-6 sm:p-7 lg:p-[30px]"
    >
      {/* Form Header */}
      <div className="career-form-field border-b border-[#243B60]/10 pb-4">
        <h3 className="font-heading text-[24px] font-bold leading-[1.15] tracking-[-0.02em] text-[#243B60] sm:text-[28px]">
          Join Our <span className="text-[#38834B]">Team.</span>
        </h3>
        <p className="mt-1.5 text-[14px] leading-[1.55] text-[#526071]">
          Share your background and attach your CV below. Every application is
          carefully reviewed by our hiring team.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3.5 sm:space-y-4">
        {/* Row 1: Full Name & Email Address */}
        <div className="career-form-field grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
          <div>
            <label htmlFor="career-full-name" className={LABEL_CLASS}>
              Full Name <span className="text-[#38834B]">*</span>
            </label>
            <div className="group relative">
              <User
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#687787] transition-colors duration-200 group-focus-within:text-[#38834B]"
              />
              <input
                id="career-full-name"
                name="fullName"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                value={values.fullName}
                onChange={handleFieldChange("fullName")}
                aria-invalid={errors.fullName ? "true" : "false"}
                className={`${INPUT_BASE_CLASS} ${
                  errors.fullName
                    ? "border-red-500/80 focus:border-red-500 focus:ring-red-500/15"
                    : "border-[#243B60]/14 focus:border-[#38834B] focus:ring-[#38834B]/14"
                }`}
              />
            </div>
            {errors.fullName && (
              <p role="alert" className="mt-1 text-[12px] font-medium text-red-600">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="career-email" className={LABEL_CLASS}>
              Email Address <span className="text-[#38834B]">*</span>
            </label>
            <div className="group relative">
              <Mail
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#687787] transition-colors duration-200 group-focus-within:text-[#38834B]"
              />
              <input
                id="career-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={handleFieldChange("email")}
                aria-invalid={errors.email ? "true" : "false"}
                className={`${INPUT_BASE_CLASS} ${
                  errors.email
                    ? "border-red-500/80 focus:border-red-500 focus:ring-red-500/15"
                    : "border-[#243B60]/14 focus:border-[#38834B] focus:ring-[#38834B]/14"
                }`}
              />
            </div>
            {errors.email && (
              <p role="alert" className="mt-1 text-[12px] font-medium text-red-600">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        {/* Row 2: Phone Number & Address */}
        <div className="career-form-field grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
          <div>
            <label htmlFor="career-phone" className={LABEL_CLASS}>
              Phone Number <span className="text-[#38834B]">*</span>
            </label>
            <div className="group relative">
              <Phone
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#687787] transition-colors duration-200 group-focus-within:text-[#38834B]"
              />
              <input
                id="career-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210"
                value={values.phone}
                onChange={handleFieldChange("phone")}
                aria-invalid={errors.phone ? "true" : "false"}
                className={`${INPUT_BASE_CLASS} ${
                  errors.phone
                    ? "border-red-500/80 focus:border-red-500 focus:ring-red-500/15"
                    : "border-[#243B60]/14 focus:border-[#38834B] focus:ring-[#38834B]/14"
                }`}
              />
            </div>
            {errors.phone && (
              <p role="alert" className="mt-1 text-[12px] font-medium text-red-600">
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="career-address" className={LABEL_CLASS}>
              Address
            </label>
            <div className="group relative">
              <MapPin
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#687787] transition-colors duration-200 group-focus-within:text-[#38834B]"
              />
              <input
                id="career-address"
                name="address"
                type="text"
                autoComplete="street-address"
                placeholder="City, State"
                value={values.address}
                onChange={handleFieldChange("address")}
                className={`${INPUT_BASE_CLASS} border-[#243B60]/14 focus:border-[#38834B] focus:ring-[#38834B]/14`}
              />
            </div>
          </div>
        </div>

        {/* Resume / CV Upload (Required) */}
        <div className="career-form-field">
          <FileUpload
            id="career-resume"
            name="resume"
            label="Resume / CV"
            required
            file={resumeFile}
            onFileChange={(file) => {
              setResumeFile(file);
              if (file && errors.resume) {
                setErrors((prev) => {
                  const copy = { ...prev };
                  delete copy.resume;
                  return copy;
                });
              }
              if (status !== "idle") {
                setStatus("idle");
                setStatusMessage("");
              }
            }}
            error={errors.resume || ""}
            onValidationError={(msg) =>
              setErrors((prev) => ({ ...prev, resume: msg }))
            }
            disabled={status === "submitting"}
          />
        </div>

        {/* Cover Letter Upload (Optional) */}
        <div className="career-form-field">
          <FileUpload
            id="career-cover-letter"
            name="coverLetter"
            label="Cover Letter"
            optionalLabel
            file={coverLetterFile}
            onFileChange={(file) => {
              setCoverLetterFile(file);
              if (status !== "idle") {
                setStatus("idle");
                setStatusMessage("");
              }
            }}
            error={errors.coverLetter || ""}
            onValidationError={(msg) =>
              setErrors((prev) => ({ ...prev, coverLetter: msg }))
            }
            disabled={status === "submitting"}
          />
        </div>

        {/* Inline Status Feedback */}
        {statusMessage && (
          <div
            role="status"
            aria-live="polite"
            className={`flex items-start gap-2.5 rounded-[8px] border px-3.5 py-3 text-[13.5px] leading-[1.5] ${
              status === "success"
                ? "border-[#38834B]/30 bg-[#EAF4EC] text-[#225432]"
                : status === "unconfigured"
                ? "border-[#243B60]/20 bg-[#F3F6FA] text-[#243B60]"
                : "border-red-500/30 bg-red-50 text-red-700"
            }`}
          >
            {status === "success" ? (
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#38834B]"
                aria-hidden="true"
              />
            ) : (
              <AlertCircle
                className={`mt-0.5 h-4 w-4 shrink-0 ${
                  status === "unconfigured" ? "text-[#243B60]" : "text-red-600"
                }`}
                aria-hidden="true"
              />
            )}
            <div>
              <p>{statusMessage}</p>
              {status === "unconfigured" && (
                <a
                  href={`mailto:${DIRECT_CV_EMAIL}?subject=${encodeURIComponent(
                    `Career Application — ${values.fullName.trim() || "Candidate"}`
                  )}`}
                  className="mt-1.5 inline-flex items-center gap-1.5 font-semibold text-[#38834B] underline underline-offset-4 hover:text-[#243B60]"
                >
                  <span>Email {DIRECT_CV_EMAIL}</span>
                  <ArrowRight className="pointer-events-none h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}

        {/* Submit Button with Darker Green Left-to-Right Hover Fill */}
        <div className="career-form-field pt-0.5">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="group relative flex h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-[8px] bg-[#38834B] px-6 text-[15px] font-semibold text-white transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#243B60] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-75"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 origin-left -translate-x-full bg-[#276338] transition-transform duration-350 ease-out group-hover:translate-x-0"
            />
            <span className="pointer-events-none relative z-10 flex items-center gap-2.5">
              {status === "submitting" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Submitting Application...</span>
                </>
              ) : (
                <>
                  <span>Submit Application</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </>
              )}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default CareerForm;
