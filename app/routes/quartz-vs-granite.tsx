import { GuideMetadata } from "../components/guide-metadata";
import { GuideNavigation } from "../components/guide-navigation";
import { EnquiryActions } from "../components/enquiry-actions";
import { Page } from "../components/site-shell";

const canonical = "https://stonematch.co.uk/guides/quartz-vs-granite-worktops/";
const title = "Quartz vs Granite Worktops: Which Should You Choose? | StoneMatch";
const description = "Compare quartz and granite worktops for a UK kitchen: appearance, heat, stains, sealing, edges, seams and which surface suits how you cook.";

const rows: [string, string, string][] = [
 ["Appearance and consistency", "Engineered, so a chosen colour is more predictable from one piece to the next. Batches can still differ slightly, so check the current slab or sample.", "A natural stone. Mineral movement, crystals and colour change from slab to slab. A sample is a guide, not a promise of the finished top."],
 ["Heat resistance", "The resin in quartz can mark if a very hot pan is left on it. Use a trivet and follow the care note for that brand.", "Granite generally copes with pan heat better than quartz. A sudden jump from very hot to very cold can still stress the stone."],
 ["Stain and scratch resistance", "Non-porous, so everyday spills usually wipe away. It resists scratches in normal use, but it is not a chopping board and it is not immune to marks.", "A hard natural stone. Staining depends on the granite and whether it has been sealed. It can still scratch or mark if you cut directly on it."],
 ["Maintenance and sealing", "Does not need the sealing routine many granites do. Clean with a mild cleaner and follow the manufacturer's note for that finish.", "Some polished granites are sealed and may need sealing again. Ask about the exact stone and finish rather than assuming every granite is the same."],
 ["Durability and chipping", "A practical family surface. Edges, corners and cut-outs are where a hard knock is most likely to chip the piece.", "Hard-wearing in daily use. Edges and cut-outs can still chip if they are knocked, so the edge profile and the support underneath matter."],
 ["Thickness and edge profiles", "Commonly 20mm or 30mm, with familiar polished edges such as a double bevel, bullnose or ogee. Choose thickness and edge together.", "Also commonly 20mm or 30mm, with polished, honed or leathered finishes on selected stones. The edge has to suit that slab, not just a picture."],
 ["Seams", "A large kitchen still needs joins. The pattern is more repeatable than granite, but vein direction and join positions still need planning.", "Joins have to follow the actual slabs. Strong movement can make a seam more obvious if the two pieces are not chosen and laid out together."],
 ["Best-fit kitchens", "A good fit when you want one colour to run through the kitchen and you want straightforward everyday care.", "A good fit when you want a one-off natural slab and you are happy to view and reserve that exact piece."],
 ["UV and outdoor use", "Made for indoor kitchens. Prolonged sunlight is not what the resin is designed for, unless that manufacturer says otherwise.", "Some granites are used outside, but frost, sealing and the exact stone all matter. Do not assume a kitchen slab is suitable for an outdoor kitchen."],
];

