import { GuideFaq, faqSchema } from "../components/guide-faq";
import { GuideMetadata } from "../components/guide-metadata";
import { GuideNavigation } from "../components/guide-navigation";
import { Page } from "../components/site-shell";
import { pageMeta } from "../lib/page-meta";

const canonical = "https://stonematch.co.uk/guides/are-quartz-worktops-worth-it/";
const title = "Are Quartz Worktops Worth It? Pros, Cons & Buying Advice | StoneMatch";
const description = "Are quartz worktops worth it for a UK kitchen? Compare design choice, maintenance, durability, heat care, fabrication and the complete installed quote.";

const faqs: [string, string][] = [
	["Are quartz worktops worth it for most kitchens?", "For many kitchens, yes. Quartz offers consistent colour, straightforward cleaning and a wide design choice. Whether it is worth the money still depends on the named material, the fabrication and the installed quote."],
	["Are quartz worktops any good for a busy family kitchen?", "They are a practical everyday surface. They do not need a sealing routine. Hot pans still need a trivet, and the care note for that brand is the rule."],
	["When might porcelain or granite be a better choice?", "Porcelain is worth comparing if heat, a slim edge or a garden room matters. Granite is the natural-stone comparison if you want to choose the exact slab."],
	["What makes a quartz quote poor value?", "A premium-looking colour at a weak installed specification. Compare thickness, edge, cut-outs, splashbacks, templating and fitting, not the word quartz alone."],
	["Can StoneMatch check a quartz quote?", "Yes. Send the plan and the quote. We compare like for like and will say if the quote you already hold is already strong."],
];

export function meta() {
	return pageMeta(canonical, title, description);
}

export default function QuartzWorth() {
	return (
		<Page>
			<GuideMetadata title="Are Quartz Worktops Worth It?" canonical={canonical} description={description} />
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
			<section className="page-hero">
				<div className="shell narrow">
					<p className="eyebrow">StoneMatch Guide</p>
					<h1>Are quartz worktops worth it?<br /><em>For many kitchens, yes.</em></h1>
					<p className="lead">Quartz combines consistent design, low everyday maintenance and extensive colour choice. Whether it is worth paying for depends on the material, fabrication and installed quote — not the word quartz alone.</p>
					<a className="button gold" href="/check-my-quote/">Check my quartz quote →</a>
				</div>
			</section>
			<section className="section light">
				<div className="shell">
					<p className="eyebrow dark">Why people choose quartz</p>
					<div className="material-choices">
						<div className="material-choice dark"><strong>Design choice</strong><span>From quiet whites to dramatic marble-inspired patterns, quartz offers broad and relatively predictable design choice.</span></div>
						<div className="material-choice"><strong>Easy cleaning</strong><span>Its non-porous surface makes routine kitchen cleaning straightforward.</span></div>
						<div className="material-choice"><strong>Fabrication options</strong><span>Thickness, edge profiles, splashbacks and feature details allow the finished specification to be tailored.</span></div>
						<div className="material-choice"><strong>The caveat</strong><span>Quartz is not invulnerable. Follow supplier guidance, particularly around direct heat, harsh chemicals and impact on vulnerable edges.</span></div>
					</div>
				</div>
			</section>
			<section className="section cream-band">
				<div className="shell split">
					<div><p className="eyebrow dark">Worth the money?</p><h2>Judge the complete<br /><em>installed proposition.</em></h2></div>
					<div className="reason-copy dark-copy">
						<p>A premium-looking colour at a poor installed price is not automatically better value than a well-selected alternative. Compare material, slab usage, thickness, edges, cut-outs, template, fitting and guarantee.</p>
						<p><a className="text-link" href="/guides/how-much-do-quartz-worktops-cost/">How much do quartz worktops cost? →</a></p>
						<p><a className="text-link" href="/guides/20mm-vs-30mm-quartz-worktops/">20mm vs 30mm quartz →</a></p>
						<p><a className="text-link" href="/guides/quartz-vs-porcelain-worktops/">Quartz vs porcelain →</a></p>
						<p><a className="text-link" href="/materials/quartz/">Explore quartz →</a></p>
					</div>
				</div>
			</section>
			<GuideFaq faqs={faqs} heading="Are quartz worktops worth it?" />
			<section className="section dark-section">
				<div className="shell split">
					<div><p className="eyebrow">Already quoted?</p><h2>Before you buy it.<br /><em>StoneMatch it.</em></h2></div>
					<div className="reason-copy"><a className="button gold" href="/check-my-quote/">Check my quartz quote →</a></div>
				</div>
			</section>
			<GuideNavigation />
		</Page>
	);
}
