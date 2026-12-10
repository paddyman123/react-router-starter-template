import { KitchenDesignForm } from "../components/kitchen-design-form";
import { trackCtaClick } from "../lib/enquiry-analytics";
import { Brand } from "../components/site-shell";
import { localBusinessSchema } from "../lib/local-business";

const title = "Kitchen Design Help | StoneMatch";
const description = "Need help designing your kitchen? StoneMatch introduces homeowners to kitchen designers, mainly across the Midlands, then helps compare stone worktops once the design is ready.";

const steps: [string, string, string][] = [
 ["01", "Send a plan or photos", "A sketch, a plan, or a photo of the room as it is now, plus where you are with the design."],
 ["02", "We match you with a designer", "We introduce you to a design partner who can help. We currently work mainly across the Midlands."],
 ["03", "Then compare the worktops", "Once the design is done, StoneMatch can help you compare stone worktops for that kitchen. No obligation."],
];

const faqs: [string, string][] = [
 ["What should I send?", "A sketch, a plan, or a photo of the room as it is now. Add your postcode and where you are with the design: just starting, some ideas, a rough layout, or ready for a designer."],
 ["Do I need measurements?", "No. A rough sketch or a photo is enough to start. The designer can talk through sizes with you."],
 ["What happens next?", "We read what you send and email you about a design partner who covers your area. We currently work with kitchen designers mainly across the Midlands. If the kitchen is further away, we will say if we can help."],
 ["Do I have to buy the worktops through StoneMatch?", "No. The design introduction is the first step. If you want stone worktops later, we can help you compare them. There is no obligation."],
 ["Which areas do you cover?", "Mainly the Midlands at the moment. Send the details anyway if you are further afield, and we will tell you straight away if we can introduce a designer."],
];

const faqSchema = {
 "@context": "https://schema.org",
 "@type": "FAQPage",
 mainEntity: faqs.map(([name, text]) => ({
  "@type": "Question",
  name,
  acceptedAnswer: { "@type": "Answer", text },
 })),
};

export function meta() {
 return [
  { tagName: "link", rel: "canonical", href: "https://stonematch.co.uk/kitchen-design-help/" },
  { title },
  { name: "description", content: description },
  { property: "og:title", content: title },
  { property: "og:description", content: description },
  { property: "og:url", content: "https://stonematch.co.uk/kitchen-design-help/" },
 ];
}

export default function KitchenDesignHelp() {
 return <main className="landing">
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
  <header className="landing-header"><div className="shell landing-nav"><Brand /><a className="landing-home" href="/">Back to StoneMatch</a></div></header>

  <section className="landing-hero"><div className="shell landing-intro">
   <p className="eyebrow">Kitchen design help</p>
   <h1>Need help with your kitchen design?</h1>
   <p className="lead">Let us put you in touch with one of our design partners. We currently work with kitchen designers mainly across the Midlands.</p>
   <div className="hero-actions"><a className="button gold" href="#design-help" onClick={() => trackCtaClick("kitchen-design-help-hero", "start_design_help")}>Send my plan or photos</a></div>
   <div className="trust"><span>A sketch is enough</span><span>No obligation</span><span>Midlands designers</span></div>
  </div></section>

  <section className="section light" aria-labelledby="design-how-heading"><div className="shell">
   <p className="eyebrow dark">How it works</p>
   <h2 id="design-how-heading">Three steps.<br/><em>From a sketch to a designer.</em></h2>
   <div className="steps">{steps.map(([n, heading, copy]) => <article className="step" key={n}><span>{n}</span><h3>{heading}</h3><p>{copy}</p></article>)}</div>
  </div></section>

  <section id="design-help" className="section enquiry" aria-labelledby="design-form-heading">
   <div className="shell enquiry-head"><p className="eyebrow dark">Start here</p><h2 id="design-form-heading">Send the room <em>as it is now.</em></h2><p>A sketch, a plan, or a photo is enough. We'll read it and come back by email about a design partner.</p></div>
   <div className="shell"><KitchenDesignForm /></div>
  </section>

  <section className="section light" aria-labelledby="design-faq-heading"><div className="shell narrow">
   <p className="eyebrow dark">Questions</p>
   <h2 id="design-faq-heading">Before you <em>send it.</em></h2>
   <div className="quote-faq">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
  </div></section>

  <footer className="landing-footer"><div className="shell">
   <p>StoneMatch · <a href="mailto:enquiries@stonematch.co.uk">enquiries@stonematch.co.uk</a></p>
   <p><a href="/check-my-quote/">Check a quote you already hold</a> · <a href="/no-quote/">No quote yet</a> · <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a> · <a href="/">StoneMatch home</a></p>
   <p className="legal-note">StoneMatch is a trading name of Deakin Surfaces Limited. Registered in England and Wales. Company number 17413451.</p>
  </div></footer>
 </main>;
}
