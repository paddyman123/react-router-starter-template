import { GuideMetadata } from "../components/guide-metadata";
import { GuideNavigation } from "../components/guide-navigation";
import { EnquiryActions } from "../components/enquiry-actions";
import { Page } from "../components/site-shell";

const canonical = "https://stonematch.co.uk/guides/quartz-vs-porcelain-worktops/";
const title = "Quartz vs Porcelain Worktops: Which Should You Choose? | StoneMatch";
const description = "Compare quartz and porcelain worktops: heat, stains, edges, seams, chipping and UV. See which suits a UK kitchen, including outdoor use.";

const rows: [string, string, string][] = [
 ["Appearance and consistency", "A wide choice of colours and marble-style patterns, made to be more consistent from piece to piece. Check the current batch against the sample.", "Large-format surfaces with stone, concrete and marble looks. The pattern is printed or through-body depending on the product, so confirm how that range behaves at a join."],
 ["Heat resistance", "Resin in the surface can mark under a very hot pan. A trivet is the sensible habit, and the brand's care note is the rule for that product.", "Fired at a high temperature, so it is usually the calmer choice beside a busy hob. Still follow that product's care note, and do not treat the top as a pan rest if the maker says not to."],
 ["Stain and scratch resistance", "Non-porous, so everyday spills usually wipe off. It stands up to normal kitchen use, but knives and abrasive pads can still mark it.", "Low absorption, so spills are less likely to soak in. It is a hard surface, not a chopping board, and a scourer can dull the finish."],
 ["Maintenance and sealing", "No sealing routine. Mild cleaning and the manufacturer's note are enough for most kitchens.", "Does not need sealing in the way many natural stones do. Use the cleaner recommended for that finish, especially on a textured surface."],
 ["Durability and chipping", "A solid everyday worktop. Chips, when they happen, are usually at an edge, a corner or a cut-out after a hard knock.", "Strong across the face of the slab. Slim edges, corners and cut-outs are the places to protect. A well-supported edge and careful fitting matter as much as the material."],
 ["Thickness and edge profiles", "Usually 20mm or 30mm, with polished edges such as a double bevel, bullnose or ogee. The thickness changes how those edges look.", "Often slimmer than quartz. It can stay slim, or a mitred build-up can make the front look thicker. A quartz-style edge is not always the right edge for porcelain."],
 ["Seams", "Joins are normal on a run of worktop. The pattern is relatively predictable, but vein direction still needs a layout, not a guess.", "Large slabs can mean fewer joins, but the piece still has to fit the slab size. Ask where the seams will fall before fabrication."],
 ["Best-fit kitchens", "A practical all-rounder when you want a familiar thickness, lots of colour choice and simple day-to-day care.", "A strong choice for a slim modern kitchen, a statement island, a full-height splashback, or a hob run where heat resistance is the priority."],
 ["UV and outdoor use", "An indoor worktop. Sunlight is not what the resin is made for, unless that manufacturer explicitly says the product can go outside.", "Many porcelain surfaces are made to cope with UV, so they are often considered for outdoor kitchens. Check the exact product. A slab chosen for an indoor kitchen is not automatically rated for outside."],
];

