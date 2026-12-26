import { LeadFileInput } from "./lead-file-input";
import { PLAN_MISSING, leadFileProblem } from "../lib/lead-files";
import { ChristmasClosureNotice } from "./christmas-closure-notice";
import { ConsentField, ContactFields, FormProgress } from "./contact-fields";
import { PhoneField } from "./phone-field";
import { isAcceptableUkPhone } from "../lib/uk-phone";
import { trackAcceptedEnquiry, trackFormComplete, trackGoogleAdsLeadConversion, useFormStart } from "../lib/enquiry-analytics";
import { getEnquiryAttribution } from "../lib/enquiry-attribution";
import { completeLead, createPartialLead } from "../lib/lead-api";
import { useEffect, useState, type FormEvent } from "react";

declare global {
 interface Window { fbq?: (...args: unknown[]) => void; }
}

const UK_POSTCODE = /^(GIR ?0AA|(?:[A-Z]{1,2}\d[A-Z\d]?|[A-Z]{1,2}\d{1,2}) ?\d[A-Z]{2})$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const materials = ["Not sure yet", "Quartz", "Porcelain", "Granite", "Marble"];
const runs = ["Not sure yet", "One run", "Two runs", "Three or more runs", "Runs plus an island"];
const timings = ["Not sure yet", "Just researching", "In the next few months", "When the kitchen is ready"];

