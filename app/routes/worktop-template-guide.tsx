import { GuideFaq, faqSchema } from "../components/guide-faq";
import { GuideMetadata } from "../components/guide-metadata";
import { GuideNavigation } from "../components/guide-navigation";
import { Page } from "../components/site-shell";
import { pageMeta } from "../lib/page-meta";

const canonical = "https://stonematch.co.uk/guides/kitchen-worktop-templating/";
const title = "Kitchen Worktop Templating: What a Template Visit Involves | StoneMatch";
const description = "What kitchen worktop templating involves, how to prepare for a template visit, and which details to confirm before quartz, porcelain or stone is fabricated.";

const faqs: [string, string][] = [
	["When does worktop templating happen?", "After you accept a quote and the kitchen units are fixed, level and in their final positions. A plan is enough for a quote. The template is taken from the finished kitchen."],
	["What should be ready for the template visit?", "Fixed base units, the actual sink and hob or reliable manufacturer sizes, and decisions on overhangs, edges, upstands, splashbacks and any waterfall ends."],
	["Can the price change after templating?", "It can, if the measured sizes or details differ from the plan. Ask what the quote says when that happens, before you pay a deposit."],
	["Who templates, fabricates and fits the worktops?", "Those can be the same company or different ones. Ask who does each stage, and keep that on the written quote."],
	["What happens after the template is approved?", "The pieces are cut from that template, then delivered and fitted. Changes after sign-off can affect fabrication, material use and dates."],
];

export function meta() {
	return pageMeta(canonical, title, description);
}

export default function TemplateGuide() {
	return (
		<Page>
			<GuideMetadata title="Kitchen Worktop Templating" canonical={canonical} description={description} />
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
			<section className="page-hero">
				<div className="shell narrow">
					<p className="eyebrow">StoneMatch Installation Guide</p>
					<h1>Kitchen worktop templating.<br /><em>What the template visit involves.</em></h1>
					<p className="lead">Worktop templating is where the finished dimensions and details are captured before fabrication. A prepared kitchen makes the template more accurate and avoids changes after the pieces have been cut.</p>
					<a className="button gold" href="/check-my-quote/">Check my worktop quote →</a>
				</div>
			</section>
			<section className="section light">
				<div className="shell">
					<p className="eyebrow dark">Before the visit</p>
					<h2>What a worktop template should confirm</h2>
					<div className="material-choices">
						<div className="material-choice dark"><strong>Cabinets</strong><span>Base units should normally be installed, fixed, level and in their final positions before accurate worktop measurements are taken.</span></div>
						<div className="material-choice"><strong>Sink and hob</strong><span>Have the actual models, or reliable manufacturer sizes, available so cut-outs and clearances can be confirmed on the worktop template.</span></div>
						<div className="material-choice"><strong>Overhangs and edges</strong><span>Confirm visible overhangs, edge profiles, upstands, splashbacks and waterfall or feature ends before fabrication.</span></div>
						<div className="material-choice"><strong>Joints and details</strong><span>Discuss joint positions, tap holes, drainer grooves, socket cut-outs and other project-specific details at the worktop template stage.</span></div>
					</div>
				</div>
			</section>
			<section className="section cream-band">
				<div className="shell split">
					<div><p className="eyebrow dark">Why worktop templating matters</p><h2>The worktop template sits between<br /><em>design and fabrication.</em></h2></div>
					<div className="reason-copy dark-copy">
						<p>Changes after the worktop template has been approved can affect fabrication, material use, installation dates and the quote. Treat sign-off as a project checkpoint, not a formality.</p>
						<p><a className="text-link" href="/guides/worktop-edge-profiles/">Choose your edge profile →</a></p>
						<p><a className="text-link" href="/guides/stone-splashback-vs-tiles/">Splashback vs tiles →</a></p>
						<p><a className="text-link" href="/guides/how-much-do-quartz-worktops-cost/">What affects a quartz worktop price →</a></p>
						<p><a className="text-link" href="/guides/how-to-compare-worktop-quotes/">Compare the complete worktop service →</a></p>
					</div>
				</div>
			</section>
			<GuideFaq faqs={faqs} heading="Templating, in short." />
			<section className="section dark-section">
				<div className="shell split">
					<div><p className="eyebrow">Still choosing a supplier?</p><h2>Compare more than<br /><em>the slab.</em></h2></div>
					<div className="reason-copy">
						<p>Who carries out the worktop template, who fabricates the slabs and who installs the pieces should form part of the quotation comparison.</p>
						<a className="button gold" href="/check-my-quote/">Check my worktop quote →</a>
					</div>
				</div>
			</section>
			<section className="section light">
				<div className="shell narrow">
					<h2>Prepare for installation</h2>
					<p><a className="text-link" href="/guides/stone-worktop-installation/">Read the StoneMatch guide →</a></p>
				</div>
			</section>
			<GuideNavigation />
		</Page>
	);
}
