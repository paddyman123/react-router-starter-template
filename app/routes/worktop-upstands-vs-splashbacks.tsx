import { GuideFaq, faqSchema } from "../components/guide-faq";
import { GuideMetadata } from "../components/guide-metadata";
import { GuideNavigation } from "../components/guide-navigation";
import { Page } from "../components/site-shell";
import { pageMeta } from "../lib/page-meta";

const canonical = "https://stonematch.co.uk/guides/worktop-upstands-vs-splashbacks/";
const title = "Worktop Upstands vs Splashbacks: Which Should You Choose? | StoneMatch";
const description = "Compare stone worktop upstands, hob splashbacks and full-height splashbacks. Understand design, cleaning, slab use, sockets and fabrication before you choose.";

const faqs: [string, string][] = [
	["What is the difference between an upstand and a splashback?", "An upstand is a low strip of matching material at the wall. A splashback is taller, either behind the hob or full height. They change both the look and the fabrication."],
	["Is a full-height stone splashback worth it?", "It can reduce grout lines and carry the pattern up the wall. It also needs socket cut-outs, vein planning and a check that the slab layout can supply the pieces."],
	["Do splashbacks always need another slab?", "Not always. Additional wall pieces can sometimes come from material already required for the worktops. Ask for the complete project to be nested before assuming another slab is needed."],
	["Should upstands and splashbacks be on the quote?", "Yes. A quote with no wall pieces is a different job from a quote with a full-height splashback. Compare like for like."],
	["When are sockets and windows confirmed?", "Before fabrication, ideally at templating. Full-height pieces can need socket cut-outs and decisions around windows, extractors and joints."],
];

export function meta() {
	return pageMeta(canonical, title, description);
}

export default function Upstands() {
	return (
		<Page>
			<GuideMetadata title="Worktop Upstands vs Splashbacks" canonical={canonical} description={description} />
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
			<section className="page-hero">
				<div className="shell narrow">
					<p className="eyebrow">StoneMatch Specification Guide</p>
					<h1>Upstands vs splashbacks.<br /><em>Finish the wall properly.</em></h1>
					<p className="lead">The worktop does not stop at the horizontal surface. Upstands, hob splashbacks and full-height stone can change both the appearance and the fabrication of the complete kitchen.</p>
					<a className="button gold" href="/check-my-quote/">Compare my specification →</a>
				</div>
			</section>
			<section className="section light">
				<div className="shell">
					<div className="material-choices">
						<div className="material-choice dark"><small>Upstands</small><strong>Simple continuation</strong><span>A low strip of matching material can create a clean junction between worktop and wall while leaving the main wall finish visible.</span></div>
						<div className="material-choice"><small>Hob splashback</small><strong>Focused feature</strong><span>A larger matching piece behind the hob can add protection and make the cooking zone a focal point.</span></div>
						<div className="material-choice"><small>Full height</small><strong>Maximum impact</strong><span>Running slab material higher can reduce grout lines and allow pattern movement to become part of the kitchen design.</span></div>
						<div className="material-choice"><small>Slab yield</small><strong>Plan the whole layout</strong><span>Additional wall pieces may sometimes fit within material already required for the worktops. Ask for the complete project to be nested before assuming another slab is needed.</span></div>
					</div>
				</div>
			</section>
			<section className="section cream-band">
				<div className="shell split">
					<div><p className="eyebrow dark">Plan before fabrication</p><h2>Sockets, windows and veins<br /><em>all matter.</em></h2></div>
					<div className="reason-copy dark-copy">
						<p>Full-height pieces can require socket cut-outs, careful vein positioning and decisions around windows, extractors and joints. Confirm those details before fabrication.</p>
						<p><a className="text-link" href="/guides/stone-splashback-vs-tiles/">Stone splashback vs tiles →</a></p>
						<p><a className="text-link" href="/guides/kitchen-worktop-templating/">Preparing for worktop template →</a></p>
					</div>
				</div>
			</section>
			<GuideFaq faqs={faqs} heading="Upstands and splashbacks, in short." />
			<section className="section dark-section">
				<div className="shell split">
					<div><p className="eyebrow">Already quoted?</p><h2>Check what's actually<br /><em>included.</em></h2></div>
					<div className="reason-copy"><a className="button gold" href="/check-my-quote/">StoneMatch my quote →</a></div>
				</div>
			</section>
			<GuideNavigation />
		</Page>
	);
}
