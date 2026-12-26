import { GuideFaq, faqSchema } from "../components/guide-faq";
import { GuideMetadata } from "../components/guide-metadata";
import { GuideNavigation } from "../components/guide-navigation";
import { Page } from "../components/site-shell";
import { pageMeta } from "../lib/page-meta";

const canonical = "https://stonematch.co.uk/guides/granite-and-marble-worktop-care/";
const title = "Granite and Marble Worktop Care: Sealing, Cleaning & Etching | StoneMatch";
const description = "How to care for granite and marble kitchen worktops: sealing, everyday cleaning, heat, etching and why advice must match the exact stone and finish.";

const faqs: [string, string][] = [
	["Does every granite worktop need sealing?", "No. Some granites are sealed and some need sealing again later. It depends on the stone and the finish. Ask for the care note for the slabs you reserved, not a blanket timetable."],
	["Why does marble etch?", "Marble can react with acids such as lemon, vinegar and some cleaners. An etch is a dull mark in the surface, not always a stain. Wipe spills promptly and use the cleaner recommended for that stone."],
	["Can I use quartz cleaner on granite or marble?", "Do not assume so. Natural stone care is product-specific. A cleaner that is fine on quartz can dull or mark a honed or polished natural surface."],
	["Should I cut or rest hot pans on granite?", "Granite often copes with pan heat better than quartz, but it is still not a chopping board. Use a board for knives and follow the care note for that stone."],
	["What should I keep after installation?", "The fabricator contact, the care guide for the selected stone, slab references and the handover record. Photograph a persistent mark before trying a treatment you cannot verify."],
];

export function meta() {
	return pageMeta(canonical, title, description);
}

export default function NaturalStoneCare() {
	return (
		<Page>
			<GuideMetadata title="Granite and Marble Worktop Care" canonical={canonical} description={description} />
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
			<section className="page-hero">
				<div className="shell narrow">
					<p className="eyebrow">StoneMatch Installation & Care</p>
					<h1>Granite and marble worktop care.<br /><em>Match the advice to the stone.</em></h1>
					<p className="lead">Granite and marble are natural. Care depends on the exact slab, the finish and whether the stone has been sealed. Quartz and porcelain have their own guides. Do not copy those routines onto natural stone.</p>
					<a className="button gold" href="/check-my-quote/">Compare my natural-stone project →</a>
				</div>
			</section>
			<section className="section light">
				<div className="shell narrow">
					<h2>Start with the selected slab</h2>
					<p className="section-intro">Ask for the care instructions for the stone and finish you reserved. Polished, honed and leathered surfaces do not all behave the same. Keep that note with the handover documents.</p>
				</div>
			</section>
			<section className="section cream-band">
				<div className="shell narrow">
					<h2>Sealing is stone-specific</h2>
					<p className="section-intro">The Natural Stone Institute explains that sealing can improve resistance to moisture and spills in suitable stones, while requirements vary. Ask whether your granite or marble needs sealing, who applies it, and what the fabricator recommends afterwards. Do not apply a sealer you cannot verify.</p>
				</div>
			</section>
			<section className="section light">
				<div className="shell narrow">
					<h2>Everyday cleaning</h2>
					<p className="section-intro">Wipe spills promptly. Use a mild cleaner recommended for that stone and finish, then dry the surface. Avoid abrasive pads and harsh chemicals unless the care note says they are suitable. Identify a mark before treating it.</p>
				</div>
			</section>
			<section className="section cream-band">
				<div className="shell narrow">
					<h2>Marble etching and patina</h2>
					<p className="section-intro">Marble can etch from acids and may develop a patina with use. For some kitchens that character is part of the appeal. For others, quartz or porcelain is a better fit. Decide that before you reserve the slab, not after the first lemon mark.</p>
				</div>
			</section>
			<section className="section light">
				<div className="shell narrow">
					<h2>Heat, knives and edges</h2>
					<p className="section-intro">Granite is often chosen because it copes more calmly with pan heat than quartz. It is still not a chopping board. Edges, corners and sink cut-outs are where a hard knock is most likely to chip the piece.</p>
				</div>
			</section>
			<section className="section cream-band">
				<div className="shell narrow">
					<h2>Related guides</h2>
					<p><a className="text-link" href="/materials/granite/">Granite worktops →</a></p>
					<p><a className="text-link" href="/materials/marble/">Marble worktops →</a></p>
					<p><a className="text-link" href="/guides/choosing-natural-stone-slabs/">Choosing marble and granite slabs →</a></p>
					<p><a className="text-link" href="/guides/quartz-worktop-care/">Quartz worktop care →</a></p>
					<p><a className="text-link" href="/guides/porcelain-worktop-care/">Porcelain worktop care →</a></p>
					<h2>Further reading</h2>
					<p><a href="https://www.naturalstoneinstitute.org/consumers/sealing-stone/">Natural Stone Institute: sealing natural stone</a></p>
				</div>
			</section>
			<GuideFaq faqs={faqs} heading="Granite and marble care, in short." />
			<section className="section dark-section">
				<div className="shell narrow">
					<h2>Compare the complete natural-stone job.</h2>
					<p className="lead">Send the slab details, kitchen plan and any quote you already hold. We can compare fabrication, layout, templating and fitting like for like.</p>
					<a className="button gold" href="/check-my-quote/">Upload my plan & quote →</a>
				</div>
			</section>
			<GuideNavigation />
		</Page>
	);
}
