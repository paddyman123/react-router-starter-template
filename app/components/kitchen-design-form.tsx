import { trackAcceptedEnquiry, trackGoogleAdsLeadConversion, useFormStart } from "../lib/enquiry-analytics";
import { getEnquiryAttribution } from "../lib/enquiry-attribution";
import { LeadFileInput } from "./lead-file-input";
import { leadFileProblem } from "../lib/lead-files";
import { PhoneField } from "./phone-field";
import { isAcceptableUkPhone } from "../lib/uk-phone";
import { useEffect, useState, type FormEvent } from "react";

declare global {
 interface Window { fbq?: (...args: unknown[]) => void; }
}

const LEAD_API = "https://stonematch.patrick-deakin.workers.dev/api/lead";
const UK_POSTCODE = /^(GIR ?0AA|(?:[A-Z]{1,2}\d[A-Z\d]?|[A-Z]{1,2}\d{1,2}) ?\d[A-Z]{2})$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const stages = ["Just starting", "Have some ideas", "Have a rough layout", "Ready for design"];
const PLAN_MISSING = "Please add a sketch, plan or a photo of the room.";

export function KitchenDesignForm() {
 const onFormStart = useFormStart("kitchen_design_help");
 const [attribution, setAttribution] = useState<Record<string, string>>({});
 const [name, setName] = useState("");
 const [email, setEmail] = useState("");
 const [phone, setPhone] = useState("");
 const [postcode, setPostcode] = useState("");
 const [stage, setStage] = useState(stages[0]);
 const [notes, setNotes] = useState("");
 const [planFiles, setPlanFiles] = useState<File[]>([]);
 const [consent, setConsent] = useState(false);
 const [error, setError] = useState("");
 const [invalid, setInvalid] = useState({ name: false, email: false, phone: false, postcode: false, consent: false });
 const [submitting, setSubmitting] = useState(false);
 const [submitted, setSubmitted] = useState(false);

 useEffect(() => { setAttribution(getEnquiryAttribution()); }, []);

 async function submit(event: FormEvent) {
  event.preventDefault();
  if (submitting) return;
  const next = {
   name: !name.trim(),
   email: !EMAIL.test(email.trim()),
   phone: !isAcceptableUkPhone(phone),
   postcode: !UK_POSTCODE.test(postcode.trim()),
   consent: !consent,
  };
  setInvalid(next);
  if (next.name || next.email) {
   setError("Please add your name and a valid email address.");
   return;
  }
  if (next.phone) {
   setError("Please add a UK phone number, with the area code. Spaces are fine.");
   return;
  }
  if (next.postcode) {
   setError("Please add a valid UK postcode so we know where the kitchen is.");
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
  if (next.consent) {
   setError("Please confirm that StoneMatch may use these details to deal with your enquiry.");
   return;
  }
  setError("");
  setSubmitting(true);
  const payload = {
   attribution,
   page: "kitchen-design-help",
   postcode: postcode.trim(),
   projectType: "Kitchen design help",
   projectStage: stage,
   material: "Not sure yet",
   style: "",
   budget: "",
   timescale: "",
   measurements: "",
   existingQuote: "",
   name: name.trim(),
   email: email.trim(),
   phone: phone.trim(),
   bestTime: "",
   notes: `Kitchen design help. Stage: ${stage}. ${notes.trim()}`.trim(),
  };
  try {
   const body = new FormData();
   body.append("data", JSON.stringify(payload));
   planFiles.forEach((file) => body.append("plans", file));
   const response = await fetch(LEAD_API, { method: "POST", body });
   const result = await response.json().catch(() => ({}));
   if (!response.ok || !result.ok) throw new Error(result.error || "Submission failed");
   window.fbq?.("track", "Lead", {
    content_name: "StoneMatch kitchen design help",
    content_category: "Kitchen design",
    has_upload: true,
    has_existing_quote: false,
   });
   trackAcceptedEnquiry({ form: "kitchen_design_help", hasUpload: true });
   trackGoogleAdsLeadConversion();
   setSubmitted(true);
  } catch {
   setError("We couldn't send that just now. Please try again, or email enquiries@stonematch.co.uk.");
  } finally {
   setSubmitting(false);
  }
 }

 if (submitted) {
  return <div className="wizard-success" role="status"><span className="eyebrow dark">Design help received</span><h3>Thanks, {name.trim().split(" ")[0]}.</h3><p>We've got your details and your plan or photos. We'll read them and come back by email about a design partner.</p><div className="success-next"><strong>What happens next?</strong><span><b>1</b> We read what you sent and where the kitchen is.</span><span><b>2</b> We introduce you to a design partner who can help, mainly across the Midlands.</span><span><b>3</b> When the design is ready, we can help you compare stone worktops. No obligation.</span></div></div>;
 }

 return <form className="wizard" id="kitchen-design-form" onSubmit={submit} onFocusCapture={onFormStart} onPointerDownCapture={onFormStart} noValidate>
  <div className="wizard-top"><div><span>Design help</span><strong>Your kitchen</strong></div></div>
  <section className="wizard-step">
   <p className="eyebrow dark">A sketch is enough</p>
   <h3>Tell us where you are with the design.</h3>
   <p className="wizard-copy">Name, email, phone, postcode and a plan or a photo of the room. We'll use them to introduce you to a design partner.</p>
   <div className="form-row">
    <label>Your name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Smith" autoComplete="name" required aria-invalid={invalid.name} /></label>
    <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" autoComplete="email" required aria-invalid={invalid.email} /></label>
   </div>
   <PhoneField value={phone} onChange={setPhone} invalid={invalid.phone} />
   <label>Project postcode<input value={postcode} onChange={(e) => setPostcode(e.target.value)} placeholder="e.g. B68 8AB" autoComplete="postal-code" required aria-invalid={invalid.postcode} /></label>
   <label>Where are you with the design?<select value={stage} onChange={(e) => setStage(e.target.value)}>{stages.map((option) => <option key={option}>{option}</option>)}</select></label>
   <label><span>Notes <small>(optional)</small></span><textarea rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="The room, the style you like, or anything a designer should know." /></label>
   <LeadFileInput label="Your plan or photos" help="A sketch, plan or a photo of the room as it is now is fine" files={planFiles} invalid={error === PLAN_MISSING} onFiles={(next, message) => { setPlanFiles(next); setError(message); }} />
   <label className="consent"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} aria-invalid={invalid.consent} /><span>I agree that StoneMatch can use my details to respond to this enquiry and, where needed, share relevant project information with suitable suppliers to obtain options. See the <a href="/privacy/">Privacy Notice</a>.</span></label>
  </section>
  {error && <p className="wizard-error" role="alert">{error}</p>}
  <div className="wizard-actions">
   <span />
   <button type="submit" className="button gold" disabled={submitting}>{submitting ? "Sending…" : "Send my design details"}</button>
  </div>
  <p className="wizard-note">Free to send. No obligation. We currently work with kitchen designers mainly across the Midlands.</p>
 </form>;
}