export function NoQuoteForm() {
 const onFormStart = useFormStart("no_quote");
 const [attribution, setAttribution] = useState<Record<string, string>>({});
 const [step, setStep] = useState<1 | 2>(1);
 const [leadToken, setLeadToken] = useState("");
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
 const [invalid, setInvalid] = useState({ name: false, email: false, phone: false, postcode: false, consent: false });
 const [submitting, setSubmitting] = useState(false);
 const [submitted, setSubmitted] = useState(false);

 const [requestedColour, setRequestedColour] = useState("");
 useEffect(() => {
  setAttribution(getEnquiryAttribution());
  const colour = new URLSearchParams(window.location.search).get("colour")?.trim() || "";
  setRequestedColour(colour);
  if (/porcelain|dekton/i.test(colour)) setMaterial("Porcelain");
  else if (colour) setMaterial("Quartz");
 }, []);

 function contactInvalid() {
  return { name: !name.trim(), email: !EMAIL.test(email.trim()), phone: false, postcode: !UK_POSTCODE.test(postcode.trim()), consent: !consent };
 }
 function contactError(next: ReturnType<typeof contactInvalid>) {
  if (next.name || next.email) return "Please add your name and a valid email address.";
  if (next.postcode) return "Please add a valid UK postcode so we know where the kitchen is.";
  if (next.consent) return "Please confirm that StoneMatch may use these details to deal with your enquiry.";
  return "";
 }
 const contactPayload = () => ({ attribution, page: "no-quote", postcode: postcode.trim(), projectType: "Kitchen worktops", name: name.trim(), email: email.trim(), phone: phone.trim() });

 async function continueContact(event: FormEvent) {
  event.preventDefault();
  if (submitting) return;
  const next = contactInvalid();
  setInvalid(next);
  const message = contactError(next);
  if (message) { setError(message); return; }
  setError("");
  setSubmitting(true);
  try {
   if (!leadToken) {
    const created = await createPartialLead(contactPayload());
    setLeadToken(created.token);
    window.fbq?.("track", "Lead", { content_name: "StoneMatch no quote yet", content_category: "Kitchen without a quote", has_upload: false, has_existing_quote: false });
    trackAcceptedEnquiry({ form: "no_quote", hasUpload: false, stage: "contact" });
    trackGoogleAdsLeadConversion();
   }
   setStep(2);
  } catch {
   setError("We couldn't save your details just now. Please try again, or email enquiries@stonematch.co.uk.");
  } finally { setSubmitting(false); }
 }

 async function submit(event: FormEvent) {
  event.preventDefault();
  if (submitting || !leadToken) return;
  if (!isAcceptableUkPhone(phone)) {
   setInvalid((current) => ({ ...current, phone: true }));
   setError("Please add a UK phone number, with the area code. Spaces are fine.");
   return;
  }
  if (planFiles.length === 0) { setError(PLAN_MISSING); return; }
  const fileProblem = leadFileProblem(planFiles);
  if (fileProblem) { setError(fileProblem); return; }
  setError("");
  setSubmitting(true);
  try {
   await completeLead({
    ...contactPayload(),
    token: leadToken,
    material,
    timescale: timing,
    measurements: size,
    notes: `No quote yet from /no-quote/. Material interest: ${material}. Rough size: ${size}. Timing: ${timing}.${requestedColour ? ` Requested colour: ${requestedColour}.` : ""}`,
   }, planFiles);
   trackFormComplete("no_quote");
   setSubmitted(true);
  } catch {
   setError("We couldn't send that just now. Please try again, or email enquiries@stonematch.co.uk.");
  } finally { setSubmitting(false); }
 }

 if (submitted) {
  return <div className="wizard-success" role="status"><span className="eyebrow dark">Enquiry received</span><h3>Thanks, {name.trim().split(" ")[0]}.</h3><p>Your note is with StoneMatch. We'll read the kitchen details and come back by email.</p><div className="success-next"><strong>What happens next?</strong><span><b>1</b> We read the postcode, material and the rough size you sent.</span><span><b>2</b> We look at suitable routes for that kind of kitchen.</span><span><b>3</b> We email you. There is nothing to pay, and no obligation to go further.</span></div></div>;
 }

 return <form className="wizard" id="no-quote-form" data-enquiry-form="no_quote" onSubmit={step === 1 ? continueContact : submit} onFocusCapture={onFormStart} onPointerDownCapture={onFormStart} noValidate>
  <ChristmasClosureNotice />
  <div className="wizard-top"><div><span>No quote yet</span><strong>{step === 1 ? "Your details" : "Your kitchen"}</strong></div></div>
  <section className="wizard-step">
   <FormProgress step={step} />
   {step === 1 ? <>
    <p className="eyebrow dark">A short note is enough</p>
    <h3>Your details first.</h3>
    <p className="wizard-copy">We'll save these so we can come back to you, then ask for the kitchen plan.</p>
    <ContactFields name={name} setName={setName} email={email} setEmail={setEmail} postcode={postcode} setPostcode={setPostcode} invalid={invalid} />
   </> : <>
    <PhoneField value={phone} onChange={setPhone} invalid={invalid.phone} />
    <p className="eyebrow dark">A short note is enough</p>
    <h3>Tell us about the kitchen.</h3>
    <p className="wizard-copy">Material and size help if you already know them. "Not sure yet" is fine. A plan or a photo is needed.</p>
    <div className="form-row">
     <label>Material interest<select value={material} onChange={(e) => setMaterial(e.target.value)}>{materials.map((option) => <option key={option}>{option}</option>)}</select></label>
     <label>Rough size<select value={size} onChange={(e) => setSize(e.target.value)}>{runs.map((option) => <option key={option}>{option}</option>)}</select></label>
    </div>
    <label>Timing<select value={timing} onChange={(e) => setTiming(e.target.value)}>{timings.map((option) => <option key={option}>{option}</option>)}</select></label>
    <LeadFileInput label="Your kitchen plan" help="A drawing, sketch with measurements or a photo of your plan is fine" files={planFiles} invalid={error === PLAN_MISSING} onFiles={(next, message) => { setPlanFiles(next); setError(message); }} />
   </>}
  </section>
  {error && <p className="wizard-error" role="alert">{error}</p>}
  <div className="wizard-actions">
   {step === 2 ? <button type="button" className="wizard-back" onClick={() => { setError(""); setStep(1); }}>Back</button> : <span />}
   <button type="submit" className="button gold" disabled={submitting}>{submitting ? "Saving…" : step === 1 ? "Continue" : "Send my kitchen details"}</button>
  </div>
  {step === 1 && <ConsentField consent={consent} setConsent={setConsent} invalid={invalid.consent} />}
  <p className="wizard-note">Free for homeowners. No obligation. If you already hold a quote, use Check my quote instead.</p>
 </form>;
}
