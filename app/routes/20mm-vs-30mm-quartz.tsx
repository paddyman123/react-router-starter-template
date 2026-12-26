import { GuideFaq, faqSchema } from "../components/guide-faq";
import { GuideMetadata } from "../components/guide-metadata";
import { GuideNavigation } from "../components/guide-navigation";
import { Page } from "../components/site-shell";

const canonical = "https://stonematch.co.uk/guides/20mm-vs-30mm-quartz-worktops/";
const title = "20mm vs 30mm Quartz Worktops: Which Thickness to Choose? | StoneMatch";
const description = "20mm vs 30mm quartz worktops compared: how thickness changes the look, the edge, the island and the quote. Choose the thickness that suits the kitchen, then compare like for like.";

const faqs: [string, string][] = [
	["Is 30mm quartz stronger than 20mm?", "A 30mm slab is thicker, so it can feel more substantial. Strength in a fitted kitchen still depends on the cabinets, the overhangs, the cut-outs and the support. Thickness is a design and specification choice, not a guarantee that one option is automatically better."],
	["Does 20mm or 30mm quartz look better?", "Neither is universally better. 20mm often suits handleless and contemporary kitchens because the line is slimmer. 30mm can suit Shaker doors, larger islands and more traditional rooms because the visible edge has more presence. Look at the doors and the island together."],
	["Should the edge profile change with thickness?", "Yes. A bullnose, ogee or other shaped edge reads differently on 20mm and 30mm. Decide thickness and edge together, and ask for both to be named on the quote."],
	["Can a splashback be a different thickness from the worktop?", "Sometimes. A full-height splashback is often specified to suit the wall and the slab layout. Confirm the splashback thickness, the joints and whether it is cut from the same colour batch as the worktop."],
	["What should I compare on two quartz quotes?", "The named colour, the thickness, the edge, the cut-outs, any splashback, the slab layout, and whether templating and fitting are included. A 20mm quote and a 30mm quote are not the same job."],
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

export default function ThicknessGuide() {
	return (
		<Page>
			<GuideMetadata title="20mm vs 30mm Quartz Worktops: Which Thickness to Choose?" canonical={canonical} />
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
			<section className="page-hero">
				<div className="shell narrow">
					<p className="eyebrow">StoneMatch Guide</p>
					<h1>20mm vs 30mm quartz worktops.<br /><em>Which thickness to choose?</em></h1>
					<p className="lead">Quartz worktop thickness is only ten millimetres apart, but it changes the proportions of the kitchen. Neither 20mm nor 30mm is automatically better. The right choice depends on the cabinetry, the edge, the island and the rest of the specification.</p>
					<a className="button gold" href="/check-my-quote/">Compare my worktop options →</a>
				</div>
			</section>
			<section className="section light">
				<div className="shell">
					<p className="eyebrow dark">Quartz worktop thickness</p>
					<h2>20mm or 30mm.<br /><em>Start with the look.</em></h2>
					<div className="material-choices">
						<div className="material-choice dark"><small>20mm quartz worktop</small><strong>Slim and contemporary</strong><span>A cleaner, lighter line that works especially well with modern and handleless cabinetry.</span></div>
						<div className="material-choice"><small>30mm quartz worktop</small><strong>More substantial</strong><span>A thicker visible edge that can add visual weight to Shaker kitchens, larger islands and more traditional designs.</span></div>
						<div className="material-choice"><small>Edge and thickness</small><strong>Decide them together</strong><span>Quartz worktop thickness changes the proportions of a bullnose, an ogee and other feature profiles.</span></div>
						<div className="material-choice"><small>The rest of the job</small><strong>Thickness is one part</strong><span>Slab count, cut-outs, edges, splashbacks, templating and fitting can matter as much as the thickness itself.</span></div>
					</div>
				</div>
			</section>
			<section className="section cream-band">
				<div className="shell split">
					<div>
						<p className="eyebrow dark">Which thickness suits the kitchen?</p>
						<h2>Choose the thickness<br /><em>you can actually see.</em></h2>
					</div>
					<div className="reason-copy dark-copy">
						<p>For a sleek modern kitchen, a 20mm quartz worktop can look more deliberate than 30mm. For a substantial island or a traditional kitchen, 30mm may suit the proportions better. Stand the sample against the doors you have chosen, not against a showroom run of a different style.</p>
						<p>Overhangs, sink cut-outs and unsupported corners still need the fabricator's advice. A thicker slab does not remove the need for proper support, and a slimmer slab is not automatically unsuitable if the cabinets and the edge are planned for it.</p>
						<p><strong>The better question is which quartz worktop thickness looks right in this kitchen, and whether every quote is using that same thickness.</strong></p>
						<p><a className="text-link" href="/guides/worktop-edge-profiles/">Compare worktop edge profiles →</a></p>
						<p><a className="text-link" href="/guides/ogee-vs-bullnose-worktop-edge/">Ogee vs bullnose worktop edge →</a></p>
						<p><a className="text-link" href="/guides/how-much-do-quartz-worktops-cost/">What affects a quartz worktop price →</a></p>
						<p><a className="text-link" href="/guides/quartz-vs-granite-worktops/">Quartz vs granite worktops →</a></p>
						<p><a className="text-link" href="/guides/quartz-vs-porcelain-worktops/">Quartz vs porcelain worktops →</a></p>
					</div>
				</div>
			</section>
			<GuideFaq faqs={faqs} heading="20mm and 30mm quartz, answered." />
			<section className="section dark-section">
				<div className="shell split">
					<div>
						<p className="eyebrow">Before you order</p>
						<h2>Compare the complete<br /><em>specification.</em></h2>
					</div>
					<div className="reason-copy">
						<p>Check material, quartz worktop thickness, edge profile, upstands, splashbacks, cut-outs, templating and installation before comparing two quotes. A lower headline is not automatically the better installed job.</p>
						<a className="button gold" href="/check-my-quote/">Send StoneMatch my quote →</a>
					</div>
				</div>
			</section>
			<GuideNavigation />
		</Page>
	);
}
