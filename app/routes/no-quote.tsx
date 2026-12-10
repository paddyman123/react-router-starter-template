import { NoQuoteForm } from "../components/no-quote-form";
import { Brand } from "../components/site-shell";
import { localBusinessSchema } from "../lib/local-business";

const title = "No Quote Yet? Tell Us About the Kitchen | StoneMatch";
const description = "No worktop quote yet? Send StoneMatch the postcode, the material you have in mind and a rough size. We'll come back by email. No obligation.";

export function meta() {
 return [
  { tagName: "link", rel: "canonical", href: "https://stonematch.co.uk/no-quote/" },
  { title },
  { name: "description", content: description },
  { property: "og:title", content: title },
  { property: "og:description", content: description },
  { property: "og:url", content: "https://stonematch.co.uk/no-quote/" },
 ];
}

export default function NoQuote() {
 return <main className="landing">
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
  <header className="landing-header"><div className="shell landing-nav"><Brand /><a className="landing-home" href="/">Back to StoneMatch</a></div></header>

  <section className="landing-hero"><div className="shell landing-intro">
   <p className="eyebrow">No quote yet</p>
   <h1>No quote yet?<br/><em>Tell us about the kitchen.</em></h1>
   <p className="lead">A short note is enough. Postcode, the material you have in mind, and a rough sense of the size. We'll reply by email.</p>
   <div className="hero-actions equal"><a className="button gold" href="#no-quote">Tell us about the kitchen</a><a className="button gold" href="/check-my-quote/">Check my quote</a></div>
   <div className="trust"><span>Free</span><span>No obligation</span><span>No deposit</span></div>
  </div></section>

  <section id="no-quote" className="section enquiry" aria-labelledby="no-quote-heading">
   <div className="shell enquiry-head"><p className="eyebrow dark">Without a quote</p><h2 id="no-quote-heading">Start from <em>the kitchen you have.</em></h2><p>Name, email and the project postcode are enough. Material, size and timing help if you already know them. Already holding a quote? <a href="/check-my-quote/">Check my quote</a> is the page for that.</p></div>
   <div className="shell"><NoQuoteForm /></div>
  </section>

  <footer className="landing-footer"><div className="shell">
   <p>StoneMatch · <a href="mailto:enquiries@stonematch.co.uk">enquiries@stonematch.co.uk</a></p>
   <p><a href="/kitchen-design-help/">Kitchen design help</a> · <a href="/check-my-quote/">Check a quote you already hold</a> · <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a> · <a href="/">StoneMatch home</a></p>
   <p className="legal-note">StoneMatch is a trading name of Deakin Surfaces Limited. Registered in England and Wales. Company number 17413451.</p>
  </div></footer>
 </main>;
}
