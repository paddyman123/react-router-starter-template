import { EnquiryActions } from "../components/enquiry-actions";
import { Page } from "../components/site-shell";
import { coverageAreas } from "../data/coverage-areas";
import { breadcrumbList, jsonLd } from "../lib/page-meta";

const canonical = "https://stonematch.co.uk/areas-we-cover/";
const title = "Worktop Areas We Cover | StoneMatch";
const description = "StoneMatch matches quartz and porcelain worktops to fabricators across the Midlands, and out to Oxford, Bristol, Leicester and Nottingham. Send your postcode with the plan.";

const faqs: [string, string][] = [
 ["How do I know if my town is covered?", "Find the nearest page, then send the postcode with the plan. If the town is not named, we will say whether a fabricator covers it. Hereford, Northampton and Swindon do not have their own pages. They are listed with the nearest areas."],
 ["What do I send?", "A kitchen plan, or a quote you already hold, and the postcode. Photos of the room help with access. If you have no plan, start with kitchen design help."],
 ["Do you cover the whole of the West Midlands from one page?", "The West Midlands page is the overview. Birmingham, Solihull and Sutton Coldfield have a page, and Wolverhampton, Dudley and the Black Country have another. Use the town page when you know it."],
 ["Is there a charge to send the plan?", "Sending the plan is how the match starts. Any deposit is the one agreed later, on a quote you accept, before templating."],
];

const faqSchema = {
 "@context": "https://schema.org",
 "@type": "FAQPage",
 mainEntity: faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
};

export function meta() {
 return [
  { tagName: "link", rel: "canonical", href: canonical },
  { title },
  { name: "description", content: description },
  { property: "og:title", content: title },
  { property: "og:description", content: description },
  { property: "og:url", content: canonical },
 ];
}

export default function AreasWeCover() {
 return <Page>
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbList([{ name: "Home", item: "https://stonematch.co.uk/" }, { name: "Areas we cover", item: canonical }])) }} />
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
  <section className="page-hero"><div className="shell narrow">
   <p className="eyebrow">StoneMatch · Coverage</p>
   <h1>Areas we cover.<br/><em>Send the postcode with the plan.</em></h1>
   <p className="lead">StoneMatch matches kitchen worktops to fabricators who work in these areas. The list follows the towns on the fabricator map, grouped so a Birmingham kitchen and a Bristol kitchen are not the same page.</p>
   <EnquiryActions location="areas-we-cover" tone="dark" quoteHref="/check-my-quote/" noQuoteHref="/no-quote/" />
  </div></section>
  <section className="section light"><div className="shell">
   <p className="eyebrow dark">Towns and cities</p>
   <h2>Choose the area<br/><em>the kitchen is in.</em></h2>
   <div className="material-choices">
    <a className="material-choice dark" href="/worktops-west-midlands/"><strong>West Midlands</strong><span>Quartz worktops across the region, with links to Birmingham and the Black Country.</span><small>Read the page →</small></a>
    {coverageAreas.map((area) => <a className="material-choice" href={`/${area.slug}/`} key={area.slug}><strong>{area.slug === "worktops-bristol" ? "Bristol, Nailsea and Bath" : area.slug === "worktops-cheltenham-gloucester" ? "Cheltenham, Gloucester and Gloucestershire" : area.name}</strong><span>{area.short}</span><small>Read the page →</small></a>)}
   </div>
  </div></section>
  <section className="section cream-band"><div className="shell narrow">
   <p className="eyebrow dark">Nearby, without a separate page</p>
   <h2>Hereford, Northampton and Swindon.</h2>
   <div className="guide-prose">
    <p>Hereford is next to Worcestershire and Gloucestershire. Use the <a href="/worktops-worcester/">Worcester</a> or <a href="/worktops-cheltenham-gloucester/">Cheltenham and Gloucester</a> page, and put Hereford on the form.</p>
    <p>Northampton sits by Warwickshire and Leicestershire. Start from <a href="/worktops-leamington-warwickshire/">Leamington and Warwickshire</a> or <a href="/worktops-leicester/">Leicester</a>.</p>
    <p>Swindon sits between Oxford, the Cotswolds and Bristol. The <a href="/worktops-oxford/">Oxford</a>, <a href="/worktops-cheltenham-gloucester/">Cheltenham and Gloucester</a> and <a href="/worktops-bristol/">Bristol</a> pages all say so. The postcode is what we check.</p>
    <p>Birmingham, Wolverhampton, Worcester, Warwickshire, Staffordshire, Shropshire, Leicester, Nottingham, Derby and Oxford each have a page on the grid above. Use the town page when you know it. The <a href="/worktops-west-midlands/">West Midlands</a> page is the regional overview.</p>
   </div>
  </div></section>
  <section className="section light"><div className="shell narrow">
   <p className="eyebrow dark">Questions</p>
   <h2>Before you pick a page.</h2>
   <div className="quote-faq">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
  </div></section>
  <section className="section dark-section"><div className="shell split">
   <div><p className="eyebrow">The plan</p><h2>Send it with<br/><em>the postcode.</em></h2></div>
   <div className="reason-copy">
    <p>Quartz and porcelain can both be matched from the same drawing. If the design is only a sketch, that can go to design help first.</p>
    <EnquiryActions location="areas-we-cover-close" tone="dark" quoteHref="/check-my-quote/" noQuoteHref="/no-quote/" />
    <p><a className="text-link" href="/kitchen-design-help/">No kitchen plan yet? Get help with the design first.</a></p>
    <p><a className="text-link" href="/guides/quartz-vs-porcelain-worktops/">Quartz vs porcelain</a> · <a className="text-link" href="/guides/worktop-edge-profiles/">Edge profiles</a> · <a className="text-link" href="/guides/kitchen-worktop-templating/">Templating</a></p>
   </div>
  </div></section>
 </Page>;
}
