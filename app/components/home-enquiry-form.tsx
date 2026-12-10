import { trackAcceptedEnquiry, trackGoogleAdsLeadConversion, useFormStart } from "../lib/enquiry-analytics";
import { getEnquiryAttribution } from "../lib/enquiry-attribution";
import { PhoneField } from "./phone-field";
import { isAcceptableUkPhone } from "../lib/uk-phone";
import { onEnquiryIntent, type EnquiryIntent } from "./enquiry-actions";
import { useEffect, useState, type FormEvent } from "react";

declare global {
 interface Window { fbq?: (...args: unknown[]) => void; }
}

const LEAD_API = "https://stonematch.patrick-deakin.workers.dev/api/lead";
const UK_POSTCODE = /^(GIR ?0AA|(?:[A-Z]{1,2}\d[A-Z\d]?|[A-Z]{1,2}\d{1,2}) ?\d[A-Z]{2})$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const materials = ["Not sure yet", "Quartz", "Porcelain", "Granite", "Marble"];
const runs = ["Not sure yet", "One run", "Two runs", "Three or more runs", "Runs plus an island"];

export function HomeEnquiryForm() {
 const onFormStart = useFormStart("home");
 const [attribution, setAttribution] = useState<Record<string, string>>({});
 const [intent, setIntent] = useState<EnquiryIntent>("quote");
 const [name, setName] = useState("");
 const [email, setEmail] = useState("");
 const [phone, setPhone] = useState("");
 const [postcode, setPostcode] = useState("");
 const [material, setMaterial] = useState("Not sure yet");
 const [size, setSize] = useState("Not sure yet");
 const [details, setDetails] = useState("");
 const [files, setFiles] = useState<File[]>([]);
 const [consent, setConsent] = useState(false);
 const [error, setError] = useState("");
 const [invalid, setInvalid] = useState({ name: false, email: false, phone: false, postcode: false, consent: false });
 const [submitting, setSubmitting] = useState(false);
 const [submitted, setSubmitted] = useState(false);

 useEffect(() => { setAttribution(getEnquiryAttribution()); }, []);
 useEffect(() => onEnquiryIntent(setIntent), []);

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
  if (next.consent) {
   setError("Please confirm that StoneMatch may use these details to deal with your enquiry.");
   return;
  }
  setError("");
  setSubmitting(true);
  const hasQuote = intent === "quote";
  const payload = {
   attribution,
   page: "home",
   postcode: postcode.trim(),
   projectType: "Kitchen worktops",
   material: hasQuote ? "Not sure yet" : material,
   style: "",
   budget: "",
   timescale: "",
   measurements: hasQuote ? "" : size,
   existingQuote: hasQuote ? details.trim() : "",
   name: name.trim(),
   email: email.trim(),
   phone: phone.trim(),
   bestTime: "",
   notes: hasQuote
    ? `Homepage quote check. ${details.trim()}`.trim()
    : `Homepage enquiry, no quote yet. Material interest: ${material}. Rough size: ${size}.`,
  };
  try {
   const body = new FormData();
   body.append("data", JSON.stringify(payload));
   if (hasQuote) files.forEach((file) => body.append("files", file));
   const response = await fetch(LEAD_API, { method: "POST", body });
   const result = await response.json().catch(() => ({}));
   if (!response.ok || !result.ok) throw new Error(result.error || "Submission failed");
   window.fbq?.("track", "Lead", {
    content_name: hasQuote ? "StoneMatch homepage quote check" : "StoneMatch homepage no quote",
    content_category: hasQuote ? "Existing worktop quote" : "Kitchen without a quote",
    has_upload: hasQuote && files.length > 0,
    has_existing_quote: hasQuote,
   });
   trackAcceptedEnquiry({ form: "home", hasUpload: hasQuote && files.length > 0 });
   trackGoogleAdsLeadConversion();
   setSubmitted(true);
  } catch {
   setError("We couldn't send that just now. Please try again, or email enquiries@stonematch.co.uk.");
  } finally {
   setSubmitting(false);
  }
 }

 if (submitted) {
  return <div className="wizard-success" role="status"><span className="eyebrow dark">Enquiry received</span><h3>Thanks, {name.trim().split(" ")[0]}.</h3><p>{intent === "quote" ? "Your quote check is with StoneMatch. We'll read it and come back by email." : "Your note is with StoneMatch. We'll read the kitchen details and come back by email."}</p><div className="success-next"><strong>What happens next?</strong><span><b>1</b> We read what you sent.</span><span><b>2</b> We look at a like-for-like route for the kitchen.</span><span><b>3</b> We email you. Nothing to pay, and no obligation to go further.</span></div><p>Free for homeowners. If you already have a fair quote, we'll say so.</p></div>;
 }

 return <form className="wizard home-form" id="home-enquiry-form" onSubmit={submit} onFocusCapture={onFormStart} onPointerDownCapture={onFormStart} noValidate>
  <section className="wizard-step">
   <div className="intent-choice" role="radiogroup" aria-label="Do you already have a quote?">
    <label><input type="radio" name="intent" checked={intent === "quote"} onChange={() => setIntent("quote")} />I have a quote</label>
    <label><input type="radio" name="intent" checked={intent === "none"} onChange={() => setIntent("none")} />No quote yet</label>
   </div>
   <div className="form-row">
    <label>Your name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Smith" autoComplete="name" required aria-invalid={invalid.name} /></label>
    <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" autoComplete="email" required aria-invalid={invalid.email} /></label>
   </div>
   <PhoneField value={phone} onChange={setPhone} invalid={invalid.phone} />
   <label>Project postcode<input value={postcode} onChange={(e) => setPostcode(e.target.value)} placeholder="e.g. B68 8AB" autoComplete="postal-code" required aria-invalid={invalid.postcode} /></label>
   {intent === "none" && <div className="form-row">
    <label>Material interest<select value={material} onChange={(e) => setMaterial(e.target.value)}>{materials.map((option) => <option key={option}>{option}</option>)}</select></label>
    <label>Rough size<select value={size} onChange={(e) => setSize(e.target.value)}>{runs.map((option) => <option key={option}>{option}</option>)}</select></label>
   </div>}
   {intent === "quote" && <details className="optional-details">
    <summary>Add the quote or a photo <small>(optional)</small></summary>
    <label><span>Anything useful from the quote</span><textarea rows={3} value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Who quoted you, the material, or what wasn't clear." /></label>
    <label className="upload-field"><span>Upload <small>(optional)</small></span><input type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp" onChange={(e) => {
     const next = Array.from(e.target.files || []).slice(0, 5);
     if (next.some((file) => file.size > 10 * 1024 * 1024)) {
      setError("Each upload must be under 10MB.");
      e.target.value = "";
      setFiles([]);
      return;
     }
     setError("");
     setFiles(next);
    }} /><small>PDF, JPG, PNG or WEBP · up to 5 files · 10MB each. You can send this without a file.</small>{files.length > 0 && <strong>{files.length} {files.length === 1 ? "file" : "files"} ready to send</strong>}</label>
   </details>}
   <label className="consent"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} aria-invalid={invalid.consent} /><span>I agree that StoneMatch can use my details to respond to this enquiry and, where needed, share relevant project information with suitable suppliers to obtain options. See the <a href="/privacy/">Privacy Notice</a>.</span></label>
  </section>
  {error && <p className="wizard-error" role="alert">{error}</p>}
  <div className="wizard-actions">
   <button type="submit" className="button gold" disabled={submitting}>{submitting ? "Sending…" : intent === "quote" ? "Check my quote" : "Send my kitchen details"}</button>
  </div>
  <p className="wizard-note">Free for homeowners. No obligation.</p>
 </form>;
}
