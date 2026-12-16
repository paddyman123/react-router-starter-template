import { LeadFileInput } from "./lead-file-input";
import { PLAN_MISSING, QUOTE_MISSING, leadFileProblem } from "../lib/lead-files";
import { isAcceptableUkPhone } from "../lib/uk-phone";
import { trackAcceptedEnquiry, trackFormComplete, useFormStart } from "../lib/enquiry-analytics";
import { getEnquiryAttribution } from "../lib/enquiry-attribution";
import { completeLead, createPartialLead } from "../lib/lead-api";
import { ChristmasClosureNotice } from "./christmas-closure-notice";
import { ConsentField, ContactFields, FormProgress } from "./contact-fields";
import { PhoneField } from "./phone-field";
import { useEffect, useMemo, useState } from "react";

declare global {
 interface Window { fbq?: (...args: unknown[]) => void; }
}

type MatchData = { attribution?:Record<string,string>; postcode:string; projectType:string; material:string; style:string; budget:string; timescale:string; measurements:string; existingQuote:string; name:string; email:string; phone:string; bestTime:string; notes:string; };
const initialData:MatchData={postcode:"",projectType:"Kitchen worktops",material:"Not sure yet",style:"",budget:"",timescale:"",measurements:"",existingQuote:"",name:"",email:"",phone:"",bestTime:"",notes:""};
const steps=["Project","Stone","Budget","Quote"];
const UK_POSTCODE=/^(GIR ?0AA|(?:[A-Z]{1,2}\d[A-Z\d]?|[A-Z]{1,2}\d{1,2}) ?\d[A-Z]{2})$/i;
const recognisedMaterials=["Quartz","Porcelain","Granite","Marble"];

