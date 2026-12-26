import { GuideFaq, faqSchema } from "../components/guide-faq";
import { GuideMetadata } from "../components/guide-metadata";
import { GuideNavigation } from "../components/guide-navigation";
import { Page } from "../components/site-shell";

const canonical = "https://stonematch.co.uk/guides/stone-splashback-vs-tiles/";
const title = "Stone Splashback vs Tiles: Which Finishes the Kitchen Better? | StoneMatch";
const description = "Stone splashback vs tiles compared: grout lines, cleaning, sockets, slab layout and visual impact. Decide whether a full-height stone splashback or tiles suit the kitchen.";

const faqs: [string, string][] = [
	["Is a stone splashback better than tiles?", "It depends on the kitchen. A stone splashback gives a continuous surface with fewer grout lines and can carry the worktop pattern up the wall. Tiles offer more colour, shape and contrast, and can be easier to change later."],
	["Are stone splashbacks easier to clean than tiles?", "A slab splashback reduces grout lines, so there is less to keep clean between pieces. Tiles can still work well if the grout is chosen and maintained. Cleaning is one part of the decision, alongside sockets, windows and the look you want."],
	["Does a stone splashback always need another slab?", "Not always. If the worktop layout leaves usable material, a splashback may come from the same project nesting. Ask the fabricator to nest the complete job, including upstands or full-height pieces, before assuming another slab is required."],
	["What has to be planned for a full-height stone splashback?", "Sockets, windows, extraction, slab size, pattern positioning and the number of joins. A dramatic vein can look excellent if it is planned, and awkward if the pieces are cut without a layout."],
	["Should the splashback be on the worktop quote?", "Yes. Heights, quantities, socket cut-outs and whether the splashback is full-height or a hob panel should be listed. A worktop-only quote is not comparable with a quote that includes the wall finish."],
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

export default function SplashbackGuide() {
	return (
		<Page>
			<GuideMetadata title="Stone Splashback vs Tiles" canonical={canonical} />
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
			<section className="page-hero">
				<div className="shell narrow">
					<p className="eyebrow">StoneMatch Guide</p>
					<h1>Stone splashback vs tiles.<br /><em>Which finishes the kitchen better?</em></h1>
					<p className="lead">A splashback is not just protection for the wall. It can either disappear into the kitchen or become one of its strongest design features. Compare a stone splashback with tiles on cleaning, joints, sockets and how the wall meets the worktop.</p>
					<a className="button gold" href="/check-my-quote/">Compare my options →</a>
				</div>
			</section>
			<section className="section light">
				<div className="shell">
					<p className="eyebrow dark">The difference</p>
					<h2>Two very different<br /><em>ways to finish the wall.</em></h2>
					<div className="material-choices">
						<div className="material-choice dark"><small>Stone slab</small><strong>Continuous surface</strong><span>Using the worktop material vertically can create a seamless, high-impact look with fewer visible joints and grout lines.</span></div>
						<div className="material-choice"><small>Tiles</small><strong>Flexible and expressive</strong><span>Tiles offer huge choice in colour, shape and pattern and can be an effective way to introduce contrast.</span></div>
						<div className="material-choice"><small>Cleaning</small><strong>Think about joints</strong><span>A slab splashback reduces grout lines. With tiles, grout choice and maintenance become part of the specification.</span></div>
						<div className="material-choice"><small>Cost</small><strong>Use slab yield wisely</strong><span>If your worktop slab layout leaves usable material, a splashback may be more achievable than the headline price suggests. Ask the fabricator to nest the complete project.</span></div>
					</div>
				</div>
			</section>
			<section className="section cream-band">
				<div className="shell split">
					<div>
						<p className="eyebrow dark">When stone wins</p>
						<h2>Let the worktop become<br /><em>the feature.</em></h2>
					</div>
					<div className="reason-copy dark-copy">
						<p>Full-height stone is particularly effective with dramatic veining, bookmatched or carefully positioned patterns, and kitchens where you want fewer competing finishes.</p>
						<p>But don't choose it simply because it sounds premium. Consider sockets, windows, extraction, slab size, pattern positioning and how many joins will actually be required. A hob splashback or a low upstand can be the better finish if a full wall of stone would fight the rest of the room.</p>
						<p><a className="text-link" href="/guides/worktop-upstands-vs-splashbacks/">Compare upstands, hob splashbacks and full-height stone →</a></p>
						<p><a className="text-link" href="/guides/worktop-joins-slab-layout/">Plan joins and slab layout →</a></p>
						<p><a className="text-link" href="/guides/how-to-compare-worktop-quotes/">Check the splashback is on the quote →</a></p>
					</div>
				</div>
			</section>
			<GuideFaq faqs={faqs} heading="Stone splashback or tiles." />
			<section className="section dark-section">
				<div className="shell split">
					<div>
						<p className="eyebrow">StoneMatch principle</p>
						<h2>Price the whole kitchen.<br /><em>Not each piece in isolation.</em></h2>
					</div>
					<div className="reason-copy">
						<p>Worktop, upstands and splashbacks can interact with slab yield. A good comparison looks at the complete fabrication layout rather than assuming every additional feature requires another full slab.</p>
						<a className="button gold" href="/check-my-quote/">Let StoneMatch check my specification →</a>
					</div>
				</div>
			</section>
			<GuideNavigation />
		</Page>
	);
}
