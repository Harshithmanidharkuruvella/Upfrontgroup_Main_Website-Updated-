import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useForm, type FieldError } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { gsap } from "gsap";
import { Letter } from "@/components/contact/letter";
import Velaris from "@/components/ui/velaris";
import { JOBS } from "@/lib/jobs";
import { useScrollScene } from "@/hooks/use-scroll-scene";
import { riseLetters, riseLines } from "@/lib/reveal";

const contactSchema = z
  .object({
    firstName: z.string().min(2, "First name is required"),
    lastName: z.string().min(2, "Last name is required"),
    email: z.string().email("Invalid email address"),
    company: z.string(),
    roleType: z.string({ required_error: "Please select an inquiry type", invalid_type_error: "Please select an inquiry type" }),
    message: z.string().min(10, "Message must be at least 10 characters"),
  })
  // Candidates may not have a company yet.
  .refine(({ roleType, company }) => roleType === "candidate" || company.trim().length >= 2, {
    path: ["company"],
    message: "Company / Startup name is required",
  });
type ContactFields = z.infer<typeof contactSchema>;

const PITCH_EMAIL = "buildwithupfront@gmail.com";
const PITCH_ENDPOINT = `https://formsubmit.co/ajax/${PITCH_EMAIL}`;

const INQUIRY_LABELS: Record<string, string> = {
  equity: "Founder: I want an Equity Partner",
  retainer: "Founder: I need Retainer Support",
  candidate: "Candidate: Exploring Open Roles",
  media: "Media / Press Inquiry",
  other: "Other",
};

const FIELD =
  "w-full rounded-2xl border border-[#0a1f2e]/25 bg-white px-5 text-lg text-[#0a1f2e] outline-none transition-[border-color,box-shadow] focus:border-[#1e4855] focus:shadow-[0_0_0_4px_rgba(47,122,145,0.22)] aria-[invalid=true]:border-[#a3271f]";

function Field({ id, label, error, children }: { id: string; label: string; error?: FieldError; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-[#a3271f]">
          {error.message}
        </p>
      )}
    </div>
  );
}

