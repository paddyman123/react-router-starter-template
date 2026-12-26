import { GuideFaq, faqSchema } from "../components/guide-faq";
import { GuideMetadata } from "../components/guide-metadata";
import { GuideNavigation } from "../components/guide-navigation";
import { Page } from "../components/site-shell";
import { edgeGuidance } from "../data/partner-range";

const canonical = "https://stonematch.co.uk/guides/worktop-edge-profiles/";
const title = "Worktop Edge Profiles: Bullnose, Ogee, Double Bevel & More | StoneMatch";
const description = "Worktop edge profiles explained: double bevel, bullnose, shark nose, double pencil, ogee and built-up porcelain edges. Match the profile to the material, thickness and kitchen.";

const cards = [
	{ title: "20mm worktops", intro: "A slimmer, contemporary worktop gives you more freedom to use the edge profile as part of the design.", items: ["Bullnose — premium, softer profile", "Shark Nose — premium and especially effective with handleless kitchens", "Double Bevel — clean, understated finish", "Double Pencil — a great alternative to Bullnose without the same fabrication cost"] },
	{ title: "30mm stone", intro: "With a 30mm worktop, the material already has a substantial appearance. We normally let that thickness do the talking.", items: ["Double Bevel — our standard recommendation for 30mm Quartz, Granite and Marble", "Ogee — a more decorative option for traditional or luxury kitchens"] },
	{ title: "Porcelain", intro: "Porcelain behaves differently to quartz and natural stone, so we recommend edge details that suit the material rather than simply copying a stone profile.", items: ["Double Bevel — our standard porcelain edge", "12mm built-up / mitred edge — premium option when a more substantial look is wanted", "Built-ups work particularly well on statement islands, waterfall ends and bespoke tables"] },
];