export function MatchWizard(){
 const onFormStart = useFormStart("match_wizard");
 const [step,setStep]=useState(0); const [data,setData]=useState<MatchData>(initialData); const [planFiles,setPlanFiles]=useState<File[]>([]); const [quoteFiles,setQuoteFiles]=useState<File[]>([]); const [leadToken,setLeadToken]=useState(""); const [submitted,setSubmitted]=useState(false); const [submitting,setSubmitting]=useState(false); const [consent,setConsent]=useState(false); const [error,setError]=useState(""); const [journey,setJourney]=useState("");
 const progress=useMemo(()=>((step+1)/steps.length)*100,[step]); const update=(field:keyof MatchData,value:string)=>setData(c=>({...c,[field]:value}));
 useEffect(()=>{
  const params=new URLSearchParams(window.location.search);
  const attribution=getEnquiryAttribution();
  setData(current=>({...current,attribution}));
  const material=params.get("material")||params.get("matcher");
  const colour=params.get("colour");
  const shortlist=params.get("shortlist");
  const source=params.get("source");
  if(!material&&!colour&&!shortlist)return;
  setData(current=>{
   const next={...current};
   if(material&&recognisedMaterials.includes(material)) next.material=material;
   if(colour) next.style=colour;
   if(shortlist) next.style=`Shortlisted colours: ${shortlist}`;
   const context=[source==="matcher"&&material?`Worktop Matcher result: ${material}`:"",colour?`Requested colour: ${colour}`:"",shortlist?`StoneMatch shortlist: ${shortlist}`:""] .filter(Boolean).join("\n");
   if(context) next.notes=current.notes?`${context}\n${current.notes}`:context;
   return next;
  });
  if(shortlist)setJourney("Your shortlist has been added to this enquiry.");
  else if(source==="matcher"&&material)setJourney(`Your Worktop Matcher result (${material}) has been added to this enquiry.`);
  else if(colour)setJourney(`${colour} has been added to this enquiry.`);
 },[]);
 function uploadsReady(){ if(planFiles.length===0){setError(PLAN_MISSING);return false;} if(quoteFiles.length===0){setError(QUOTE_MISSING);return false;} const problem=leadFileProblem([...planFiles,...quoteFiles]); if(problem){setError(problem);return false;} return true; }
 function next(){ if(step===0&&!isAcceptableUkPhone(data.phone)){setError("Please add a UK phone number, with the area code. Spaces are fine.");return;} if(step===0&&!data.postcode.trim()){setError("Please add the project postcode so we know where to match.");return;} setError(""); const nextStep=Math.min(step+1,steps.length-1); if(step===0) window.fbq?.("trackCustom","StoneMatchFormStart",{project_type:data.projectType,postcode:data.postcode}); window.fbq?.("trackCustom","StoneMatchFormStep",{step:nextStep+1,step_name:steps[nextStep]}); setStep(nextStep);window.requestAnimationFrame(()=>document.getElementById("match-wizard")?.scrollIntoView({behavior:"smooth",block:"start"})); }
 async function continueContact(){ if(submitting)return; if(!data.name.trim()||!data.email.includes("@")){setError("Please add your name and email so we can send our thoughts on your quote or project.");return;} if(!UK_POSTCODE.test(data.postcode.trim())){setError("Please add a valid UK postcode so we know where the kitchen is.");return;} if(!consent){setError("Please confirm that StoneMatch may use these details to deal with your enquiry.");return;} setError(""); setSubmitting(true); try{ if(!leadToken){ const created=await createPartialLead({ attribution:data.attribution||{}, page:"check-worktop-quote", postcode:data.postcode.trim(), projectType:data.projectType, name:data.name.trim(), email:data.email.trim(), phone:data.phone.trim() }); setLeadToken(created.token); trackAcceptedEnquiry({ form:"match_wizard", hasUpload:false, stage:"contact" }); } }catch{ setError("We couldn't save your details just now. Please try again, or email enquiries@stonematch.co.uk."); }finally{ setSubmitting(false);} }
 function back(){setError("");setStep(c=>Math.max(c-1,0));}
 async function submit(){
  if(submitting)return;
  if(!leadToken){setError("Please add your contact details first.");return;}
  if(!isAcceptableUkPhone(data.phone)){setError("Please add a UK phone number, with the area code. Spaces are fine.");return;}
  if(!uploadsReady())return;
  setError("");setSubmitting(true);
  try{
   await completeLead({ ...data, page:"check-worktop-quote", token:leadToken }, planFiles, quoteFiles);
   window.fbq?.("track", "Lead", { content_name: "StoneMatch enquiry", content_category: data.projectType, material:data.material, has_upload:true, has_existing_quote:Boolean(data.existingQuote.trim()) }); window.fbq?.("trackCustom","StoneMatchQualifiedSignal",{has_upload:true,has_existing_quote:Boolean(data.existingQuote.trim()),material:data.material});
   setSubmitted(true);
   trackFormComplete("match_wizard");
  }catch(e){console.error(e);setError("We couldn't send your project just now. Please try again, or email enquiries@stonematch.co.uk.");}
  finally{setSubmitting(false);}
 }
 if(submitted)return <div className="wizard-success"><span className="eyebrow dark">StoneMatch request received</span><h3>Thanks, {data.name}.</h3><p>Your details and any uploaded plans or quotations are safely with StoneMatch.</p><div className="success-next"><strong>What happens next?</strong><span><b>1</b> We review your plans, quote and project brief.</span><span><b>2</b> We compare suitable stone, specification and fabrication routes.</span><span><b>3</b> We contact you to explain the options and any potential saving.</span></div><p>No pressure and no obligation. If your current deal is already strong, we’ll tell you.</p><button className="text-link" onClick={()=>{setSubmitted(false);setStep(0);setData(initialData);setPlanFiles([]);setQuoteFiles([]);setLeadToken("");setConsent(false);setJourney("")}}>Start another enquiry →</button></div>;
 if(!leadToken) return <div id="match-wizard" className="wizard" data-enquiry-form="match_wizard" onFocusCapture={onFormStart} onPointerDownCapture={onFormStart}><ChristmasClosureNotice /><section className="wizard-step"><FormProgress step={1} /><p className="eyebrow dark">Your details first</p><h3>Where should we send our thoughts?</h3><p className="wizard-copy">We'll save these so we can come back to you, then ask for the plan and quotes.</p><ContactFields name={data.name} setName={value=>update("name",value)} email={data.email} setEmail={value=>update("email",value)} postcode={data.postcode} setPostcode={value=>update("postcode",value)} invalid={{name:false,email:false,postcode:false}} /></section>{error&&<p className="wizard-error">{error}</p>}<div className="wizard-actions"><span/><button type="button" className="button gold" onClick={continueContact} disabled={submitting}>{submitting?"Saving…":"Continue"}</button></div><ConsentField consent={consent} setConsent={setConsent} invalid={!consent&&Boolean(error)} /><p className="wizard-note">Free for homeowners. No obligation. Our aim is simple: find you a better-value route without compromising the brief.</p></div>;
 return <div id="match-wizard" className="wizard" data-enquiry-form="match_wizard" onFocusCapture={onFormStart} onPointerDownCapture={onFormStart}><ChristmasClosureNotice />{journey&&<div className="journey-note"><strong>✓ StoneMatch selection carried through</strong><span>{journey}</span></div>}<div className="wizard-top"><div><span>Step 2 of 2</span><strong>{steps[step]}</strong></div><div className="wizard-progress"><i style={{width:`${progress}%`}}/></div></div>
 {step===0&&<section className="wizard-step"><p className="eyebrow dark">Let's start with the basics</p><h3>Where is the project, and what are you working on?</h3><p className="wizard-copy">Whether you already have a quote or are starting from scratch, this helps us keep the advice relevant to your project.</p><PhoneField value={data.phone} onChange={value=>update("phone",value)} invalid={Boolean(error)&&!isAcceptableUkPhone(data.phone)} /><div className="form-row"><label>Project postcode<input value={data.postcode} onChange={e=>update("postcode",e.target.value)} placeholder="e.g. B68 8AB" autoCapitalize="characters" autoComplete="postal-code"/></label><label>Project type<select value={data.projectType} onChange={e=>update("projectType",e.target.value)}><option>Kitchen worktops</option><option>Utility room</option><option>Bathroom / vanity</option><option>Outdoor kitchen</option><option>Commercial project</option><option>Other</option></select></label></div></section>}
 {step===1&&<section className="wizard-step"><p className="eyebrow dark">Now the stone</p><h3>Do you already know what you want?</h3><p className="wizard-copy">If you know the material or colour, tell us. If not, choose “Not sure yet” and we'll work from the look and budget you have in mind.</p><label>Preferred material<select value={data.material} onChange={e=>update("material",e.target.value)}><option>Not sure yet</option><option>Quartz</option><option>Porcelain</option><option>Marble</option><option>Granite</option></select></label><label>Colour, style or inspiration<textarea rows={4} value={data.style} onChange={e=>update("style",e.target.value)} placeholder="For example: warm white with gold veining, Taj Mahal look, dark dramatic stone..."/></label></section>}
 {step===2&&<section className="wizard-step"><p className="eyebrow dark">Let's make the comparison useful</p><h3>What budget and timescale are you working to?</h3><p className="wizard-copy">This stops us suggesting options that don't fit the real brief.</p><div className="form-row"><label>Approximate budget<select value={data.budget} onChange={e=>update("budget",e.target.value)}><option value="">Choose a range</option><option>Keeping costs down</option><option>A typical kitchen</option><option>A larger project</option><option>Flexible</option><option>Not sure</option></select></label><label>When do you need it?<select value={data.timescale} onChange={e=>update("timescale",e.target.value)}><option value="">Choose timescale</option><option>ASAP</option><option>Within 2 weeks</option><option>Within 1 month</option><option>1–3 months</option><option>3+ months</option><option>Just researching</option></select></label></div></section>}
 {step===3&&<section className="wizard-step"><p className="eyebrow dark">Let's look for the saving</p><h3>Already got a worktop quote?</h3><p className="wizard-copy">Add your kitchen plan and every quote you have. A drawing, sketch or photo is fine, and a PDF of a quote is fine too.</p><label>Existing quote details<textarea rows={4} value={data.existingQuote} onChange={e=>update("existingQuote",e.target.value)} placeholder="For example: kitchen retailer quote, 20mm Calacatta-style quartz, templating and fitting included..."/></label><LeadFileInput label="Your kitchen plan" help="A drawing, sketch with measurements or a photo of your plan is fine" files={planFiles} invalid={error===PLAN_MISSING} onFiles={(next,message)=>{setPlanFiles(next);setError(message);if(next.length>0)window.fbq?.("trackCustom","StoneMatchPlanOrQuoteUpload",{file_count:next.length})}} /><LeadFileInput label="Your quote(s)" help="Upload every quote you have, a photo or PDF is fine" files={quoteFiles} invalid={error===QUOTE_MISSING} onFiles={(next,message)=>{setQuoteFiles(next);setError(message)}} /><label>Measurements or plan details<textarea rows={3} value={data.measurements} onChange={e=>update("measurements",e.target.value)} placeholder="Approximate dimensions, number of runs/islands, or tell us what plans you have available."/></label><label>Anything else we should know?<textarea rows={3} value={data.notes} onChange={e=>update("notes",e.target.value)} placeholder="Special edges, waterfall ends, splashbacks, preferred brands or anything you're unsure about..."/></label></section>}
 {error&&<p className="wizard-error">{error}</p>}<div className="wizard-actions">{step>0?<button type="button" className="wizard-back" onClick={back}>← Back</button>:<span/>}{step<steps.length-1?<button type="button" className="button gold" onClick={next}>Continue →</button>:<button type="button" className="button gold" onClick={submit} disabled={submitting}>{submitting?"Sending…":"See how much I can save →"}</button>}</div><p className="wizard-note">Free for homeowners. No obligation. Our aim is simple: find you a better-value route without compromising the brief.</p></div>;
}
