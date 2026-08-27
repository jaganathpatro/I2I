import { useState, type FormEvent, type ChangeEvent } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Check,
  AlertCircle,
  User,
  Mail,
  FileText,
  Cpu,
  X,
  RotateCcw,
} from "lucide-react";

/* ============================================================
   TYPES
   ============================================================ */
interface FormData {
  name: string;
  email: string;
  interestArea: string;
  projectTitle: string;
  description: string;
}

interface FormErrors {
  [key: string]: string | undefined;
}

const STEPS = ["Personal", "Project", "Review"];
const FORM_ENDPOINT = "https://formspree.io/f/xjyvbkkl";

const INTEREST_AREAS = [
  "VLSI Design",
  "Embedded Systems",
  "RF & Microwave",
  "Communication Systems",
  "Digital Signal Processing",
  "AI + Hardware",
  "Power Electronics",
  "Other",
];

/* ============================================================
   VALIDATION
   ============================================================ */
function validateField(field: keyof FormData, value: string): string | undefined {
  switch (field) {
    case "name":
      if (!value.trim()) return "Name is required";
      if (value.trim().length < 2) return "Name must be at least 2 characters";
      return undefined;
    case "email":
      if (!value.trim()) return "Email is required";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email address";
      return undefined;
    case "projectTitle":
      if (!value.trim()) return "Project title is required";
      if (value.trim().length < 4) return "Title must be at least 4 characters";
      return undefined;
    case "description":
      if (!value.trim()) return "Description is required";
      if (value.trim().length < 20) return "Please provide at least 20 characters";
      return undefined;
    case "interestArea":
      if (!value) return "Please select an area of interest";
      return undefined;
    default:
      return undefined;
  }
}

/* ============================================================
   FORM COMPONENT
   ============================================================ */
