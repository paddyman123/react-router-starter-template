import { trackAcceptedEnquiry, trackFormComplete, trackGoogleAdsLeadConversion, useFormStart } from "../lib/enquiry-analytics";
import { getEnquiryAttribution } from "../lib/enquiry-attribution";
import { completeLead, createPartialLead } from "../lib/lead-api";
import { LeadFileInput } from "./lead-file-input";
import { PLAN_MISSING, QUOTE_MISSING, leadFileProblem } from "../lib/lead-files";
import { ChristmasClosureNotice } from "./christmas-closure-notice";
import { ConsentField, ContactFields, FormProgress } from "./contact-fields";
import { PhoneField } from "./phone-field";
import { isAcceptableUkPhone } from "../lib/uk-phone";
import { onEnquiryIntent, type EnquiryIntent } from "./enquiry-actions";
import { useEffect, useState, type FormEvent } from "react";

declare global {
 interface Window { fbq?: (...args: unknown[]) => void; }
}

const UK_POSTCODE = /^(GIR ?0AA|(?:[A-Z]{1,2}\d[A-Z\d]?|[A-Z]{1,2}\d{1,2}) ?\d[A-Z]{2})$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const materials = ["Not sure yet", "Quartz", "Porcelain", "Granite", "Marble"];
const runs = ["Not sure yet", "One run", "Two runs", "Three or more runs", "Runs plus an island"];

