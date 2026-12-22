import { trackAcceptedEnquiry, trackFormComplete, trackGoogleAdsLeadConversion, useFormStart } from "../lib/enquiry-analytics";
import { getEnquiryAttribution } from "../lib/enquiry-attribution";
import { completeLead, createPartialLead } from "../lib/lead-api";
import { LeadFileInput } from "./lead-file-input";
import { leadFileProblem } from "../lib/lead-files";
import { ChristmasClosureNotice } from "./christmas-closure-notice";
import { ConsentField, ContactFields, FormProgress } from "./contact-fields";
import { PhoneField } from "./phone-field";
import { isAcceptableUkPhone } from "../lib/uk-phone";
import { useEffect, useState, type FormEvent } from "react";

declare global {
 interface Window { fbq?: (...args: unknown[]) => void; }
}

const UK_POSTCODE = /^(GIR ?0AA|(?:[A-Z]{1,2}\d[A-Z\d]?|[A-Z]{1,2}\d{1,2}) ?\d[A-Z]{2})$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const stages = ["Just starting", "Have some ideas", "Have a rough layout", "Ready for design"];
const PLAN_MISSING = "Please add a sketch, plan or a photo of the room.";

export function KitchenDesignForm() {
 const onFormStart = useFormStart("kitchen_design_help");
 const [attribution, setAttribution] = useState<Record<string, string>>({});
 const [step, setStep] = useState<1 | 2>(1);
 const [leadToken, setLeadToken] = useState("");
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

 function contactInvalid() {
  return { name: !name.trim(), email: !EMAIL.test(email.trim()), phone: false, postcode: !UK_POSTCODE.test(postcode.trim()), consent: !consent };
 }
 function contactError(next: ReturnType<typeof contactInvalid>) {
  if (next.name || next.email) return "Please add your name and a valid email address.";
  if (next.postcode) return "Please add a valid UK postcode so we know where the kitchen is.";
  if (next.consent) return "Please confirm that StoneMatch may use these details to deal with your enquiry.";
  return "";
 }
 const contactPayload = () => ({ attribution, page: "kitchen-design-help", postcode: postcode.trim(), projectType: "Kitchen design help", name: name.trim(), email: email.trim(), phone: phone.trim() });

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
    window.fbq?.("track", "Lead", { content_name: "StoneMatch kitchen design help", content_category: "Kitchen design", has_upload: false, has_existing_quote: false });
    trackAcceptedEnquiry({ form: "kitchen_design_help", hasUpload: false, stage: "contact" });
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
    projectStage: stage,
    notes: `Kitchen design help. Stage: ${stage}. ${notes.trim()}`.trim(),
   }, planFiles);
   trackFormComplete("kitchen_design_help");
   setSubmitted(true);
  } catch {
   setError("We couldn't send that just now. Please try again, or email enquiries@stonematch.co.uk.");
  } finally { setSubmitting(false); }
 }

 if (submitted) {
  return <div className="wizard-success" role="status"><span className="eyebrow dark">Design help received</span><h3>Thanks, {name.trim().split(" ")[0]}.</h3><p>We've got your details and your plan or photos. We'll read them and come back by email about a design partner.</p><div className="success-next"><strong>What happens next?</strong><span><b>1</b> We read what you sent and where the kitchen is.</span><span><b>2</b> We introduce you to a design partner who can help, mainly across the Midlands.</span><span><b>3</b> When the design is ready, we can help you compare stone worktops. No obligation.</span></div></div>;
 }

 return <form className="wizard" id="kitchen-design-form" data-enquiry-form="kitchen_design_help" onSubmit={step === 1 ? continueContact : submit} onFocusCapture={onFormStart} onPointerDownCapture={onFormStart} noValidate>
  <ChristmasClosureNotice variant="design" />
  <div className="wizard-top"><div><span>Design help</span><strong>{step === 1 ? "Your details" : "Your kitchen"}</strong></div></div>
  <section className="wizard-step">
   <FormProgress step={step} />
   {step === 1 ? <>
    <p className="eyebrow dark">A sketch is enough</p>
    <h3>Your details first.</h3>
    <p className="wizard-copy">We'll save these so we can come back to you, then ask for a plan or a photo of the room.</p>
    <ContactFields name={name} setName={setName} email={email} setEmail={setEmail} postcode={postcode} setPostcode={setPostcode} invalid={invalid} />
   </> : <>
    <PhoneField value={phone} onChange={setPhone} invalid={invalid.phone} help="So your design partner can arrange a free measure" />
    <p className="eyebrow dark">A sketch is enough</p>
    <h3>Tell us where you are with the design.</h3>
    <p className="wizard-copy">A sketch, a plan, or a photo of the room. We'll use them to introduce you to a design partner.</p>
    <label>Where are you with the design?<select value={stage} onChange={(e) => setStage(e.target.value)}>{stages.map((option) => <option key={option}>{option}</option>)}</select></label>
    <label><span>Notes <small>(optional)</small></span><textarea rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="The room, the style you like, or anything a designer should know." /></label>
    <LeadFileInput label="Your plan or photos" help="A sketch, plan or a photo of the room as it is now is fine" files={planFiles} invalid={error === PLAN_MISSING} onFiles={(next, message) => { setPlanFiles(next); setError(message); }} />
   </>}
  </section>
  {error && <p className="wizard-error" role="alert">{error}</p>}
  <div className="wizard-actions">
   {step === 2 ? <button type="button" className="wizard-back" onClick={() => { setError(""); setStep(1); }}>Back</button> : <span />}
   <button type="submit" className="button gold" disabled={submitting}>{submitting ? "Saving…" : step === 1 ? "Continue" : "Send my design details"}</button>
  </div>
  {step === 1 && <ConsentField consent={consent} setConsent={setConsent} invalid={invalid.consent} />}
  <p className="wizard-note">Free to send. No obligation. We currently work with kitchen designers mainly across the Midlands.</p>
 </form>;
}