const faqs: [string, string][] = [
	["What is the most common worktop edge profile?", "A double bevel is the usual everyday edge on quartz, granite, marble and porcelain. It keeps the line clean and lets the surface itself do the talking. Feature profiles such as bullnose or ogee are chosen when the edge is meant to be seen."],
	["Which edge suits a 20mm worktop?", "On 20mm stone, the edge is a larger part of the look. Double bevel stays quiet. Double pencil softens the line. Bullnose and shark nose are more shaped, premium options, especially with contemporary or handleless kitchens."],
	["Which edge suits a 30mm worktop?", "On 30mm quartz, granite or marble, a double bevel is usually enough because the thickness already looks substantial. An ogee is the more decorative choice for traditional or luxury kitchens."],
	["Can porcelain have the same edges as quartz?", "Not always. Porcelain is often kept slim with a double bevel, or built up with a mitred edge when a thicker look is wanted. A quartz profile should not be copied onto porcelain without checking that the material and the fabricator can do it well."],
	["How should the edge appear on a quote?", "The quote should name the profile, not just say “standard” or “feature”. Thickness and edge belong together, because a 20mm bullnose and a 30mm bullnose are not the same detail."],
	["What is a mitred waterfall end panel?", "A waterfall end continues the worktop down the side of an island with a mitred joint. A true waterfall end panel means the stone's patternation or veining runs continuously down the mitred end panel. Most end panels are around 900mm long, so an island needs to be around 2250mm to achieve a continuous waterfall effect from a single slab. Longer islands require an extra slab and a lot of care from the fabricator."],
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

export default function EdgeDetails() {
	return (
		<Page>
			<GuideMetadata title="Worktop Edge Profiles" canonical={canonical} />
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
			<section className="page-hero">
				<div className="shell narrow">
					<p className="eyebrow">StoneMatch Edge Adviser</p>
					<h1>Worktop edge profiles.<br /><em>The finishing detail that changes the look.</em></h1>
					<p className="lead">The best edge is not simply the most expensive one. It should suit the material, thickness, cabinetry and the look you are trying to achieve. Compare double bevel, bullnose, shark nose, double pencil, ogee and built-up porcelain edges before you accept a quote.</p>
					<a className="button gold" href="/check-my-quote/">Get my worktop options →</a>
				</div>
			</section>
			<section className="section light">
				<div className="shell">
					<p className="eyebrow dark">Our recommendations</p>
					<h2>Start with the <em>worktop.</em></h2>
					<div className="edge-card-grid">{cards.map((card) => <article className="edge-card" key={card.title}><h3>{card.title}</h3><p>{card.intro}</p><ul>{card.items.map((x) => <li key={x}>{x}</li>)}</ul></article>)}</div>
				</div>
			</section>
			<section className="section dark-section">
				<div className="shell split">
					<div>
						<p className="eyebrow">Premium fabrication</p>
						<h2>Want the look of a thick slab <em>without the weight?</em></h2>
					</div>
					<div className="reason-copy">
						<p><strong>Built-up porcelain</strong> uses carefully mitred pieces to create the appearance of a much thicker worktop. Where technically suitable, we recommend starting with 12mm porcelain to keep weight sensible while creating a substantial architectural finish.</p>
						<p>It's a premium fabrication method, but on statement islands, waterfall ends and bespoke furniture it can completely transform the design.</p>
					</div>
				</div>
			</section>
			<section className="section cream-band">
				<div className="shell">
					<p className="eyebrow dark">StoneMatch principle</p>
					<h2>Let the material <em>speak for itself.</em></h2>
					<div className="edge-principles">{edgeGuidance.map((edge) => <article key={edge.id}><h3>{edge.name}{edge.premium ? " · Premium" : ""}</h3><p>{edge.recommendation}</p><small>{edge.suitableMaterials.join(" · ")} · {edge.recommendedThickness}</small></article>)}</div>
					<div className="edge-cta">
						<p>Not sure which edge suits your kitchen? Send us your plans or kitchen design and we'll recommend the finish we'd use.</p>
						<a className="button gold" href="/check-my-quote/">Get my worktop options →</a>
						<p><a className="text-link" href="/guides/ogee-vs-bullnose-worktop-edge/">Compare ogee and bullnose edges →</a></p>
						<p><a className="text-link" href="/guides/20mm-vs-30mm-quartz-worktops/">20mm vs 30mm quartz thickness →</a></p>
						<p><a className="text-link" href="/guides/how-much-do-quartz-worktops-cost/">See how the edge affects a quartz worktop price →</a></p>
						<p><a className="text-link" href="/guides/quartz-vs-porcelain-worktops/">How the edge differs on quartz and porcelain →</a></p>
						<p><a className="text-link" href="/guides/porcelain-worktops-pros-cons/">Porcelain worktops: pros and cons →</a></p>
						<p><a className="text-link" href="/guides/waterfall-ends-mitred-build-ups/">Mitred waterfall end panels →</a></p>
					</div>
				</div>
			</section>
			<section className="section light">
				<div className="shell narrow">
					<p className="eyebrow dark">Island ends</p>
					<h2>Mitred waterfall <em>end panels.</em></h2>
					<p className="section-intro">A waterfall end is a separate detail from the worktop edge profile. The surface continues down the end of the island with a mitred joint. A true waterfall end panel means the stone's patternation or veining runs continuously down that mitred end panel. Most end panels are around 900mm long, so an island needs to be around 2250mm to achieve a continuous waterfall effect from a single slab. Longer islands require an extra slab and a lot of care from the fabricator to achieve the true continuous waterfall effect. If you are planning a waterfall island, send your kitchen plan or existing quote. StoneMatch can match you with a fabricator experienced in mitred waterfall joints.</p>
					<p><a className="text-link" href="/guides/waterfall-ends-mitred-build-ups/">Read the waterfall ends guide →</a></p>
				</div>
			</section>
			<GuideFaq faqs={faqs} heading="Worktop edge profiles." />
			<GuideNavigation />
		</Page>
	);
}
