import { EnquiryActions } from "../components/enquiry-actions";
import { GuideFaq, faqSchema } from "../components/guide-faq";
import { GuideMetadata } from "../components/guide-metadata";
import { GuideNavigation } from "../components/guide-navigation";
import { Page } from "../components/site-shell";

const canonical = "https://stonematch.co.uk/guides/porcelain-worktops-pros-cons/";
const title = "Porcelain Worktops Pros and Cons: What to Know Before You Buy | StoneMatch";
const description = "Porcelain worktops pros and cons for UK kitchens: heat, staining, chipping, edges, fabrication and what changes the quote. Compare the specification before you buy.";

const faqs: [string, string][] = [
	["What are the main pros of porcelain worktops?", "Porcelain can offer strong heat and stain resistance in normal kitchen use, large-format slabs, and a deliberately slim contemporary profile. Some products are also considered for garden rooms or outdoor use, but that depends on the exact slab."],
	["What are the main cons of porcelain worktops?", "Fabrication matters more than many buyers expect. Cut-outs, corners and edges need the right techniques, and exposed edges can chip after a heavy impact. A quartz-style edge is not always the right detail for porcelain."],
	["Do porcelain worktops chip?", "Chipping is usually an edge, corner or cut-out issue rather than a failure of the whole slab. A suitable edge, proper support and careful installation reduce that risk. A chip can often be discussed with the fabricator."],
	["Can a porcelain worktop take heat?", "Heat resistance is one reason people choose porcelain. Many ranges cope with hot pans better than a typical quartz surface, but the manufacturer's care guidance still applies. Use a trivet when they ask you to."],
	["What changes the cost of a porcelain worktop?", "There is no single installed figure. The quote moves with the range, slab count and slab size, whether the edge is slim or built up, the cut-outs, any splashback, and whether templating and fitting are included."],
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

export default function PorcelainPros() {
	return (
		<Page>
			<GuideMetadata title="Porcelain Worktops Pros and Cons" canonical={canonical} />
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
			<section className="page-hero">
				<div className="shell narrow">
					<p className="eyebrow">StoneMatch Guide</p>
					<h1>Porcelain worktops pros and cons.<br /><em>What to know before you buy.</em></h1>
					<p className="lead">Porcelain can combine strong technical performance with dramatic large-format design, but it needs the right specification and skilled fabrication. Read the advantages and the limitations before you compare quotes.</p>
					<div className="hero-actions">
						<a className="button gold" href="/check-my-quote/">Compare my Porcelain quote →</a>
						<a className="text-link light-link" href="/materials/porcelain/">Explore Porcelain →</a>
					</div>
				</div>
			</section>
			<section className="section light">
				<div className="shell">
					<div className="material-choices">
						<div className="material-choice dark"><small>Pro</small><strong>Heat and stain resistance</strong><span>Porcelain has strong resistance to heat and staining in normal kitchen use, subject to the manufacturer's care guidance.</span></div>
						<div className="material-choice"><small>Pro</small><strong>Slim, modern profiles</strong><span>Large-format slabs can create deliberately slim contemporary worktops and full-height splashbacks.</span></div>
						<div className="material-choice"><small>Consider</small><strong>Fabrication matters</strong><span>Cut-outs, corners, edges and handling require appropriate fabrication techniques. The fabricator is an important part of the buying decision.</span></div>
						<div className="material-choice"><small>Consider</small><strong>Edge impact</strong><span>Like other hard slab materials, exposed edges can be vulnerable to heavy impact. Edge design and installation quality matter.</span></div>
					</div>
				</div>
			</section>
			<section className="section cream-band">
				<div className="shell split">
					<div>
						<p className="eyebrow dark">Design opportunity</p>
						<h2>Keep it slim.<br /><em>Or build it up.</em></h2>
					</div>
					<div className="reason-copy dark-copy">
						<p>Porcelain can look excellent at its natural slim thickness, while technically suitable mitred build-ups can create a much heavier architectural appearance.</p>
						<p><a className="text-link" href="/guides/worktop-edge-profiles/">Compare edge profiles →</a></p>
						<p><a className="text-link" href="/guides/quartz-vs-porcelain-worktops/">Quartz vs porcelain, side by side →</a></p>
						<p><a className="text-link" href="/guides/sink-cut-outs-drainer-grooves/">Plan sink cut-outs and drainer grooves →</a></p>
					</div>
				</div>
			</section>
			<section className="section light">
				<div className="shell narrow">
					<h2>How durable is a porcelain worktop?</h2>
					<p>Porcelain is a hard, dense surface. In everyday kitchen use it stands up to staining and scratching well, as long as you follow the care guidance for that exact product. It is still a slab: a heavy blow can mark it, most often at an edge, a corner or a cut-out rather than in the middle of the top.</p>
					<h2>Can a porcelain worktop take heat?</h2>
					<p>Heat resistance is one reason people choose porcelain. Many ranges cope with hot pans better than a typical quartz surface, but the right habit is still the one in the manufacturer's guidance. Use a trivet when they ask you to, and don't use the worktop as a pan rest or a chopping board.</p>
					<h2>Do porcelain worktops chip?</h2>
					<p>Chipping is usually an edge and cut-out issue, not a failure of the whole slab. An unsupported overhang, a sharp corner or a knock during fitting is where damage shows. A suitable edge, proper support and careful installation reduce that risk. A chip can often be discussed with the fabricator; it does not mean the rest of the worktop has to be replaced.</p>
					<h2>Which edges can a porcelain worktop have?</h2>
					<p>Porcelain can stay at its natural slim thickness, or a mitred build-up can make the front look much thicker. The edge changes both the look and how the piece is made, so it should be named on the quote. A profile that is common on quartz is not always the right profile for porcelain.</p>
					<p><a className="text-link" href="/guides/worktop-edge-profiles/">Compare worktop edge profiles →</a></p>
					<h2>What changes the cost of a porcelain worktop?</h2>
					<p>There is no single installed figure. The quote moves with the range, the slab count and slab size, whether the edge is slim or built up, the cut-outs, any splashback, and whether templating and fitting are included. Compare those details like for like, not a rate on its own.</p>
					<p><a className="text-link" href="/guides/how-to-compare-worktop-quotes/">How to compare worktop quotes →</a></p>
					<p><a className="text-link" href="/guides/porcelain-worktop-care/">Porcelain worktop care →</a></p>
				</div>
			</section>
			<GuideFaq faqs={faqs} heading="Porcelain worktops pros and cons." />
			<section className="section dark-section">
				<div className="shell split">
					<div>
						<p className="eyebrow">Considering Porcelain?</p>
						<h2>Get the specification<br /><em>right first.</em></h2>
					</div>
					<div className="reason-copy"><a className="button gold" href="/check-my-quote/">Compare my Porcelain quote →</a></div>
				</div>
			</section>
			<section className="section light">
				<div className="shell narrow">
					<p className="eyebrow dark">Free for homeowners</p>
					<h2>Want this checked<br /><em>against your kitchen?</em></h2>
					<p className="section-intro">Send the quote you hold, or tell us about the kitchen if you don't have one yet. No obligation.</p>
					<EnquiryActions location="porcelain-guide" quoteHref="/check-my-quote/" noQuoteHref="/no-quote/" />
				</div>
			</section>
			<GuideNavigation />
		</Page>
	);
}