export default function PremiumForm() {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<FormErrors>({});

  const [data, setData] = useState<FormData>({
    name: "",
    email: "",
    interestArea: "",
    projectTitle: "",
    description: "",
  });

  const update = (field: keyof FormData, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const validateStep = (): boolean => {
    const fields: (keyof FormData)[] =
      step === 0
        ? ["name", "email"]
        : step === 1
          ? ["interestArea", "projectTitle", "description"]
          : [];
    const newErrors: FormErrors = {};
    let valid = true;
    for (const f of fields) {
      const err = validateField(f, String(data[f]));
      if (err) {
        newErrors[f] = err;
        valid = false;
      }
    }
    setErrors((prev) => ({ ...prev, ...newErrors }));
    return valid;
  };

  const next = () => {
    if (validateStep()) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateStep()) return;
    setStatus("loading");

    const formData = new FormData();
    formData.append("name", data.name.trim());
    formData.append("email", data.email.trim());
    formData.append("interest_area", data.interestArea);
    formData.append("project_title", data.projectTitle.trim());
    formData.append("message", data.description.trim());
    formData.append("_subject", `ECE project inquiry: ${data.projectTitle.trim()}`);
    formData.append("_replyto", data.email.trim());

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const progress = ((step + 1) / STEPS.length) * 100;

  /* ---- Success state ---- */
  if (status === "success") {
    return (
      <div className="premium-panel w-full max-w-xl p-10 text-center sm:p-14">
        <span className="form-bracket bracket-tl" />
        <span className="form-bracket bracket-tr" />
        <span className="form-bracket bracket-bl" />
        <span className="form-bracket bracket-br" />

        <svg className="mx-auto mb-4" width="120" height="40" viewBox="0 0 120 40" fill="none" aria-hidden="true">
          <path d="M5,20 H40 L50,8 L60,32 L70,12 L80,20 H115" stroke="rgba(0,229,255,0.15)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path className="pf-signal-trace" d="M5,20 H40 L50,8 L60,32 L70,12 L80,20 H115" stroke="#00e5ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        <div className="pf-success-circle mx-auto mb-6">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="pf-success-check" style={{ strokeDasharray: 30 }}>
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h2 className="premium-display text-2xl text-white sm:text-3xl">Transmission Successful</h2>
        <p className="premium-body mt-3 text-sm text-slate-300">
          Your message has been received. We'll get back to you soon at{" "}
          <span className="text-cyan-300">{data.email}</span>.
        </p>
        <div className="mt-8 flex items-center justify-center gap-6 border-t border-white/10 pt-6 text-xs text-slate-400">
          <span>Ref: ECE-{Date.now().toString(36).toUpperCase().slice(0, 6)}</span>
          <span className="h-3 w-px bg-white/10" />
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
            Signal: Stable
          </span>
        </div>
      </div>
    );
  }

  /* ---- Error state ---- */
  if (status === "error") {
    return (
      <div className="premium-panel pf-error-panel w-full max-w-xl p-10 text-center sm:p-14">
        <span className="form-bracket bracket-tl" />
        <span className="form-bracket bracket-tr" />
        <span className="form-bracket bracket-bl" />
        <span className="form-bracket bracket-br" />

        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-rose-400/30 bg-rose-400/10">
          <X className="h-7 w-7 text-rose-400" />
        </div>
        <h2 className="premium-display text-2xl text-white sm:text-3xl">Transmission Interrupted</h2>
        <p className="premium-body mt-3 text-sm text-slate-300">
          Something went wrong while sending your message. Your information is preserved —
          please try again.
        </p>
        <button onClick={() => setStatus("idle")} className="pf-btn-primary mt-8 inline-flex items-center gap-2">
          <RotateCcw className="h-4 w-4" /> Retry Transmission
        </button>
      </div>
    );
  }

  /* ---- Form ---- */
  return (
    <div className="premium-panel w-full max-w-xl p-6 sm:p-10">
      <span className="form-bracket bracket-tl" />
      <span className="form-bracket bracket-tr" />
      <span className="form-bracket bracket-bl" />
      <span className="form-bracket bracket-br" />

      {/* Header / brand */}
      <header className="mb-8">
        <div className="flex items-center justify-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-blue-500/10 border border-cyan-400/20">
            <Cpu className="h-4 w-4 text-cyan-300" />
          </div>
          <div>
            <div className="i2i-wordmark">I2I</div>
            <span className="premium-eyebrow text-cyan-300/80">ECE Club</span>
          </div>
        </div>
        <h1 className="premium-display mt-5 text-2xl text-white sm:text-3xl">
          Imagination to Implementation.
        </h1>
        <p className="premium-body mt-2 text-sm text-slate-300">
          Have an idea, research concept, hardware project, or collaboration in mind?
          Send it our way.
        </p>
      </header>

      {/* Progress indicator */}
      <div className="mb-8">
        <div className="mb-3 flex items-center justify-between">
          {STEPS.map((label, i) => (
            <div key={label} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-1.5">
                <div className={`pf-step-dot ${i === step ? "pf-step-active" : i < step ? "pf-step-done" : ""}`}>
                  {i < step ? <Check className="h-4 w-4" /> : i + 1}
                </div>
                <span className={`hidden text-[10px] font-medium tracking-wide sm:block ${i === step ? "text-cyan-300" : "text-slate-500"}`}>
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`pf-step-connector mx-2 ${i < step ? "pf-step-done" : ""}`} />
              )}
            </div>
          ))}
        </div>
        <div className="pf-progress-track">
          <div className="pf-progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Form */}
      <form id="contact-form" className="contact-form" action={FORM_ENDPOINT} method="POST" role="form" onSubmit={handleSubmit}>
        {/* ---- Step 0: Personal Information ---- */}
        {step === 0 && (
          <div className="pf-step-content space-y-5">
            <div className="pf-section-divider"><span>Personal Information</span></div>

            <div>
              <label htmlFor="name" className="premium-label mb-2 block text-slate-200">Your Name</label>
              <div className="pf-input-wrap relative">
                <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input id="name" type="text" name="name" required value={data.name}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => update("name", e.target.value)}
                  placeholder="e.g. Ada Lovelace" className={`pf-input pl-11 ${errors.name ? "pf-error" : ""}`} />
              </div>
              {errors.name && <p className="pf-error-text mt-1.5"><AlertCircle className="h-3.5 w-3.5" /> {errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="premium-label mb-2 block text-slate-200">Your Email</label>
              <div className="pf-input-wrap relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input id="email" type="email" name="email" required value={data.email}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => update("email", e.target.value)}
                  placeholder="e.g. you@example.com" className={`pf-input pl-11 ${errors.email ? "pf-error" : ""}`} />
              </div>
              {errors.email ? (
                <p className="pf-error-text mt-1.5"><AlertCircle className="h-3.5 w-3.5" /> {errors.email}</p>
              ) : data.email && !errors.email ? (
                <p className="pf-success-text mt-1.5"><Check className="h-3.5 w-3.5" /> Email looks valid</p>
              ) : null}
            </div>
          </div>
        )}

        {/* ---- Step 1: Project Details ---- */}
        {step === 1 && (
          <div className="pf-step-content space-y-5">
            <div className="pf-section-divider"><span>Project Details</span></div>

            <div>
              <span className="premium-label mb-2 block text-slate-200">Area of Interest</span>
              <div className="pf-select-wrap relative">
                <select name="interest_area" value={data.interestArea}
                  onChange={(e) => update("interestArea", e.target.value)}
                  className={`pf-select ${errors.interestArea ? "pf-error" : ""}`}>
                  <option value="" disabled>Select a domain . . .</option>
                  {INTEREST_AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
                </select>
                <ChevronRight className="pf-select-arrow h-4 w-4 rotate-90" />
              </div>
              {errors.interestArea && <p className="pf-error-text mt-1.5"><AlertCircle className="h-3.5 w-3.5" /> {errors.interestArea}</p>}
            </div>

            <div>
              <label htmlFor="project_title" className="premium-label mb-2 block text-slate-200">Project Title</label>
              <div className="pf-input-wrap relative">
                <FileText className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input id="project_title" type="text" name="project_title" required value={data.projectTitle}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => update("projectTitle", e.target.value)}
                  placeholder="e.g.  Low - Power  IoT  Sensor  Mesh" className={`pf-input pl-11 ${errors.projectTitle ? "pf-error" : ""}`} />
              </div>
              {errors.projectTitle && <p className="pf-error-text mt-1.5"><AlertCircle className="h-3.5 w-3.5" /> {errors.projectTitle}</p>}
            </div>

            <div>
              <label htmlFor="message" className="premium-label mb-2 block text-slate-200">Project Description</label>
              <textarea id="message" name="message" required rows={4} value={data.description}
                onChange={(e: ChangeEvent<HTMLTextAreaElement>) => update("description", e.target.value)}
                placeholder="e.g.  Describe  the  idea ,  goals ,  and  technologies  involved . . ."
                className={`pf-input pf-textarea ${errors.description ? "pf-error" : ""}`} />
              <div className="mt-1.5 flex items-center justify-between">
                {errors.description ? (
                  <p className="pf-error-text"><AlertCircle className="h-3.5 w-3.5" /> {errors.description}</p>
                ) : (
                  <span className="premium-hint text-slate-400">{data.description.length} / 500 characters</span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ---- Step 2: Review ---- */}
        {step === 2 && (
          <div className="pf-step-content space-y-5">
            <div className="pf-section-divider"><span>Review & Submit</span></div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
              <dl className="space-y-3">
                <ReviewRow label="Name" value={data.name || "—"} />
                <ReviewRow label="Email" value={data.email || "—"} />
                <ReviewRow label="Area of Interest" value={data.interestArea || "—"} />
                <ReviewRow label="Project Title" value={data.projectTitle || "—"} />
              </dl>
              {data.description && (
                <p className="premium-hint mt-4 border-t border-white/10 pt-3 text-slate-300">{data.description}</p>
              )}
            </div>
            <p className="premium-hint text-center text-slate-400">
              Click <span className="text-cyan-300">Transmit Message</span> to send your idea to I2I.
            </p>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-8 flex items-center gap-3">
          {step > 0 && (
            <button type="button" onClick={back} className="pf-btn-secondary flex items-center gap-1.5" disabled={status === "loading"}>
              <ChevronLeft className="h-4 w-4" /> Back
            </button>
          )}

          {step < STEPS.length - 1 ? (
            <button type="button" onClick={next} className="pf-btn-primary ml-auto flex items-center gap-1.5">
              Continue <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button type="submit" disabled={status === "loading"} className="pf-btn-primary ml-auto flex items-center gap-2">
              {status === "loading" ? (
                <>
                  <span className="pf-waveform">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <span key={i} style={{ animationDelay: `${i * 0.1}s` }} />
                    ))}
                  </span>
                  Establishing secure transmission . . .
                </>
              ) : (
                <>
                  Transmit Message <ChevronRight className="h-4 w-4" />
                </>
              )}
            </button>
          )}
        </div>
      </form>

    </div>
  );
}

/* ---- Review row helper ---- */
function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="premium-hint flex-shrink-0 text-slate-400">{label}</dt>
      <dd className="premium-body truncate text-right text-sm text-slate-100">{value}</dd>
    </div>
  );
}
