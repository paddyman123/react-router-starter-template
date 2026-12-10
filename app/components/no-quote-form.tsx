import { LeadFileInput } from "./lead-file-input";
import { PLAN_MISSING, leadFileProblem } from "../lib/lead-files";
import { PhoneField } from "./phone-field";
import { isAcceptableUkPhone } from "../lib/uk-phone";
import { trackAcceptedEnquiry, trackGoogleAdsLeadConversion, useFormStart } from "../lib/enquiry-analytics";
import { getEnquiryAttribution } from "../lib/enquiry-attribution";
import { useEffect, useState, type FormEvent } from "react";

declare global {
 interface Window { fbq?: (...args: unknown[]) => void; }
}

const LEAD_API = "https://stonematch.patrick-deakin.workers.dev/api/lead";
const UK_POSTCODE = /^(GIR ?0AA|(?:[A-Z]{1,2}\d[A-Z\d]?|[A-Z]{1,2}\d{1,2}) ?\d[A-Z]{2})$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const materials = ["Not sure yet", "Quartz", "Porcelain", "Granite", "Marble"];
const runs = ["Not sure yet", "One run", "Two runs", "Three or more runs", "Runs plus an island"];
const timings = ["Not sure yet", "Just researching", "In the next few months", "When the kitchen is ready"];

export function NoQuoteForm() {
 const onFormStart = useFormStart("no_quote");
 const [attribution, setAttribution] = useState<Record<string, string>>({});
 const [postcode, setPostcode] = useState("");
 const [material, setMaterial] = useState("Not sure yet");
 const [size, setSize] = useState("Not sure yet");
 const [timing, setTiming] = useState("Not sure yet");
 const [planFiles, setPlanFiles] = useState<File[]>([]);
 const [name, setName] = useState("");
 const [email, setEmail] = useState("");
 const [phone, setPhone] = useState("");
 const [consent, setConsent] = useState(false);
 const [error, setError] = useState("");
 const [submitting, setSubmitting] = useState(false);
 const [submitted, setSubmitted] = useState(false);

 useEffect(() => { setAttribution(getEnquiryAttribution()); }, []);

 async function submit(event: FormEvent) {
  event.preventDefault();
  if (submitting) return;
  if (!name.trim() || !EMAIL.test(email.trim())) {
   setError("Please add your name and a valid email address.");
   return;
  }
  if (!isAcceptableUkPhone(phone)) {
   setError("Please add a UK phone number, with the area code. Spaces are fine.");
   return;
  }
  if (!UK_POSTCODE.test(postcode.trim())) {
   setError("Please add a valid UK postcode so we know where the kitchen is.");
   return;
  }
  if (!consent) {
   setError("Please confirm that StoneMatch may use these details to deal with your enquiry.");
   return;
  }
  if (planFiles.length === 0) {
   setError(PLAN_MISSING);
   return;
  }
  const fileProblem = leadFileProblem(planFiles);
  if (fileProblem) {
   setError(fileProblem);
   return;
  }
  setError("");
  setSubmitting(true);
  const payload = {
   attribution,
   page: "no-quote",
   postcode: postcode.trim(),
   projectType: "Kitchen worktops",
   material,
   style: "",
   budget: "",
   timescale: timing,
   measurements: size,
   existingQuote: "",
   name: name.trim(),
   email: email.trim(),
   phone: phone.trim(),
   bestTime: "",
   notes: `No quote yet from /no-quote/. Material interest: ${material}. Rough size: ${size}. Timing: ${timing}.`,
  };
  try {
   const body = new FormData();
   body.append("data", JSON.stringify(payload));
   planFiles.forEach((file) => body.append("plans", file));
   const response = await fetch(LEAD_API, { method: "POST", body });
   const result = await response.json().catch(() => ({}));
   if (!response.ok || !result.ok) throw new Error(result.error || "Submission failed");
   window.fbq?.("track", "Lead", {
    content_name: "StoneMatch no quote yet",
    content_category: "Kitchen without a quote",
    has_upload: true,
    has_existing_quote: false,
   });
   trackAcceptedEnquiry({ form: "no_quote", hasUpload: true });
   trackGoogleAdsLeadConversion();
   setSubmitted(true);
  } catch {
   setError("We couldn't send that just now. Please try again, or email enquiries@stonematch.co.uk.");
  } finally {
   setSubmitting(false);
  }
 }

 if (submitted) {
  return <div className="wizard-success" role="status"><span className="eyebrow dark">Enquiry received</span><h3>Thanks, {name.trim().split(" ")[0]}.</h3><p>Your note is with StoneMatch. We'll read the kitchen details and come back by email.</p><div className="success-next"><strong>What happens next?</strong><span><b>1</b> We read the postcode, material and the rough size you sent.</span><span><b>2</b> We look at suitable routes for that kind of kitchen.</span><span><b>3</b> We email you. There is nothing to pay, and no obligation to go further.</span></div></div>;
 }

 return <form className="wizard" id="no-quote-form" onSubmit={submit} onFocusCapture={onFormStart} onPointerDownCapture={onFormStart} noValidate>
  <div className="wizard-top"><div><span>No quote yet</span><strong>Your kitchen</strong></div></div>
  <section className="wizard-step">
   <p className="eyebrow dark">A short note is enough</p>
   <h3>Tell us about the kitchen.</h3>
   <p className="wizard-copy">Name, email, phone and a kitchen plan are enough to start. Material and size help if you already know them. "Not sure yet" is fine.</p>
   <div className="form-row">
    <label>Your name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="First and last name" autoComplete="name" required aria-invalid={Boolean(error) && !name.trim()} /></label>
    <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" autoComplete="email" required aria-invalid={Boolean(error) && !email.trim()} /></label>
   </div>
   <PhoneField value={phone} onChange={setPhone} invalid={Boolean(error) && !isAcceptableUkPhone(phone)} />
   <label>Project postcode<input value={postcode} onChange={(e) => setPostcode(e.target.value)} placeholder="e.g. B68 8AB" autoComplete="postal-code" required aria-invalid={Boolean(error) && !postcode.trim()} /></label>
   <div className="form-row">
    <label>Material interest<select value={material} onChange={(e) => setMaterial(e.target.value)}>{materials.map((option) => <option key={option}>{option}</option>)}</select></label>
    <label>Rough size<select value={size} onChange={(e) => setSize(e.target.value)}>{runs.map((option) => <option key={option}>{option}</option>)}</select></label>
   </div>
   <label>Timing<select value={timing} onChange={(e) => setTiming(e.target.value)}>{timings.map((option) => <option key={option}>{option}</option>)}</select></label>
   <LeadFileInput label="Your kitchen plan" help="A drawing, sketch with measurements or a photo of your plan is fine" files={planFiles} invalid={error === PLAN_MISSING} onFiles={(next, message) => { setPlanFiles(next); setError(message); }} />
   <label className="consent"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /><span>I agree that StoneMatch can use my details to respond to this enquiry and, where needed, share relevant project information with suitable suppliers to obtain options. See the <a href="/privacy/">Privacy Notice</a>.</span></label>
  </section>
  {error && <p className="wizard-error" role="alert">{error}</p>}
  <div className="wizard-actions">
   <span />
   <button type="submit" className="button gold" disabled={submitting}>{submitting ? "Sending…" : "Send my kitchen details"}</button>
  </div>
  <p className="wizard-note">Free for homeowners. No obligation. If you already hold a quote, use Check my quote instead.</p>
 </form>;
}
