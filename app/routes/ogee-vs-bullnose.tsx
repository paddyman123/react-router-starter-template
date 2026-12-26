import { GuideFaq, faqSchema } from "../components/guide-faq";
import { GuideMetadata } from "../components/guide-metadata";
import { GuideNavigation } from "../components/guide-navigation";
import { Page } from "../components/site-shell";

const canonical = "https://stonematch.co.uk/guides/ogee-vs-bullnose-worktop-edge/";
const title = "Ogee vs Bullnose Worktop Edge: Which Profile Suits the Kitchen? | StoneMatch";
const description = "Ogee vs bullnose worktop edge compared: what each profile looks like, which kitchens they suit, and how thickness changes the finish. Choose the edge for the design, then name it on the quote.";

const faqs: [string, string][] = [
	["What is an ogee worktop edge?", "An ogee edge is a moulded profile with a gentle S-curve. One part of the edge curves in and one part curves out, so the front of the worktop reads as a shaped detail rather than a straight bevel."],
	["What is a bullnose worktop edge?", "A bullnose edge is rounded from the top of the slab through to the underside, so the front feels soft rather than sharp. It is a feature profile, not the same as a standard double bevel."],
	["Is ogee or bullnose better?", "Neither is better in every kitchen. Ogee suits traditional, Shaker and statement designs where the edge is meant to be seen. Bullnose suits islands, seating overhangs and rooms that want a softer line without the extra shape of an ogee."],
	["Does thickness change an ogee or bullnose edge?", "Yes. A 20mm bullnose and a 30mm bullnose do not look the same, and an ogee usually needs enough depth for the curve to read clearly. Decide the thickness and the edge together."],
	["Should the edge be named on the quote?", "Yes. A double bevel, a bullnose and an ogee are different fabrication jobs. If the quote only says “feature edge”, ask which profile is included before you compare prices."],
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

export default function EdgeCompare() {
	return (
		<Page>
			<GuideMetadata title="Ogee vs Bullnose Worktop Edge" canonical={canonical} />
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
			<section className="page-hero">
				<div className="shell narrow">
					<p className="eyebrow">StoneMatch Edge Guide</p>
					<h1>Ogee vs bullnose worktop edge.<br /><em>Which profile suits the kitchen?</em></h1>
					<p className="lead">Both soften a straight edge, but they do it in different ways. Choose the profile because it improves the design, then make sure the quote names that exact edge.</p>
					<div className="hero-actions">
						<a className="button gold" href="/check-my-quote/">Check my worktop quote →</a>
						<a className="text-link light-link" href="/guides/worktop-edge-profiles/">See all edge profiles →</a>
					</div>
				</div>
			</section>
			<section className="section light">
				<div className="shell narrow">
					<h2>What is an ogee edge?</h2>
					<p className="section-intro">An ogee edge is a moulded worktop profile with a gentle S-curve. One part of the edge curves in and one part curves out, so the front of the worktop reads as a shaped detail rather than a straight bevel.</p>
					<h3>How an ogee edge looks</h3>
					<p>The curve catches light along the front edge, so it is more noticeable than a double bevel and more shaped than a simple round. On the right kitchen it looks architectural. On a very plain modern kitchen it can look busier than the rest of the room.</p>
					<h3>Ogee edge pros and cons</h3>
					<div className="material-choices">
						<div className="material-choice dark"><small>Suits</small><strong>A visible, traditional detail</strong><span>It can suit Shaker, classic and statement kitchens where the worktop edge is meant to be seen.</span></div>
						<div className="material-choice"><small>Watch</small><strong>More than a straight edge</strong><span>It takes more fabrication than a standard double bevel, and the curve needs a wipe into the profile rather than a single straight pass.</span></div>
					</div>
					<h3>Where an ogee edge suits</h3>
					<p>Use it when the cabinetry is traditional or classical, or when a statement island should have a shaped front. It is often considered with a 30mm top so the curve has enough depth to read clearly. A slim contemporary kitchen is usually better with a simpler edge.</p>
				</div>
			</section>
			<section className="section cream-band">
				<div className="shell narrow">
					<h2>Where a bullnose worktop edge suits</h2>
					<p className="section-intro">A bullnose worktop edge is rounded from the top of the slab through to the underside, so the front feels soft rather than sharp. It suits islands, seating overhangs and curved cabinets, and kitchens that want a softer line without the extra shape of an ogee.</p>
					<p>It is still a feature profile. Compare it with a standard double bevel before treating it as the default, and decide it together with the thickness. A 20mm bullnose and a 30mm bullnose do not look the same.</p>
					<p>If you are choosing between the two, look at the doors, the island and how close people sit to the edge. A bullnose is kinder where people lean or sit. An ogee is a decorative line that wants to be seen from the room.</p>
					<p><a className="text-link" href="/guides/20mm-vs-30mm-quartz-worktops/">Compare 20mm and 30mm quartz worktop thickness →</a></p>
					<p><a className="text-link" href="/guides/worktop-edge-profiles/">See every worktop edge profile →</a></p>
					<p><a className="text-link" href="/guides/how-much-do-quartz-worktops-cost/">What affects a quartz worktop price →</a></p>
				</div>
			</section>
			<GuideFaq faqs={faqs} heading="Ogee and bullnose edges." />
			<section className="section dark-section">
				<div className="shell split">
					<div>
						<p className="eyebrow">Planning worktops?</p>
						<h2>Compare the whole<br /><em>specification.</em></h2>
					</div>
					<div className="reason-copy">
						<p>Edge, thickness, cut-outs and fitting belong in the same comparison. Send the plan and any quote you already hold.</p>
						<a className="button gold" href="/check-my-quote/">StoneMatch my quote →</a>
					</div>
				</div>
			</section>
			<GuideNavigation />
		</Page>
	);
}