export function HomeEnquiryForm() {
 const onFormStart = useFormStart("home");
 const [attribution, setAttribution] = useState<Record<string, string>>({});
 const [step, setStep] = useState<1 | 2>(1);
 const [leadToken, setLeadToken] = useState("");
 const [intent, setIntent] = useState<EnquiryIntent>("quote");
 const [name, setName] = useState("");
 const [email, setEmail] = useState("");
 const [phone, setPhone] = useState("");
 const [postcode, setPostcode] = useState("");
 const [material, setMaterial] = useState("Not sure yet");
 const [size, setSize] = useState("Not sure yet");
 const [details, setDetails] = useState("");
 const [planFiles, setPlanFiles] = useState<File[]>([]);
 const [quoteFiles, setQuoteFiles] = useState<File[]>([]);
 const [consent, setConsent] = useState(false);
 const [error, setError] = useState("");
 const [invalid, setInvalid] = useState({ name: false, email: false, phone: false, postcode: false, consent: false });
 const [submitting, setSubmitting] = useState(false);
 const [submitted, setSubmitted] = useState(false);

 useEffect(() => { setAttribution(getEnquiryAttribution()); }, []);
 useEffect(() => onEnquiryIntent(setIntent), []);

 function contactInvalid() {
  return {
   name: !name.trim(),
   email: !EMAIL.test(email.trim()),
   phone: false,
   postcode: !UK_POSTCODE.test(postcode.trim()),
   consent: !consent,
  };
 }

 function contactError(next: ReturnType<typeof contactInvalid>) {
  if (next.name || next.email) return "Please add your name and a valid email address.";
  if (next.postcode) return "Please add a valid UK postcode so we know where the kitchen is.";
  if (next.consent) return "Please confirm that StoneMatch may use these details to deal with your enquiry.";
  return "";
 }

 const contactPayload = () => ({
  attribution,
  page: "home",
  postcode: postcode.trim(),
  projectType: "Kitchen worktops",
  name: name.trim(),
  email: email.trim(),
  phone: phone.trim(),
 });

 async function continueContact(event: FormEvent) {
  event.preventDefault();
  if (submitting) return;
  const next = contactInvalid();
  setInvalid(next);
  const message = contactError(next);
  if (message) {
   setError(message);
   return;
  }
  setError("");
  setSubmitting(true);
  try {
   if (!leadToken) {
    const created = await createPartialLead(contactPayload());
    setLeadToken(created.token);
    window.fbq?.("track", "Lead", { content_name: "StoneMatch homepage enquiry", content_category: "Contact details", has_upload: false, has_existing_quote: false });
    trackAcceptedEnquiry({ form: "home", hasUpload: false, stage: "contact" });
    trackGoogleAdsLeadConversion();
   }
   setStep(2);
  } catch {
   setError("We couldn't save your details just now. Please try again, or email enquiries@stonematch.co.uk.");
  } finally {
   setSubmitting(false);
  }
 }

 async function submit(event: FormEvent) {
  event.preventDefault();
  if (submitting || !leadToken) return;
  if (!isAcceptableUkPhone(phone)) {
   setInvalid((current) => ({ ...current, phone: true }));
   setError("Please add a UK phone number, with the area code. Spaces are fine.");
   return;
  }
  const hasQuote = intent === "quote";
  const chosen = hasQuote ? [...planFiles, ...quoteFiles] : planFiles;
  if (planFiles.length === 0) {
   setError(PLAN_MISSING);
   return;
  }
  if (hasQuote && quoteFiles.length === 0) {
   setError(QUOTE_MISSING);
   return;
  }
  const fileProblem = leadFileProblem(chosen);
  if (fileProblem) {
   setError(fileProblem);
   return;
  }
  setError("");
  setSubmitting(true);
  try {
   await completeLead({
    ...contactPayload(),
    token: leadToken,
    material: hasQuote ? "Not sure yet" : material,
    measurements: hasQuote ? "" : size,
    existingQuote: hasQuote ? details.trim() : "",
    notes: hasQuote
     ? `Homepage quote check. ${details.trim()}`.trim()
     : `Homepage enquiry, no quote yet. Material interest: ${material}. Rough size: ${size}.`,
   }, planFiles, hasQuote ? quoteFiles : []);
   window.fbq?.("track", "Lead", {
    content_name: hasQuote ? "StoneMatch homepage quote check" : "StoneMatch homepage no quote",
    content_category: hasQuote ? "Existing worktop quote" : "Kitchen without a quote",
    has_upload: true,
    has_existing_quote: hasQuote,
   });
   trackFormComplete("home");
   setSubmitted(true);
  } catch {
   setError("We couldn't send the files just now. Please try again, or email enquiries@stonematch.co.uk.");
  } finally {
   setSubmitting(false);
  }
 }

 if (submitted) {
  return <div className="wizard-success" role="status"><span className="eyebrow dark">Enquiry received</span><h3>Thanks, {name.trim().split(" ")[0]}.</h3><p>{intent === "quote" ? "Your quote check is with StoneMatch. We'll read it and come back by email." : "Your note is with StoneMatch. We'll read the kitchen details and come back by email."}</p><div className="success-next"><strong>What happens next?</strong><span><b>1</b> We read what you sent.</span><span><b>2</b> We look at a like-for-like route for the kitchen.</span><span><b>3</b> We email you. Nothing to pay, and no obligation to go further.</span></div><p>Free for homeowners. If you already have a fair quote, we'll say so.</p></div>;
 }

 return <form className="wizard home-form" id="home-enquiry-form" data-enquiry-form="home" onSubmit={step === 1 ? continueContact : submit} onFocusCapture={onFormStart} onPointerDownCapture={onFormStart} noValidate>
  <ChristmasClosureNotice />
  <section className="wizard-step">
   <FormProgress step={step} />
   {step === 1 ? <ContactFields name={name} setName={setName} email={email} setEmail={setEmail} postcode={postcode} setPostcode={setPostcode} invalid={invalid} /> : <>
    <PhoneField value={phone} onChange={setPhone} invalid={invalid.phone} />
    <div className="intent-choice" role="radiogroup" aria-label="Do you already have a quote?">
     <label><input type="radio" name="intent" checked={intent === "quote"} onChange={() => setIntent("quote")} />I have a quote</label>
     <label><input type="radio" name="intent" checked={intent === "none"} onChange={() => setIntent("none")} />No quote yet</label>
    </div>
    {intent === "none" && <div className="form-row">
     <label>Material interest<select value={material} onChange={(e) => setMaterial(e.target.value)}>{materials.map((option) => <option key={option}>{option}</option>)}</select></label>
     <label>Rough size<select value={size} onChange={(e) => setSize(e.target.value)}>{runs.map((option) => <option key={option}>{option}</option>)}</select></label>
    </div>}
    <LeadFileInput label="Your kitchen plan" help="A drawing, sketch with measurements or a photo of your plan is fine" files={planFiles} invalid={error === PLAN_MISSING} onFiles={(next, message) => { setPlanFiles(next); setError(message); }} />
    {intent === "quote" && <>
     <LeadFileInput label="Your quote(s)" help="Upload every quote you have, a photo or PDF is fine" files={quoteFiles} invalid={error === QUOTE_MISSING} onFiles={(next, message) => { setQuoteFiles(next); setError(message); }} />
     <label><span>Anything useful from the quote <small>(optional)</small></span><textarea rows={3} value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Who quoted you, the material, or what wasn't clear." /></label>
    </>}
   </>}
  </section>
  {error && <p className="wizard-error" role="alert">{error}</p>}
  <div className="wizard-actions">
   {step === 2 ? <button type="button" className="wizard-back" onClick={() => { setError(""); setStep(1); }}>Back</button> : <span />}
   <button type="submit" className="button gold" disabled={submitting}>{submitting ? "Saving…" : step === 1 ? "Continue" : intent === "quote" ? "Check my quote" : "Send my kitchen details"}</button>
  </div>
  {step === 1 && <ConsentField consent={consent} setConsent={setConsent} invalid={invalid.consent} />}
  <p className="wizard-note">Free for homeowners. No obligation.</p>
 </form>;
}
