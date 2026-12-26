import { EnquiryActions } from "./enquiry-actions";
import { RecentInstallations } from "./installations";
import { Page } from "./site-shell";
import type { CoverageArea } from "../data/coverage-areas";

const steps: [string, string, string][] = [
 ["01", "Send the kitchen plan", "The plan, or the quote you already hold, plus the postcode. A sketch is enough if the design is not drawn yet."],
 ["02", "A matched quotation", "StoneMatch matches the job to a fabricator who covers that area. The quote is for the worktops on your plan, not a rate for a county."],
 ["03", "Deposit and templating", "When you accept the quote, the deposit agreed on it is taken. The fabricator laser-templates the worktops once the kitchen units are fixed."],
 ["04", "Fabrication and fitting", "The pieces are cut from that template and fitted. Joints, cut-outs and the edge are the ones on the quote you accepted."],
];

export function areaMeta(area: CoverageArea) {
 const url = `https://stonematch.co.uk/${area.slug}/`;
 return [
  { tagName: "link", rel: "canonical", href: url },
  { title: area.title },
  { name: "description", content: area.description },
  { property: "og:title", content: area.title },
  { property: "og:description", content: area.description },
  { property: "og:url", content: url },
 ];
}

export function AreaPage({ area }: { area: CoverageArea }) {
 const url = `https://stonematch.co.uk/${area.slug}/`;
 const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
   { "@type": "ListItem", position: 1, name: "Home", item: "https://stonematch.co.uk/" },
   { "@type": "ListItem", position: 2, name: "Areas we cover", item: "https://stonematch.co.uk/areas-we-cover/" },
   { "@type": "ListItem", position: 3, name: area.name, item: url },
  ],
 };
 const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: area.faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
 };
 return <Page>
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
  <section className="page-hero"><div className="shell narrow">
   <p className="eyebrow">StoneMatch · {area.name}</p>
   <h1>{area.h1}</h1>
   <p className="lead">{area.lead}</p>
   <EnquiryActions location={area.slug} tone="dark" quoteHref="/check-my-quote/" noQuoteHref="/no-quote/" />
  </div></section>
  <section className="section light"><div className="shell narrow">
   <p className="eyebrow dark">Where this page applies</p>
   <h2>Towns on this match.</h2>
   <div className="guide-prose"><p>{area.place}</p><p>{area.towns}</p><p>{area.making}</p></div>
  </div></section>
  <section className="section cream-band"><div className="shell">
   <p className="eyebrow dark">Quartz and porcelain</p>
   <h2>Two surfaces.<br/><em>One kitchen plan.</em></h2>
   <div className="guide-steps">
    <article><span>Quartz</span><h3>A consistent indoor worktop</h3><p>{area.quartz}</p></article>
    <article><span>Porcelain</span><h3>Heat, slim edges, large format</h3><p>{area.porcelain}</p></article>
   </div>
   <p className="guide-further"><a href="/materials/quartz/">Quartz worktops</a>, <a href="/materials/porcelain/">porcelain worktops</a>, <a href="/materials/granite/">granite worktops</a> and <a href="/materials/marble/">marble worktops</a>. Then read <a href="/guides/quartz-vs-porcelain-worktops/">quartz vs porcelain</a>, <a href="/guides/quartz-vs-granite-worktops/">quartz vs granite</a>, <a href="/guides/20mm-vs-30mm-quartz-worktops/">quartz thickness</a>, <a href="/guides/worktop-edge-profiles/">edge profiles</a>, <a href="/guides/kitchen-worktop-templating/">templating</a> and <a href="/guides/how-to-compare-worktop-quotes/">how to compare worktop quotes</a>. <a href="/guides/how-much-do-quartz-worktops-cost/">What changes a quartz quote</a> is the same list a porcelain quote should answer: thickness, edge, cut-outs, templating and fitting.</p>
  </div></section>
  <section className="section light"><div className="shell">
   <p className="eyebrow dark">How StoneMatch works here</p>
   <h2>From the plan to the fit.</h2>
   <div className="steps">{steps.map(([n, heading, copy]) => <article className="step" key={n}><span>{n}</span><h3>{heading}</h3><p>{copy}</p></article>)}</div>
  </div></section>
  <section className="section cream-band"><div className="shell narrow">
   <p className="eyebrow dark">Questions</p>
   <h2>Before you send the {area.name} kitchen.</h2>
   <div className="quote-faq">{area.faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
  </div></section>
  <RecentInstallations areaSlug={area.slug} surface="light" />
  <section className="section dark-section"><div className="shell split">
   <div><p className="eyebrow">Your kitchen</p><h2>Send the plan,<br/><em>or the quote you hold.</em></h2></div>
   <div className="reason-copy">
    <p>Include the postcode. If you do not have a quote yet, the plan is enough to start. If you do not have a plan yet, a sketch can go to design help first.</p>
    <EnquiryActions location={`${area.slug}-close`} tone="dark" quoteHref="/check-my-quote/" noQuoteHref="/no-quote/" />
    <p><a className="text-link" href="/kitchen-design-help/">No kitchen plan yet? Get help with the design first.</a></p>
    <p><a className="text-link" href="/areas-we-cover/">All areas we cover</a>{area.slug === "worktops-bristol" || area.slug === "worktops-oxford" || area.slug === "worktops-cheltenham-gloucester" || area.slug === "worktops-leicester" || area.slug === "worktops-nottingham-derby" ? null : <> · <a className="text-link" href="/worktops-west-midlands/">West Midlands</a></>}</p>
   </div>
  </div></section>
  <section className="section light"><div className="shell">
   <p className="eyebrow dark">Nearby</p>
   <h2>The next pages.</h2>
   <div className="material-choices">{area.neighbours.map(([label, href]) => <a className="material-choice" href={href} key={href}><strong>{label}</strong><small>Read the area page →</small></a>)}</div>
  </div></section>
 </Page>;
}
