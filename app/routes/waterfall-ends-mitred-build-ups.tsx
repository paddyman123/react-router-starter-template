import { GuideFaq, faqSchema } from "../components/guide-faq";
import { GuideMetadata } from "../components/guide-metadata";
import { GuideNavigation } from "../components/guide-navigation";
import { Page } from "../components/site-shell";
import { pageMeta } from "../lib/page-meta";

const canonical = "https://stonematch.co.uk/guides/waterfall-ends-mitred-build-ups/";
const title = "Waterfall Ends & Mitred Worktop Build-Ups Explained | StoneMatch";
const description = "A true mitred waterfall end panel carries the stone's pattern continuously down the island. Most end panels are around 900mm long, so an island needs to be around 2250mm for a continuous waterfall from a single slab.";

const faqs: [string, string][] = [
	["What is a true mitred waterfall end panel?", "A waterfall end continues the worktop down the side of an island with a mitred joint. A true waterfall end panel means the stone's patternation or veining runs continuously down that mitred end panel."],
	["How long does an island need to be for a continuous waterfall from one slab?", "Most end panels are around 900mm long, so an island needs to be around 2250mm to achieve a continuous waterfall effect from a single slab."],
	["What if the island is longer?", "Longer islands require an extra slab and a lot of care from the fabricator to achieve the true continuous waterfall effect."],
	["Should waterfall ends be named on the quote?", "Yes. Ask for the waterfall ends, the mitred joints, and whether the pattern is planned to run continuously down the end panel. If you are planning a waterfall island, send your kitchen plan or existing quote so StoneMatch can match you with a fabricator experienced in mitred waterfall joints."],
];

export function meta() {
	return pageMeta(canonical, title, description);
}

export default function BuildUps() {
	return (
		<Page>
			<GuideMetadata title="Waterfall Ends and Mitred Worktop Build-Ups" canonical={canonical} description={description} />
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
			<section className="page-hero">
				<div className="shell narrow">
					<p className="eyebrow">StoneMatch Fabrication Guide</p>
					<h1>Waterfall ends & mitred build-ups.<br /><em>Make the stone architectural.</em></h1>
					<p className="lead">A mitred detail can create the appearance of a much thicker worktop, or continue the surface vertically down an island. A true waterfall end panel carries the stone's patternation and veining continuously down that mitred end.</p>
					<a className="button gold" href="/guides/worktop-edge-profiles/">Compare edge details →</a>
				</div>
			</section>
			<section className="section light">
				<div className="shell">
					<div className="material-choices">
						<div className="material-choice dark"><small>Built-up edge</small><strong>More visual thickness</strong><span>A mitred fascia can create a deeper-looking edge without using a solid slab at that full thickness.</span></div>
						<div className="material-choice"><small>Waterfall end</small><strong>Vertical continuation</strong><span>The surface continues down the end of an island or run, creating a strong architectural frame.</span></div>
						<div className="material-choice"><small>Pattern</small><strong>Vein alignment matters</strong><span>With directional materials, the relationship between horizontal and vertical pieces should be considered during slab layout.</span></div>
						<div className="material-choice"><small>Fabrication</small><strong>Skill matters</strong><span>Mitres, reinforcement, handling and installation require suitable material knowledge and fabrication capability.</span></div>
					</div>
				</div>
			</section>
			<section className="section cream-band">
				<div className="shell narrow">
					<p className="eyebrow dark">Mitred waterfall end panels</p>
					<h2>The pattern should continue<br /><em>down the end panel.</em></h2>
					<p className="section-intro">A waterfall end continues the worktop down the side of an island or run, joined with a mitre. A true waterfall end panel means the stone's patternation or veining runs continuously down the mitred end panel. This is planned at slab layout, so the pattern leaving the worktop continues down the mitred end. With a veined material, that continuity is the detail people notice once the island is fitted.</p>
					<p><a className="text-link" href="/guides/worktop-joins-slab-layout/">Joins, slab layout and vein matching →</a></p>
					<p><a className="text-link" href="/guides/kitchen-island-worktop-overhangs/">Kitchen island worktops, size and overhangs →</a></p>
				</div>
			</section>
			<section className="section light">
				<div className="shell narrow">
					<p className="eyebrow dark">Island length and slab use</p>
					<h2>A continuous waterfall<br /><em>depends on the island length.</em></h2>
					<p className="section-intro">Most end panels are around 900mm long, so an island needs to be around 2250mm to achieve a continuous waterfall effect from a single slab. Longer islands require an extra slab and a lot of care from the fabricator to achieve the true continuous waterfall effect. Give your supplier the finished island length, the waterfall ends you want, and whether a continuous pattern is part of the design. Those details belong on the quote with the slab, the mitres and the installation.</p>
				</div>
			</section>
			<section className="section cream-band">
				<div className="shell split">
					<div>
						<p className="eyebrow dark">Worth paying for?</p>
						<h2>Only where the detail<br /><em>earns its place.</em></h2>
					</div>
					<div className="reason-copy dark-copy">
						<p>A feature island may justify additional fabrication. On a less visible run, a standard edge may deliver better value. StoneMatch looks at where extra spend will actually change the finished kitchen.</p>
						<p><a className="text-link" href="/guides/ogee-vs-bullnose-worktop-edge/">Ogee vs Bullnose →</a></p>
						<p><a className="text-link" href="/guides/20mm-vs-30mm-quartz-worktops/">20mm vs 30mm Quartz →</a></p>
					</div>
				</div>
			</section>
			<GuideFaq faqs={faqs} heading="Waterfall ends and mitred panels." />
			<section className="section dark-section">
				<div className="shell split">
					<div>
						<p className="eyebrow">Planning a waterfall island?</p>
						<h2>Send the plan<br /><em>before committing.</em></h2>
					</div>
					<div className="reason-copy">
						<p>If you are planning a waterfall island, send your kitchen plan or existing quote. StoneMatch can match you with a fabricator experienced in mitred waterfall joints.</p>
						<a className="button gold" href="/check-my-quote/">Send us the kitchen plan →</a>
					</div>
				</div>
			</section>
			<GuideNavigation />
		</Page>
	);
}
