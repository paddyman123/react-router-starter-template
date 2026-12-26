import { GuideFaq, faqSchema } from "../components/guide-faq";
import { GuideMetadata } from "../components/guide-metadata";
import { GuideNavigation } from "../components/guide-navigation";
import { Page } from "../components/site-shell";

const canonical = "https://stonematch.co.uk/guides/how-to-compare-worktop-quotes/";
const title = "How to Compare Worktop Quotes Like for Like | StoneMatch";
const description = "How to compare kitchen worktop quotes properly: material, thickness, edges, cut-outs, splashbacks, templating, installation and guarantees. Line the specification up before you compare the price.";

const faq: [string, string][] = [
	["What should I compare in a kitchen worktop quote?", "Compare the exact material, thickness, edge details, cut-outs, upstands and splashbacks, templating, installation, joins, slab layout, guarantee and aftercare before comparing the final installed price."],
	["Is the cheapest worktop quote always the best value?", "No. A lower headline price can exclude fabrication details, splashbacks, templating or installation. Compare the complete installed specification first."],
	["Why do two quartz quotes look so different?", "They may name different colours, thicknesses, edges or cut-outs, or one may leave templating and fitting out. Ask each quote to list the same details so you are comparing one kitchen, not two different jobs."],
	["Should templating and fitting be in the quote?", "A complete installed quote should say who measures the kitchen, who delivers the pieces and who fits them. If those stages are missing, add them back before you decide which offer is actually lower."],
	["Can StoneMatch check an existing worktop quote?", "Yes. Homeowners can send StoneMatch an existing quotation and kitchen plan for an independent comparison of the specification and potential better-value routes."],
];

const checks = [
	["Material", "Brand, colour, finish and slab specification should be clear. Similar-looking materials are not automatically equivalent."],
	["Thickness", "Check whether the quote is based on 20mm, 30mm or another construction."],
	["Edges", "Standard and feature edge profiles can carry very different fabrication requirements."],
	["Cut-outs", "Sink, hob, tap holes, drainer grooves and recessed details should be identified."],
	["Upstands & splashbacks", "Compare heights, quantities and whether full-height pieces are included."],
	["Template & installation", "Confirm measuring, delivery and fitting are included and understand who is responsible."],
	["Joins & slab layout", "The cheapest nesting is not always the best-looking layout. Pattern flow and join positions matter."],
	["Guarantee & aftercare", "Know what material cover and installation support you are actually receiving."],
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

export default function CompareQuotes() {
	return (
		<Page>
			<GuideMetadata title="How to Compare Worktop Quotes Like for Like" canonical={canonical} />
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faq)) }} />
			<section className="page-hero">
				<div className="shell narrow">
					<p className="eyebrow">StoneMatch Buying Guide</p>
					<h1>How to compare worktop quotes.<br /><em>Like for like.</em></h1>
					<p className="lead">Two quotes can both say “quartz worktops” and still describe very different jobs. Before choosing the lowest number, make sure you are comparing the same material, fabrication and installation.</p>
					<a className="button gold" href="/check-my-quote/">Send us your quote →</a>
				</div>
			</section>
			<section className="section light">
				<div className="shell">
					<p className="eyebrow dark">The StoneMatch checklist</p>
					<h2>Eight things to check<br /><em>before paying a deposit.</em></h2>
					<div className="edge-principles">{checks.map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
				</div>
			</section>
			<section className="section cream-band">
				<div className="shell split">
					<div>
						<p className="eyebrow dark">Make the quotes match</p>
						<h2>Write the same kitchen<br /><em>on every quote.</em></h2>
					</div>
					<div className="reason-copy dark-copy">
						<p>Ask each supplier to name the colour, the thickness, the edge, every cut-out, any splashback, the slab layout, and whether templating and fitting are included. If one quote is silent on a detail, it is not yet comparable.</p>
						<p>A kitchen-company quote and a specialist fabrication quote can both be genuine. They become useful only when the worktop specification is lined up. Read the <a href="/guides/kitchen-company-vs-direct-worktops/">kitchen company vs specialist route</a> guide if the two offers came from different kinds of supplier.</p>
					</div>
				</div>
			</section>
			<section className="section dark-section">
				<div className="shell split">
					<div>
						<p className="eyebrow">The trap</p>
						<h2>Don't compare<br /><em>headline prices.</em></h2>
					</div>
					<div className="reason-copy">
						<p>A lower quotation can stop being cheaper once missing splashbacks, premium edges, extra cut-outs, templating or installation are added back in.</p>
						<p><strong>Compare the complete installed specification first. Then compare the price.</strong></p>
					</div>
				</div>
			</section>
			<GuideFaq faqs={faq} heading="Comparing worktop quotes." />
			<section className="section cream-band">
				<div className="shell split">
					<div>
						<p className="eyebrow dark">Already been quoted?</p>
						<h2>Before you buy it.<br /><em>StoneMatch it.</em></h2>
					</div>
					<div className="reason-copy dark-copy">
						<p>Send us your existing quotation and kitchen plan. We'll look at the specification and see whether there is a better-value route worth considering. If your current deal is already strong, we'll tell you that too.</p>
						<a className="button gold" href="/check-my-quote/">Check my worktop quote →</a>
					</div>
				</div>
			</section>
			<section className="section light">
				<div className="shell split">
					<div>
						<p className="eyebrow dark">Keep researching</p>
						<h2>Make the next comparison<br /><em>with the full picture.</em></h2>
					</div>
					<div className="reason-copy dark-copy">
						<p><a className="text-link" href="/guides/compare-worktop-quotes/">Compare a quote before you pay the deposit →</a></p>
						<p><a className="text-link" href="/guides/kitchen-company-vs-direct-worktops/">Kitchen company vs specialist route →</a></p>
						<p><a className="text-link" href="/guides/how-much-do-quartz-worktops-cost/">What affects Quartz worktop cost? →</a></p>
						<p><a className="text-link" href="/guides/20mm-vs-30mm-quartz-worktops/">20mm vs 30mm quartz worktops →</a></p>
						<p><a className="text-link" href="/guides/worktop-edge-profiles/">Compare worktop edge profiles →</a></p>
						<p><a className="text-link" href="/guides/sink-cut-outs-drainer-grooves/">Sink cut-outs and drainer grooves →</a></p>
						<p><a className="text-link" href="/worktops-west-midlands/">Stone worktops in the West Midlands →</a></p>
						<p><a className="text-link" href="/areas-we-cover/">Areas we cover →</a></p>
					</div>
				</div>
			</section>
			<GuideNavigation />
		</Page>
	);
}