const faqs: [string, string][] = [
 ["Is porcelain more heat resistant than quartz?", "Usually, yes. Porcelain is fired, and quartz contains resin that can mark under a very hot pan. Follow the care guidance for the exact product either way, and use protection when the maker asks you to."],
 ["Can porcelain worktops be used outdoors?", "Many porcelain surfaces are suitable for UV and outdoor use. Confirm that rating on the product you are buying. Quartz is normally an indoor worktop because of the resin."],
 ["Do porcelain worktops chip more than quartz?", "Chips on porcelain tend to show at exposed edges, corners and cut-outs, especially on a slim edge. Quartz can chip in those same places if it is knocked. The edge design, the support and the fitting all change the risk. A chip does not mean the rest of the worktop has failed."],
 ["Which has fewer seams?", "Porcelain is often made in large formats, which can reduce the number of joins. It does not remove them. Both materials need a layout that respects slab size, sinks, hobs and the way the pattern meets."],
 ["What should I compare on the quote?", "The named product, thickness or build-up, edge, cut-outs, splashback, slab count, and whether templating and fitting are included. A quartz quote and a porcelain quote are only comparable when those details match."],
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

export default function QuartzVsPorcelain() {
 return <Page>
  <GuideMetadata title="Quartz vs Porcelain Worktops: Which Should You Choose?" canonical={canonical} />
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
  <section className="page-hero"><div className="shell narrow">
   <p className="eyebrow">StoneMatch comparison</p>
   <h1>Quartz vs porcelain worktops.<br/><em>Which should you choose?</em></h1>
   <p className="lead">Both are engineered surfaces, and both can look like stone. They are not the same job. Quartz is the familiar 20mm or 30mm worktop. Porcelain is often slimmer, more tolerant of heat, and sometimes suitable outside. The right one depends on the kitchen, not on a trend.</p>
   <EnquiryActions location="quartz-vs-porcelain" tone="dark" quoteHref="/check-my-quote/" noQuoteHref="/no-quote/" />
  </div></section>
  <section className="section light"><div className="shell">
   <p className="eyebrow dark">Side by side</p>
   <h2>The trade-offs that matter<br/><em>in a real kitchen.</em></h2>
   <div className="compare-wrap"><table className="compare-table">
    <caption>Quartz and porcelain compared for a domestic kitchen, including UV and outdoor use. Always check the exact product.</caption>
    <thead><tr><th scope="col">What to compare</th><th scope="col">Quartz</th><th scope="col">Porcelain</th></tr></thead>
    <tbody>{rows.map(([topic, quartz, porcelain]) => <tr key={topic}><th scope="row">{topic}</th><td data-label="Quartz">{quartz}</td><td data-label="Porcelain">{porcelain}</td></tr>)}</tbody>
   </table></div>
  </div></section>
  <section className="section cream-band"><div className="shell">
   <p className="eyebrow dark">Which should you choose?</p>
   <h2>Decide from how you<br/><em>actually use the kitchen.</em></h2>
   <div className="guide-steps">
    <article><span>Choose quartz if</span><h3>You want a straightforward indoor worktop</h3><p>You like a conventional thickness, a wide colour choice and simple cleaning. You will use trivets near the hob, and you are not planning an outdoor kitchen.</p></article>
    <article><span>Choose porcelain if</span><h3>Heat, a slim edge or the outdoors matter</h3><p>You cook with high heat, you want a slim top or a built-up island, or the worktop may see sunlight. Confirm the product is rated for that use, and plan the edge with someone who fabricates porcelain.</p></article>
   </div>
   <p className="guide-further">Read <a href="/guides/porcelain-worktops-pros-cons/">porcelain worktop pros and cons</a>, <a href="/guides/worktop-edge-profiles/">worktop edge profiles</a> and <a href="/guides/20mm-vs-30mm-quartz-worktops/">quartz worktop thickness</a>. For what moves a quote, see <a href="/guides/how-much-do-quartz-worktops-cost/">what affects a quartz worktop quote</a>. Porcelain moves for the same reasons: range, slab size, edge, cut-outs, templating and fitting.</p>
  </div></section>
  <section className="section light"><div className="shell narrow">
   <p className="eyebrow dark">Questions</p>
   <h2>Before you choose<br/><em>quartz or porcelain.</em></h2>
   <div className="quote-faq">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
  </div></section>
  <section className="section dark-section"><div className="shell split">
   <div><p className="eyebrow">Compare it on your kitchen</p><h2>Send the plan,<br/><em>or the quote you hold.</em></h2></div>
   <div className="reason-copy">
    <p>Tell us which surface you are considering. We compare the specification of the whole job, including edge, cut-outs, templating and fitting. If you do not have a quote yet, start with the kitchen itself.</p>
    <EnquiryActions location="quartz-vs-porcelain-close" tone="dark" quoteHref="/check-my-quote/" noQuoteHref="/no-quote/" />
    <p><a className="text-link" href="/kitchen-design-help/">No kitchen plan yet? Get help with the design first.</a></p>
    <p><a className="text-link" href="/materials/quartz/">Explore quartz</a> · <a className="text-link" href="/materials/porcelain/">Explore porcelain</a> · <a className="text-link" href="/guides/quartz-vs-granite-worktops/">Quartz vs granite</a></p>
   </div>
  </div></section>
  <GuideNavigation />
 </Page>;
}
