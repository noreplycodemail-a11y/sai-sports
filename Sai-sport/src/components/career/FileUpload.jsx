import { useRef, useState } from "react";
import { Upload, FileText, X, AlertCircle, RefreshCw } from "lucide-react";

const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];
const ALLOWED_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const DEFAULT_MAX_BYTES = 5 * 1024 * 1024; // 5 MB

const formatBytes = (bytes) => {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 KB";
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
};

const isSupportedFile = (file) => {
  const lowerName = (file?.name || "").toLowerCase();
  const hasValidExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
  const hasValidMime = file?.type
    ? ALLOWED_MIME_TYPES.includes(file.type)
    : false;
  return hasValidExt || hasValidMime;
};

const FileUpload = ({
  id,
  name,
  label,
  required = false,
  optionalLabel = false,
  file = null,
  onFileChange,
  error = "",
  onValidationError,
  maxSizeBytes = DEFAULT_MAX_BYTES,
  disabled = false,
}) => {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const validateAndSelect = (candidate) => {
    if (!candidate) return;

    if (!isSupportedFile(candidate)) {
      onValidationError?.(
        "Unsupported file format. Please upload a PDF, DOC, or DOCX file."
      );
      return;
    }

    if (candidate.size === 0) {
      onValidationError?.("The selected file appears to be empty.");
      return;
    }

    if (candidate.size > maxSizeBytes) {
      onValidationError?.(
        `File exceeds ${Math.round(maxSizeBytes / (1024 * 1024))}MB limit. Please choose a smaller document.`
      );
      return;
    }

    onValidationError?.("");
    onFileChange?.(candidate);
  };

  const handleInputChange = (e) => {
    const selected = e.target.files?.[0];
    if (selected) {
      validateAndSelect(selected);
    }
    e.target.value = "";
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) setIsDragging(true);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled && !isDragging) setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.currentTarget.contains(e.relatedTarget)) return;
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (disabled) return;
    const droppedFile = e.dataTransfer?.files?.[0];
    if (droppedFile) {
      validateAndSelect(droppedFile);
    }
  };

  const handleTriggerBrowse = () => {
    if (!disabled) {
      inputRef.current?.click();
    }
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    onValidationError?.("");
    onFileChange?.(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleZoneKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleTriggerBrowse();
    }
  };

  const hasError = Boolean(error);

  return (
    <div className="flex flex-col">
      <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
        <label
          htmlFor={id}
          className="text-[13px] font-semibold tracking-[0.01em] text-[#243B60] whitespace-nowrap"
        >
          {label}
          {required ? (
            <span className="ml-1 text-[#38834B]" aria-hidden="true">
              *
            </span>
          ) : (
            optionalLabel && (
              <span className="ml-1 text-[11.5px] font-normal text-[#687787]">
                (Optional)
              </span>
            )
          )}
        </label>
        <span className="text-[10.5px] font-medium text-[#687787] whitespace-nowrap sm:text-[11.5px]">
          PDF, DOC, DOCX · Max {Math.round(maxSizeBytes / (1024 * 1024))}MB
        </span>
      </div>

      <input
        ref={inputRef}
        id={id}
        name={name}
        type="file"
        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        onChange={handleInputChange}
        disabled={disabled}
        className="sr-only"
      />

      {!file ? (
        <div
          role="button"
          tabIndex={disabled ? -1 : 0}
          aria-label={`Upload ${label}`}
          aria-invalid={hasError ? "true" : "false"}
          onClick={handleTriggerBrowse}
          onKeyDown={handleZoneKeyDown}
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`group relative flex min-h-[66px] cursor-pointer items-center gap-3 rounded-[8px] border border-dashed px-3.5 py-2.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] ${
            isDragging
              ? "border-[#38834B] bg-[#EEF6F0]"
              : hasError
              ? "border-red-500/75 bg-red-50/40 hover:bg-red-50/60"
              : "border-[#243B60]/18 bg-white hover:border-[#38834B]/70 hover:bg-[#F2F8F4]"
          } ${disabled ? "pointer-events-none opacity-60" : ""}`}
        >
          <span
            className={`pointer-events-none flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
              isDragging
                ? "bg-[#38834B] text-white"
                : "bg-[#EAF4EC] text-[#38834B] group-hover:bg-[#38834B] group-hover:text-white"
            }`}
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
          </span>

          <div className="pointer-events-none min-w-0 flex-1">
            <p className="text-[13px] font-medium leading-tight text-[#243B60]">
              <span className="font-semibold text-[#38834B] underline-offset-2 group-hover:underline">
                Click to upload
              </span>{" "}
              or drag and drop
            </p>
            <p className="mt-0.5 text-[11.5px] leading-tight text-[#687787]">
              Upload your {label.toLowerCase()} document
            </p>
          </div>
        </div>
      ) : (
        <div
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`flex min-h-[66px] items-center justify-between gap-3 rounded-[8px] border px-3.5 py-2.5 transition-colors duration-200 ${
            isDragging
              ? "border-[#38834B] bg-[#EEF6F0]"
              : "border-[#38834B]/40 bg-white"
          }`}
        >
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#38834B] text-white">
              <FileText className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold leading-tight text-[#243B60]">
                {file.name}
              </p>
              <p className="mt-0.5 text-[11.5px] font-medium leading-tight text-[#526071]">
                {formatBytes(file.size)} · Ready to attach
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={handleTriggerBrowse}
              disabled={disabled}
              aria-label={`Replace ${label}`}
              title={`Replace ${label}`}
              className="inline-flex h-8 items-center gap-1 rounded-[6px] border border-[#243B60]/12 bg-white px-2.5 text-[12px] font-semibold text-[#243B60] transition-colors duration-200 hover:border-[#38834B] hover:text-[#38834B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
            >
              <RefreshCw className="pointer-events-none h-3 w-3" aria-hidden="true" />
              <span className="pointer-events-none hidden sm:inline">Replace</span>
            </button>

            <button
              type="button"
              onClick={handleRemove}
              disabled={disabled}
              aria-label={`Remove ${label}`}
              title={`Remove ${label}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-red-500/20 bg-white text-red-600 transition-colors duration-200 hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              <X className="pointer-events-none h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {hasError && (
        <p
          role="alert"
          className="mt-1.5 flex items-center gap-1.5 text-[12px] font-medium text-red-600"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};

export default FileUpload;
