import { LeadFileInput } from "./lead-file-input";
import { PLAN_MISSING, QUOTE_MISSING, leadFileProblem } from "../lib/lead-files";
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

export function QuoteCheckForm() {
 const onFormStart = useFormStart("check_my_quote");
 const [attribution, setAttribution] = useState<Record<string, string>>({});
 const [step, setStep] = useState<1 | 2>(1);
 const [leadToken, setLeadToken] = useState("");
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
 const [invalid, setInvalid] = useState({ name: false, email: false, phone: false, postcode: false, consent: false });
 const [submitting, setSubmitting] = useState(false);
 const [submitted, setSubmitted] = useState(false);

 useEffect(() => {
  setAttribution(getEnquiryAttribution());
  const colour = new URLSearchParams(window.location.search).get("colour")?.trim();
  if (colour) setNotes((current) => current || `Requested colour: ${colour}`);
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

 const contactPayload = () => ({ attribution, page: "check-my-quote", postcode: postcode.trim(), projectType: "Kitchen worktops", name: name.trim(), email: email.trim(), phone: phone.trim() });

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
    window.fbq?.("track", "Lead", { content_name: "StoneMatch quote check", content_category: "Existing worktop quote", has_upload: false, has_existing_quote: true });
    trackAcceptedEnquiry({ form: "check_my_quote", hasUpload: false, stage: "contact" });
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
  if (quoteFiles.length === 0) { setError(QUOTE_MISSING); return; }
  const fileProblem = leadFileProblem([...planFiles, ...quoteFiles]);
  if (fileProblem) { setError(fileProblem); return; }
  setError("");
  setSubmitting(true);
  const quoteParts = [quotedBy.trim() ? `Quoted by ${quotedBy.trim()}.` : "", price.trim() ? `Quoted price: ${price.trim()}.` : ""].filter(Boolean);
  try {
   await completeLead({ ...contactPayload(), token: leadToken, material: "Not sure yet", existingQuote: quoteParts.join(" "), notes: `Quote check from /check-my-quote/. ${notes.trim()}`.trim() }, planFiles, quoteFiles);
   trackFormComplete("check_my_quote");
   setSubmitted(true);
  } catch {
   setError("We couldn't send your quote just now. Please try again, or email it to enquiries@stonematch.co.uk.");
  } finally { setSubmitting(false); }
 }

 if (submitted) {
  return <div className="wizard-success" role="status"><span className="eyebrow dark">Quote check received</span><h3>Thanks, {name.trim().split(" ")[0]}.</h3><p>Your quote is with StoneMatch. We'll compare it like for like and come back by email with a straight answer.</p><div className="success-next"><strong>What happens next?</strong><span><b>1</b> We read who quoted you, any price you shared, and any file you attached.</span><span><b>2</b> We compare the material, specification, fabrication and fitting.</span><span><b>3</b> We email you whether the quote holds up, before you pay a deposit.</span></div><p>Free. No obligation. If your current quote is already the best deal, we'll tell you.</p></div>;
 }

 return <form className="wizard" id="quote-check-form" data-enquiry-form="check_my_quote" onSubmit={step === 1 ? continueContact : submit} onFocusCapture={onFormStart} onPointerDownCapture={onFormStart} noValidate>
  <ChristmasClosureNotice />
  <div className="wizard-top"><div><span>Quote check</span><strong>{step === 1 ? "Your details" : "Your plan and quotes"}</strong></div></div>
  <section className="wizard-step">
   <FormProgress step={step} />
   {step === 1 ? <>
    <p className="eyebrow dark">For a quote you already hold</p>
    <h3>Your details first.</h3>
    <p className="wizard-copy">We'll save these so we can come back to you, then ask for the plan and quotes.</p>
    <ContactFields name={name} setName={setName} email={email} setEmail={setEmail} postcode={postcode} setPostcode={setPostcode} invalid={invalid} />
   </> : <>
    <PhoneField value={phone} onChange={setPhone} invalid={invalid.phone} />
    <p className="eyebrow dark">For a quote you already hold</p>
    <h3>Add the plan and the quotes.</h3>
    <p className="wizard-copy">A photo or PDF is fine. Extra details help if you have them, or you can email copies to enquiries@stonematch.co.uk.</p>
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
   </>}
  </section>
  {error && <p className="wizard-error" role="alert">{error}</p>}
  <div className="wizard-actions">
   {step === 2 ? <button type="button" className="wizard-back" onClick={() => { setError(""); setStep(1); }}>Back</button> : <span />}
   <button type="submit" className="button gold" disabled={submitting}>{submitting ? "Saving…" : step === 1 ? "Continue" : "Check my quote"}</button>
  </div>
  {step === 1 && <ConsentField consent={consent} setConsent={setConsent} invalid={invalid.consent} />}
  <p className="wizard-note">Free for homeowners. No obligation. If the quote is already the best deal, we'll tell you.</p>
 </form>;
}