function buildIntro(root: HTMLElement) {
  const q = gsap.utils.selector(root);
  riseLetters(q("h1")[0], { delay: 0.25, stagger: 0.05 });
  riseLines(q("[data-intro]")[0], { delay: 0.7 });
  gsap.from(q("[data-panel]"), { y: 80, opacity: 0, duration: 1.3, delay: 0.3, ease: "expo.out" });
}

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const still = Boolean(useReducedMotion());
  const [isSuccess, setIsSuccess] = useState(false);
  // When sending fails: a ready-written email with everything the visitor typed.
  const [fallback, setFallback] = useState("");
  const [jobName, setJobName] = useState("");
  useScrollScene(ref, buildIntro);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactFields>({
    resolver: zodResolver(contactSchema),
    defaultValues: { firstName: "", lastName: "", email: "", company: "", message: "" },
  });

  // Arriving from a role on the Careers page.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("job");
    if (!id) return;
    const job = JOBS.find((item) => item.id === id);
    setValue("roleType", "candidate");
    if (job) setJobName(`${job.title}, ${job.company}`);
  }, [setValue]);

  const values = watch();
  const candidate = values.roleType === "candidate";
  const filled = [values.roleType, values.firstName, values.lastName, values.email, values.message].filter(Boolean).length / 5;
  const describe = (name: keyof ContactFields) => ({
    id: name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const onSubmit = async (data: z.infer<typeof contactSchema>) => {
    setFallback("");
    const inquiry = INQUIRY_LABELS[data.roleType] ?? data.roleType;
    const person = `${data.firstName} ${data.lastName}`;
    const role = data.roleType === "candidate" ? jobName : "";
    const subject =
      data.roleType === "candidate" ? `New application: ${role || "General"} (${person})` : `New pitch: ${data.company} (${person})`;
    try {
      const response = await fetch(PITCH_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: AbortSignal.timeout(20000),
        body: JSON.stringify({
          _subject: subject,
          _replyto: data.email,
          _template: "table",
          Name: person,
          email: data.email,
          Startup: data.company || "Not given",
          Inquiry: inquiry,
          ...(role && { Role: role }),
          Message: data.message,
        }),
      });
      const result = await response.json();
      // The service can answer 200 with success "false", so check both.
      if (!response.ok || String(result.success) !== "true") {
        throw new Error(result.message ?? `Request failed (${response.status})`);
      }
      setIsSuccess(true);
      window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
    } catch (error) {
      console.error("Contact form was not sent:", error);
      const lines = [
        `Name: ${person}`,
        `Email: ${data.email}`,
        ...(data.company ? [`Startup: ${data.company}`] : []),
        `Inquiry: ${inquiry}`,
        ...(role ? [`Role: ${role}`] : []),
        "",
        data.message,
      ];
      setFallback(`mailto:${PITCH_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\r\n"))}`);
    }
  };

  return (
    <section ref={ref} data-tone="dark" className="relative w-full bg-[#04101a] text-white">
      <div aria-hidden className="absolute inset-0 overflow-clip">
        <div className="sticky top-0 h-svh">
          <Velaris bg="#04101a" colors={["#2f7a91", "#1e4855", "#12394a", "#04101a"]} speed={1.2} grain={0.25} height="100%" />
        </div>
      </div>

      <div className="container relative mx-auto grid gap-10 px-6 pb-24 pt-32 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pb-32 xl:gap-20">
        {/* The letter stays in view while the form is filled in. */}
        <div className="flex flex-col lg:sticky lg:top-32 lg:h-[calc(100svh-10rem)] lg:self-start">
          <h1 className="font-display relative z-10 whitespace-nowrap text-[clamp(3.6rem,min(7.4vw,15svh),8rem)] font-bold leading-[0.9] tracking-[-0.05em]">
            Let&rsquo;s Build.
          </h1>
          <p data-intro className="relative z-10 mt-5 max-w-md leading-relaxed text-white/85 md:text-lg">
            Initiate a conversation with our partnership team regarding your startup vision, or explore internal roles.
          </p>
          <Letter
            text={{ name: `${values.firstName} ${values.lastName}`.trim(), company: values.company, message: values.message }}
            progress={filled}
            sent={isSuccess}
            still={still}
            className="pointer-events-none -mx-6 h-[44svh] min-h-64 lg:-mb-6 lg:-ml-16 lg:-mr-10 lg:-mt-20 lg:h-auto lg:min-h-0 lg:flex-1"
          />
          <p className="relative z-10 mt-4">
            <span className="block text-white/85">Founders &amp; Partners</span>
            <a
              href={`mailto:${PITCH_EMAIL}`}
              className="inline-flex min-h-11 items-center break-all font-display text-xl font-bold underline decoration-white/40 underline-offset-[6px] transition-colors hover:decoration-white md:text-2xl"
            >
              {PITCH_EMAIL}
            </a>
          </p>
        </div>

        <div
          data-panel
          data-tone="light"
          className="rounded-[1.75rem] bg-[linear-gradient(170deg,#ffffff,#e3f1f6)] px-6 py-9 text-[#0a1f2e] md:rounded-[2.5rem] md:p-12 lg:min-h-[calc(100svh-10rem)]"
        >
          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div
                key="success"
                role="status"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex min-h-[60svh] flex-col justify-center"
              >
                <h2 className="font-display text-[clamp(2.75rem,5.5vw,5rem)] font-bold leading-[0.95] tracking-[-0.045em]">
                  Inquiry Received.
                </h2>
                <p className="mt-7 max-w-lg text-lg leading-relaxed">
                  Thank you for reaching out to UpFront. A senior builder or partner will review your details and contact you
                  within 24 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsSuccess(false);
                    reset();
                  }}
                  className="mt-10 h-14 self-start rounded-full bg-[#0a1f2e] px-8 font-bold text-white transition-colors hover:bg-[#1e4855]"
                >
                  Submit Another Inquiry
                </button>
              </motion.div>
            ) : (
              <motion.div key="form" exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                <h2 className="font-display text-[clamp(2.1rem,3.6vw,3.4rem)] font-bold leading-none tracking-[-0.04em]">
                  Start the Conversation
                </h2>
                <p className="mt-4 leading-relaxed">
                  All details regarding unreleased startups are kept strictly confidential.
                </p>

                <form noValidate onSubmit={handleSubmit(onSubmit)} className="mt-9 grid gap-6">
                  <fieldset aria-describedby={errors.roleType ? "roleType-error" : undefined}>
                    <legend className="mb-3 font-medium">Nature of Inquiry</legend>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(INQUIRY_LABELS).map(([value, label]) => (
                        <label
                          key={value}
                          className="flex min-h-11 cursor-pointer items-center rounded-3xl bg-[#cfe6ee] px-5 py-2 font-medium leading-snug transition-colors hover:bg-[#a7d9e8] has-checked:bg-[#0a1f2e] has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#1e4855]"
                        >
                          <input type="radio" value={value} className="sr-only" {...register("roleType")} />
                          {label}
                        </label>
                      ))}
                    </div>
                    {errors.roleType && (
                      <p id="roleType-error" className="mt-2 text-sm text-[#a3271f]">
                        {errors.roleType.message}
                      </p>
                    )}
                  </fieldset>

                  {candidate && jobName && (
                    <p className="rounded-2xl bg-[#cfe6ee] px-5 py-4 leading-relaxed">
                      Applying for <b>{jobName}</b>
                    </p>
                  )}

                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field id="firstName" label="First Name" error={errors.firstName}>
                      <input autoComplete="given-name" className={`${FIELD} h-14`} {...describe("firstName")} {...register("firstName")} />
                    </Field>
                    <Field id="lastName" label="Last Name" error={errors.lastName}>
                      <input autoComplete="family-name" className={`${FIELD} h-14`} {...describe("lastName")} {...register("lastName")} />
                    </Field>
                  </div>
                  <Field id="email" label="Email" error={errors.email}>
                    <input type="email" autoComplete="email" className={`${FIELD} h-14`} {...describe("email")} {...register("email")} />
                  </Field>
                  <Field
                    id="company"
                    label={candidate ? "Current company (optional)" : "Company / Startup Name"}
                    error={errors.company}
                  >
                    <input autoComplete="organization" className={`${FIELD} h-14`} {...describe("company")} {...register("company")} />
                  </Field>
                  <Field id="message" label="Message Details" error={errors.message}>
                    <textarea rows={5} className={`${FIELD} resize-y py-4 leading-relaxed`} {...describe("message")} {...register("message")} />
                  </Field>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group flex h-16 w-full items-center justify-center gap-3 rounded-full bg-[#0a1f2e] text-lg font-bold text-white transition-colors hover:bg-[#1e4855] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1e4855] disabled:cursor-wait disabled:bg-[#1e4855]"
                  >
                    {isSubmitting ? "Sending..." : "Submit Details"}
                    {!isSubmitting && <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />}
                  </button>
                  {fallback && (
                    <div role="alert" className="rounded-2xl bg-[#fbe4d6] p-5 text-[#5c1f0a]">
                      <p className="leading-relaxed">
                        We could not send this from the page. Your message is safe: send it from your own email app, already
                        written for you.
                      </p>
                      <a
                        href={fallback}
                        className="mt-4 inline-flex min-h-12 items-center rounded-full bg-[#5c1f0a] px-6 py-2 font-bold text-white transition-colors hover:bg-[#0a1f2e]"
                      >
                        Send by email
                      </a>
                    </div>
                  )}
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
