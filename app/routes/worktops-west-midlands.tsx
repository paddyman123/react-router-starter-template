import { EnquiryActions } from "../components/enquiry-actions";
import { RecentInstallations } from "../components/installations";
import { Page } from "../components/site-shell";

const canonical = "https://stonematch.co.uk/worktops-west-midlands/";
const title = "Quartz Worktops West Midlands | Birmingham & Black Country | StoneMatch";
const description = "Quartz and porcelain worktops across the West Midlands, including Birmingham, Solihull, Wolverhampton and Dudley. Send the kitchen plan and postcode for a matched quote.";

const faqs: [string, string][] = [
 ["Do you cover quartz worktops across the West Midlands?", "Yes. This page is the regional overview for quartz and porcelain worktops. Birmingham, Solihull and Sutton Coldfield have one page. Wolverhampton, Dudley and the Black Country have another. Send the postcode with the plan."],
 ["Which West Midlands towns have their own page?", "Birmingham, Solihull and Sutton Coldfield have one page. Wolverhampton, Dudley and the Black Country have another. Worcester, Warwickshire, Shropshire and Staffordshire are separate pages, linked from the areas we cover."],
 ["Is the West Midlands page enough on its own?", "It explains the region. If you know the town, the town page is the better place to start, because the access and the neighbouring areas are written for that place."],
 ["What do I send?", "The kitchen plan and the postcode. A quote you already hold can come with it. If you have no plan, use kitchen design help."],
 ["How does the work happen?", "StoneMatch matches the plan to a fabricator who covers the postcode. If you accept the quote, the deposit on it is taken and the worktops are laser-templated once the units are fixed, then fabricated and fitted."],
];

const faqSchema = {
 "@context": "https://schema.org",
 "@type": "FAQPage",
 mainEntity: faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
};

const places: [string, string, string][] = [
 ["Birmingham", "/worktops-birmingham/", "Birmingham, Solihull and Sutton Coldfield."],
 ["Black Country", "/worktops-wolverhampton-dudley/", "Wolverhampton, Dudley, and nearby towns such as West Bromwich, Walsall and Stourbridge."],
 ["Worcestershire", "/worktops-worcester/", "Worcester, Kidderminster and the county, with Hereford mentioned there."],
 ["Warwickshire", "/worktops-leamington-warwickshire/", "Royal Leamington Spa, Warwick, Kenilworth and Stratford-upon-Avon."],
 ["Staffordshire", "/worktops-stafford-stoke/", "Stafford, Stoke-on-Trent, Lichfield and Cannock."],
 ["Shropshire", "/worktops-telford-shrewsbury/", "Telford, Shrewsbury, Oswestry and Bridgnorth."],
 ["All areas", "/areas-we-cover/", "The full list, including Oxford, Bristol, Leicester and Nottingham."],
];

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

export default function WestMidlands() {
 return <Page>
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://stonematch.co.uk/" }, { "@type": "ListItem", position: 2, name: "Areas we cover", item: "https://stonematch.co.uk/areas-we-cover/" }, { "@type": "ListItem", position: 3, name: "West Midlands", item: canonical }] }) }} />
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
  <section className="page-hero"><div className="shell narrow">
   <p className="eyebrow">StoneMatch · West Midlands</p>
   <h1>Quartz worktops in the West Midlands.</h1>
   <p className="lead">Birmingham, Solihull, Sutton Coldfield, Wolverhampton and Dudley are all in this region, and they have their own pages. This one is the West Midlands overview: quartz, porcelain, kitchen worktops, and how a plan becomes a fitted job.</p>
   <EnquiryActions location="worktops-west-midlands" tone="dark" quoteHref="/check-my-quote/" noQuoteHref="/no-quote/" />
  </div></section>
  <section className="section light"><div className="shell">
   <p className="eyebrow dark">Start with the town</p>
   <h2>The West Midlands,<br/><em>then the page that fits.</em></h2>
   <div className="material-choices">{places.map(([name, href, copy]) => <a className="material-choice" href={href} key={href}><strong>{name}</strong><span>{copy}</span><small>Read the page →</small></a>)}</div>
  </div></section>
  <section className="section cream-band"><div className="shell">
   <p className="eyebrow dark">Quartz and porcelain</p>
   <h2>Choose the surface.<br/><em>Then match the fabricator.</em></h2>
   <div className="guide-steps">
    <article><span>Quartz</span><h3>Colour you can repeat</h3><p>A practical indoor worktop for a West Midlands kitchen that wants one colour across the tops and splashback, without a sealing routine. Thickness and edge still have to suit the units.</p></article>
    <article><span>Porcelain</span><h3>Heat and a slimmer edge</h3><p>Compare porcelain when the hob, a slim profile, or a built-up island is the reason for the material. It is fabricated differently from quartz.</p></article>
   </div>
   <p className="guide-further"><a href="/guides/quartz-vs-porcelain-worktops/">Quartz vs porcelain</a> · <a href="/guides/quartz-vs-granite-worktops/">Quartz vs granite</a> · <a href="/guides/20mm-vs-30mm-quartz-worktops/">20mm vs 30mm quartz</a> · <a href="/guides/worktop-edge-profiles/">Edge profiles</a> · <a href="/guides/how-to-compare-worktop-quotes/">Compare worktop quotes</a> · <a href="/guides/how-much-do-quartz-worktops-cost/">What changes a quartz quote</a></p>
  </div></section>
  <section className="section light"><div className="shell narrow">
   <p className="eyebrow dark">Questions</p>
   <h2>The region, in short.</h2>
   <div className="quote-faq">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
  </div></section>
  <RecentInstallations areaSlug="worktops-west-midlands" />
  <section className="section dark-section"><div className="shell split">
   <div><p className="eyebrow">Next</p><h2>Send the plan<br/><em>and the postcode.</em></h2></div>
   <div className="reason-copy">
    <p>We match the kitchen to a fabricator who covers that postcode. Templating waits until the units are fixed and you have accepted a quote.</p>
    <EnquiryActions location="worktops-west-midlands-close" tone="dark" quoteHref="/check-my-quote/" noQuoteHref="/no-quote/" />
    <p><a className="text-link" href="/kitchen-design-help/">No kitchen plan yet? Get help with the design first.</a></p>
    <p><a className="text-link" href="/areas-we-cover/">All areas we cover</a></p>
   </div>
  </div></section>
 </Page>;
}