const faqs: [string, string][] = [
 ["Is quartz or granite better for a busy family kitchen?", "Quartz is often the easier everyday surface because it does not need a sealing routine and the colour is more predictable. Granite can be an excellent family worktop too, especially if heat from pans matters and you are happy to look after that particular stone."],
 ["Does granite need sealing?", "Some granites do, and some need it again over time. It depends on the stone and the finish. Ask before you order, and follow the care note you are given at handover."],
 ["Which handles heat better, quartz or granite?", "Granite generally handles hot pans better. Quartz can mark if a very hot pan sits on the resin. Neither surface should be treated as a pan rest or a chopping board, and you should follow the guidance for the exact product."],
 ["Will every slab look like the sample?", "A quartz sample is a closer guide to the finished colour than a granite sample. Granite is natural, so the slab you reserve is the one that should be fabricated. Photographs are not a substitute for seeing a strongly figured stone."],
 ["What changes the quote, apart from the stone?", "Thickness, edge, sink and hob cut-outs, upstands, splashbacks, how many slabs the layout needs, templating and fitting. Compare those details on both quotes. The stone name on its own is not the whole job."],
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

export default function QuartzGranite() {
 return <Page>
  <GuideMetadata title="Quartz vs Granite Worktops: Which Should You Choose?" canonical={canonical} />
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
  <section className="page-hero"><div className="shell narrow">
   <p className="eyebrow">StoneMatch comparison</p>
   <h1>Quartz vs granite worktops.<br/><em>Which should you choose?</em></h1>
   <p className="lead">Quartz is an engineered surface with a more predictable colour. Granite is a natural stone, so the slab in front of you is the one you get. For a UK kitchen, the better choice is the one that suits how you cook, how the room looks, and the specification on the quote.</p>
   <EnquiryActions location="quartz-vs-granite" tone="dark" quoteHref="/check-my-quote/" noQuoteHref="/no-quote/" />
  </div></section>
  <section className="section light"><div className="shell">
   <p className="eyebrow dark">Side by side</p>
   <h2>The trade-offs that matter<br/><em>in a real kitchen.</em></h2>
   <div className="compare-wrap"><table className="compare-table">
    <caption>Quartz and granite compared for a domestic kitchen. Care still depends on the exact product and finish.</caption>
    <thead><tr><th scope="col">What to compare</th><th scope="col">Quartz</th><th scope="col">Granite</th></tr></thead>
    <tbody>{rows.map(([topic, quartz, granite]) => <tr key={topic}><th scope="row">{topic}</th><td data-label="Quartz">{quartz}</td><td data-label="Granite">{granite}</td></tr>)}</tbody>
   </table></div>
  </div></section>
  <section className="section cream-band"><div className="shell">
   <p className="eyebrow dark">Which should you choose?</p>
   <h2>Decide from how you<br/><em>actually use the kitchen.</em></h2>
   <div className="guide-steps">
    <article><span>Choose quartz if</span><h3>You want the colour to stay consistent</h3><p>You have a colour in mind and you want it to run through the worktops, upstands and splashback without hunting for two matching natural slabs. Everyday wiping, without a sealing routine, matters more to you than a one-off piece of stone.</p></article>
    <article><span>Choose granite if</span><h3>You want a natural slab you have seen</h3><p>You are happy to view the stone, reserve that slab, and accept that the movement will not repeat perfectly at a join. Heat from pans is a priority, and you will follow the sealing and care advice for that granite.</p></article>
   </div>
   <p className="guide-further">Thickness and edge change the look of either material. Read <a href="/guides/20mm-vs-30mm-quartz-worktops/">20mm vs 30mm quartz worktop thickness</a> and <a href="/guides/worktop-edge-profiles/">worktop edge profiles</a>, then see <a href="/guides/how-much-do-quartz-worktops-cost/">what affects a quartz worktop quote</a>. The same kinds of details move a granite quote: slab count, cut-outs, edges, templating and fitting.</p>
  </div></section>
  <section className="section light"><div className="shell narrow">
   <p className="eyebrow dark">Questions</p>
   <h2>Before you choose<br/><em>quartz or granite.</em></h2>
   <div className="quote-faq">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
  </div></section>
  <section className="section dark-section"><div className="shell split">
   <div><p className="eyebrow">Compare it on your kitchen</p><h2>Send the plan,<br/><em>or the quote you hold.</em></h2></div>
   <div className="reason-copy">
    <p>We look at the material, the thickness, the edges, the cut-outs and whether templating and fitting are included. If you do not have a quote yet, tell us about the kitchen and we can still help.</p>
    <EnquiryActions location="quartz-vs-granite-close" tone="dark" quoteHref="/check-my-quote/" noQuoteHref="/no-quote/" />
    <p><a className="text-link" href="/kitchen-design-help/">No kitchen plan yet? Get help with the design first.</a></p>
    <p><a className="text-link" href="/materials/quartz/">Explore quartz</a> · <a className="text-link" href="/materials/granite/">Explore granite</a> · <a className="text-link" href="/guides/quartz-vs-porcelain-worktops/">Quartz vs porcelain</a></p>
   </div>
  </div></section>
  <GuideNavigation />
 </Page>;
}
