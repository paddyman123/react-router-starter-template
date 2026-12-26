import { GuideFaq, faqSchema } from "../components/guide-faq";
import { GuideMetadata } from "../components/guide-metadata";
import { GuideNavigation } from "../components/guide-navigation";
import { Page } from "../components/site-shell";
import { pageMeta } from "../lib/page-meta";

const canonical = "https://stonematch.co.uk/guides/best-worktop-for-busy-kitchen/";
const title = "Best Worktop for a Busy Kitchen: Quartz, Porcelain, Granite or Marble? | StoneMatch";
const description = "Compare quartz, porcelain, granite and marble for a busy family kitchen. Consider cleaning, heat, staining, maintenance, design and the complete installed quote.";

const faqs: [string, string][] = [
	["What is the best worktop for a busy kitchen?", "There is no universal winner. Quartz and porcelain often make the shortlist for everyday practicality. Granite remains a strong natural option. Marble suits kitchens that welcome etching and patina."],
	["Is quartz or porcelain better for a busy hob?", "Porcelain is usually the calmer choice beside a busy hob. Quartz still needs a trivet for very hot pans. Follow the care note for the exact product."],
	["Is granite good for a family kitchen?", "Yes, if you are happy to choose the exact slab and follow that stone's care note. Some granites need sealing."],
	["Should marble go in a busy kitchen?", "Only if you accept that acids can etch the surface and that the look will change with use. Many busy households prefer quartz or porcelain."],
	["How should I compare quotes once I have chosen a material?", "Keep thickness, edge, cut-outs, splashbacks, templating and fitting the same on every quote. Then send the plan if you want the specification checked."],
];

export function meta() {
	return pageMeta(canonical, title, description);
}

export default function BusyKitchen() {
	return (
		<Page>
			<GuideMetadata title="Best Worktop for a Busy Kitchen" canonical={canonical} description={description} />
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
			<section className="page-hero">
				<div className="shell narrow">
					<p className="eyebrow">StoneMatch Guide</p>
					<h1>Best worktop for a busy kitchen.<br /><em>Choose for real life.</em></h1>
					<p className="lead">The best-looking surface is only the best choice if it suits how your kitchen is actually used. Think cleaning, heat, stains, maintenance, edge details and the complete installed quote together.</p>
					<a className="button gold" href="/worktop-matcher/">Use the Worktop Matcher →</a>
				</div>
			</section>
			<section className="section light">
				<div className="shell">
					<div className="material-choices">
						<div className="material-choice dark"><small>Quartz</small><strong>Easy everyday option</strong><span>Non-porous engineered surfaces are straightforward to clean and available in a huge range of designs. Follow the manufacturer's heat-care guidance and use trivets for hot cookware.</span></div>
						<div className="material-choice"><small>Porcelain</small><strong>Strong performance</strong><span>Highly resistant to heat, staining and scratching in normal kitchen use, with slim profiles and large-format designs. Quality fabrication is especially important.</span></div>
						<div className="material-choice"><small>Granite</small><strong>Natural durability</strong><span>A hard-wearing natural option with excellent individuality. Exact properties and care vary by stone and finish.</span></div>
						<div className="material-choice"><small>Marble</small><strong>Beauty with character</strong><span>Beautiful natural movement, but acids can etch the surface and patina develops with use. Best when that natural character is understood and welcomed.</span></div>
					</div>
				</div>
			</section>
			<section className="section cream-band">
				<div className="shell split">
					<div><p className="eyebrow dark">StoneMatch view</p><h2>There isn't one<br /><em>universal winner.</em></h2></div>
					<div className="reason-copy dark-copy">
						<p>For many busy households, quartz or porcelain will make the shortlist because of their everyday practicality. Granite remains an excellent natural-stone choice. The right answer depends on what matters most in your kitchen.</p>
						<p><a className="text-link" href="/guides/quartz-vs-porcelain-worktops/">Quartz vs porcelain →</a></p>
						<p><a className="text-link" href="/guides/quartz-vs-granite-worktops/">Quartz vs granite →</a></p>
						<p><a className="text-link" href="/materials/granite/">Explore granite →</a></p>
						<p><a className="text-link" href="/materials/marble/">Explore marble →</a></p>
						<p><a className="text-link" href="/guides/granite-and-marble-worktop-care/">Granite and marble care →</a></p>
					</div>
				</div>
			</section>
			<GuideFaq faqs={faqs} heading="Busy kitchens, in short." />
			<section className="section dark-section">
				<div className="shell split">
					<div><p className="eyebrow">Already planning?</p><h2>Choose the surface.<br /><em>Then compare the quote.</em></h2></div>
					<div className="reason-copy">
						<p>Send us your kitchen plan, preferred material and any existing quotation. We'll help compare the complete specification and installed route.</p>
						<a className="button gold" href="/check-my-quote/">StoneMatch my project →</a>
					</div>
				</div>
			</section>
			<GuideNavigation />
		</Page>
	);
}
