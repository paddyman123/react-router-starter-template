import { GuideNavigation } from "../components/guide-navigation";
import { Page } from "../components/site-shell";

export function meta() {
	return [
		{ title: "Kitchen Island Worktops: Size, Overhangs & Support | StoneMatch" },
		{ name: "description", content: "Plan a stone kitchen island with seating, slab sizes, overhang supports, cut-outs and access in mind. Compare the complete fabrication specification." },
		{ tagName: "link", rel: "canonical", href: "https://stonematch.co.uk/guides/kitchen-island-worktop-overhangs/" },
		{ property: "og:title", content: "Kitchen Island Worktops: Size, Overhangs & Support | StoneMatch" },
		{ property: "og:description", content: "Plan a stone kitchen island with seating, slab sizes, overhang supports, cut-outs and access in mind. Compare the complete fabrication specification." },
		{ property: "og:url", content: "https://stonematch.co.uk/guides/kitchen-island-worktop-overhangs/" },
	];
}

const schema = {
	"@context": "https://schema.org",
	"@graph": [
		{ "@type": "Article", headline: "Kitchen Island Worktops: Size, Overhangs & Support", mainEntityOfPage: "https://stonematch.co.uk/guides/kitchen-island-worktop-overhangs/", publisher: { "@id": "https://stonematch.co.uk/#organization" } },
		{ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://stonematch.co.uk/" }, { "@type": "ListItem", position: 2, name: "Guides", item: "https://stonematch.co.uk/guides/" }, { "@type": "ListItem", position: 3, name: "Kitchen Island Worktops: Size, Overhangs & Support", item: "https://stonematch.co.uk/guides/kitchen-island-worktop-overhangs/" }] },
	],
};

export default function Guide() {
	return (
		<Page>
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
			<section className="page-hero">
				<div className="shell narrow">
					<p className="eyebrow">StoneMatch Planning Guide</p>
					<h1>Kitchen Island Worktops: Size, Overhangs & Support</h1>
					<p className="lead">Plan a stone kitchen island with seating, slab sizes, overhang supports, cut-outs and access in mind. Compare the complete fabrication specification.</p>
					<a className="button gold" href="/check-my-quote/">Upload my plan & quote →</a>
				</div>
			</section>
			<section className="section light">
				<div className="shell narrow">
					<h2>Start with the whole island footprint</h2>
					<p className="section-intro">Give your supplier the finished worktop length and width, cabinet footprint, seating side and intended edge detail. Include any end panels or waterfall legs. An island dimension measured only across the cabinets can omit a substantial part of the finished surface.</p>
				</div>
			</section>
			<section className="section cream-band">
				<div className="shell narrow">
					<h2>There is no single overhang rule for every stone</h2>
					<p className="section-intro">The permitted projection depends on the exact product, thickness, support arrangement and cut-outs. Manufacturer installation manuals distinguish between different layouts. Have your fabricator confirm the proposed design against the selected material instructions before approving it.</p>
				</div>
			</section>
			<section className="section light">
				<div className="shell narrow">
					<h2>Plan seating and supports together</h2>
					<p className="section-intro">Agree the usable knee space and stool positions alongside the support design. Ask whether brackets, a frame, legs or another support arrangement are required, who supplies them and when they must be fitted. A visually thick mitred edge does not establish the structural capacity of the slab beneath it.</p>
				</div>
			</section>
			<section className="section cream-band">
				<div className="shell narrow">
					<h2>Can the island be made in one piece?</h2>
					<p className="section-intro">Check the usable dimensions of the actual slab, the edge allowance, vein direction, fabrication constraints and delivery access. A one-piece island cannot be promised from cabinet dimensions alone. If a join is needed, review its position and pattern relationship before manufacture.</p>
				</div>
			</section>
			<section className="section light">
				<div className="shell narrow">
					<h2>Waterfall ends and island length</h2>
					<p className="section-intro">A true waterfall end panel means the stone's patternation or veining runs continuously down the mitred end panel. Most end panels are around 900mm long, so an island needs to be around 2250mm to achieve a continuous waterfall effect from a single slab. Longer islands require an extra slab and a lot of care from the fabricator to achieve the true continuous waterfall effect. If you are planning a waterfall island, send your kitchen plan or existing quote. StoneMatch can match you with a fabricator experienced in mitred waterfall joints.</p>
					<p><a className="text-link" href="/guides/waterfall-ends-mitred-build-ups/">Waterfall ends and mitred build-ups →</a></p>
				</div>
			</section>
			<section className="section cream-band">
				<div className="shell narrow">
					<h2>Sinks and hobs change the design</h2>
					<p className="section-intro">A cut-out removes material and can change the support requirements around an overhang. Send appliance specifications and their intended positions with your plan. Ask the fabricator to confirm clearances and supports before the kitchen layout is finalised.</p>
				</div>
			</section>
			<section className="section light">
				<div className="shell narrow">
					<h2>Compare the complete island quotation</h2>
					<p className="section-intro">Include the selected slab, thickness, finished dimensions, edges, cut-outs, supports, waterfall pieces, template and installation. Ask about access requirements and who prepares the support structure. Compare the same finished design across suppliers.</p>
				</div>
			</section>
			<section className="section cream-band">
				<div className="shell narrow">
					<h2>Check the selected product instructions</h2>
					<p>Your fabricator should use the current instructions for your exact product. <a href="https://www.cosentino.com/en-gb/professional/technical-documentation/">Cosentino technical documentation</a> includes separate Silestone and Dekton installation guidance.</p>
					<h2>Related planning guides</h2>
					<p><a className="text-link" href="/guides/worktop-joins-slab-layout/">Joins and slab layout →</a></p>
					<p><a className="text-link" href="/guides/waterfall-ends-mitred-build-ups/">Waterfall ends and mitred build-ups →</a></p>
					<p><a className="text-link" href="/guides/20mm-vs-30mm-quartz-worktops/">20mm vs 30mm Quartz →</a></p>
					<p><a className="text-link" href="/guides/kitchen-worktop-templating/">Kitchen worktop templating →</a></p>
				</div>
			</section>
			<section className="section dark-section">
				<div className="shell narrow">
					<h2>Compare your finished specification.</h2>
					<p className="lead">Send your kitchen plan, preferred material and existing quote. We can help compare the details before you commit.</p>
					<a className="button gold" href="/check-my-quote/">Check my worktop quote →</a>
				</div>
			</section>
			<GuideNavigation />
		</Page>
	);
}
