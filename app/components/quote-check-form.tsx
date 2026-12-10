import { LeadFileInput } from "./lead-file-input";
import { PLAN_MISSING, QUOTE_MISSING, leadFileProblem } from "../lib/lead-files";
import { PhoneField } from "./phone-field";
import { isAcceptableUkPhone } from "../lib/uk-phone";
import { trackAcceptedEnquiry, trackGoogleAdsLeadConversion, useFormStart } from "../lib/enquiry-analytics";
import { getEnquiryAttribution } from "../lib/enquiry-attribution";
import { useEffect, useState, type FormEvent } from "react";

declare global {
 interface Window { fbq?: (...args: unknown[]) => void; }
}

const LEAD_API = "https://stonematch.patrick-deakin.workers.dev/api/lead";
// Same checks the existing lead endpoint uses, so a bad postcode fails here first.
const UK_POSTCODE = /^(GIR ?0AA|(?:[A-Z]{1,2}\d[A-Z\d]?|[A-Z]{1,2}\d{1,2}) ?\d[A-Z]{2})$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function QuoteCheckForm() {
 const onFormStart = useFormStart("check_my_quote");
 const [attribution, setAttribution] = useState<Record<string, string>>({});
 const [postcode, setPostcode] = useState("");
 const [quotedBy, setQuotedBy] = useState("");
 const [price, setPrice] = useState("");
 const [notes, setNotes] = useState("");
 const [planFiles, setPlanFiles] = useState<File[]>([]);
 const [quoteFiles, setQuoteFiles] = useState<File[]>([]);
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
  if (quoteFiles.length === 0) {
   setError(QUOTE_MISSING);
   return;
  }
  const fileProblem = leadFileProblem([...planFiles, ...quoteFiles]);
  if (fileProblem) {
   setError(fileProblem);
   return;
  }
  setError("");
  setSubmitting(true);
  const quoteParts = [
   quotedBy.trim() ? `Quoted by ${quotedBy.trim()}.` : "",
   price.trim() ? `Quoted price: ${price.trim()}.` : "",
  ].filter(Boolean);
  const payload = {
   attribution,
   page: "check-my-quote",
   postcode: postcode.trim(),
   projectType: "Kitchen worktops",
   material: "Not sure yet",
   style: "",
   budget: "",
   timescale: "",
   measurements: "",
   existingQuote: quoteParts.join(" "),
   name: name.trim(),
   email: email.trim(),
   phone: phone.trim(),
   bestTime: "",
   notes: `Quote check from /check-my-quote/. ${notes.trim()}`.trim(),
  };
  try {
   const body = new FormData();
   body.append("data", JSON.stringify(payload));
   planFiles.forEach((file) => body.append("plans", file));
   quoteFiles.forEach((file) => body.append("quotes", file));
   const response = await fetch(LEAD_API, { method: "POST", body });
   const result = await response.json().catch(() => ({}));
   if (!response.ok || !result.ok) throw new Error(result.error || "Submission failed");
   window.fbq?.("track", "Lead", {
    content_name: "StoneMatch quote check",
    content_category: "Existing worktop quote",
    has_upload: true,
    has_existing_quote: true,
   });
   trackAcceptedEnquiry({ form: "check_my_quote", hasUpload: true });
   trackGoogleAdsLeadConversion();
   setSubmitted(true);
  } catch {
   setError("We couldn't send your quote just now. Please try again, or email it to enquiries@stonematch.co.uk.");
  } finally {
   setSubmitting(false);
  }
 }

 if (submitted) {
  return <div className="wizard-success" role="status"><span className="eyebrow dark">Quote check received</span><h3>Thanks, {name.trim().split(" ")[0]}.</h3><p>Your quote is with StoneMatch. We'll compare it like for like and come back by email with a straight answer.</p><div className="success-next"><strong>What happens next?</strong><span><b>1</b> We read who quoted you, any price you shared, and any file you attached.</span><span><b>2</b> We compare the material, specification, fabrication and fitting.</span><span><b>3</b> We email you whether the quote holds up, before you pay a deposit.</span></div><p>Free. No obligation. If your current quote is already the best deal, we'll tell you.</p></div>;
 }

 return <form className="wizard" id="quote-check-form" onSubmit={submit} onFocusCapture={onFormStart} onPointerDownCapture={onFormStart} noValidate>
  <div className="wizard-top"><div><span>Quote check</span><strong>Your details</strong></div></div>
  <section className="wizard-step">
   <p className="eyebrow dark">For a quote you already hold</p>
   <h3>Send it before it becomes a deposit.</h3>
   <p className="wizard-copy">Add your kitchen plan and every quote you have. A photo or PDF is fine. Extra details help if you have them, or you can email copies to enquiries@stonematch.co.uk.</p>
   <div className="form-row">
    <label>Your name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="First and last name" autoComplete="name" required aria-invalid={Boolean(error) && !name.trim()} /></label>
    <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" autoComplete="email" required aria-invalid={Boolean(error) && !email.trim()} /></label>
   </div>
   <PhoneField value={phone} onChange={setPhone} invalid={Boolean(error) && !isAcceptableUkPhone(phone)} />
   <label>Project postcode<input value={postcode} onChange={(e) => setPostcode(e.target.value)} placeholder="e.g. B68 8AB" autoComplete="postal-code" required aria-invalid={Boolean(error) && !postcode.trim()} /></label>
   <LeadFileInput label="Your kitchen plan" help="A drawing, sketch with measurements or a photo of your plan is fine" files={planFiles} invalid={error === PLAN_MISSING} onFiles={(next, message) => { setPlanFiles(next); setError(message); }} />
   <LeadFileInput label="Your quote(s)" help="Upload every quote you have, a photo or PDF is fine" files={quoteFiles} invalid={error === QUOTE_MISSING} onFiles={(next, message) => { setQuoteFiles(next); setError(message); }} />
   <details className="optional-details">
   <summary>Add extra details <small>(optional)</small></summary>
   <div className="form-row">
    <label><span>Who the quote is from <small>(optional)</small></span><input value={quotedBy} onChange={(e) => setQuotedBy(e.target.value)} placeholder="Kitchen retailer or factory-direct fabricator" /></label>
    <label><span>Quoted price <small>(optional)</small></span><input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="The total written on the quote" autoComplete="off" /></label>
   </div>
   <label><span>Details <small>(optional)</small></span><textarea rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Material, thickness, edges, cut-outs, and anything that wasn't clear." /></label>
   </details>
   <label className="consent"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /><span>I agree that StoneMatch can use my details to respond to this enquiry and, where needed, share relevant project information with suitable suppliers to obtain options. See the <a href="/privacy/">Privacy Notice</a>.</span></label>
  </section>
  {error && <p className="wizard-error" role="alert">{error}</p>}
  <div className="wizard-actions">
   <span />
   <button type="submit" className="button gold" disabled={submitting}>{submitting ? "Sending…" : "Check my quote"}</button>
  </div>
  <p className="wizard-note">Free for homeowners. No obligation. If the quote is already the best deal, we'll tell you.</p>
 </form>;
}
