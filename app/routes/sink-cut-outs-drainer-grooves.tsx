import { GuideFaq, faqSchema } from "../components/guide-faq";
import { GuideMetadata } from "../components/guide-metadata";
import { GuideNavigation } from "../components/guide-navigation";
import { Page } from "../components/site-shell";

const canonical = "https://stonematch.co.uk/guides/sink-cut-outs-drainer-grooves/";
const title = "Sink Cut-Outs & Drainer Grooves in Stone Worktops | StoneMatch";
const description = "Plan sink cut-outs and drainer grooves before stone worktop templating. Compare undermount, inset and flush sinks, tap holes and what the quote should include.";

const faqs: [string, string][] = [
	["When should the sink be chosen?", "Before the stone is cut. The sink model and whether it is inset, undermount or flush-mounted decide the opening, the finished edge and the supports. Changing the sink after templating can mean a revised template or a replacement piece."],
	["What should an undermount sink cut-out include?", "Ask whether the quote includes the finished internal edge, the agreed sink reveal, and the sink support arrangement. An undermount opening is a different specification from an inset sink whose rim hides the cut."],
	["Do drainer grooves need to be on the quote?", "Yes. Specify the side of the sink, the number of grooves and the intended position. Grooves and a recessed draining area are different details, so ask for the exact option to be shown on the quote and the template drawing."],
	["Can porcelain have the same sink details as quartz?", "Not always. Machining can expose a different body colour beneath a printed porcelain surface. Ask to see a representative finished cut-out or groove for the selected product before approving it."],
	["What should be on site at templating?", "Have the sink and hob on site unless the fabricator has expressly agreed another arrangement. Confirm the sink model, mounting type, cut-out position, reveal, tap holes and drainer details in writing."],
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

export default function Guide() {
	return (
		<Page>
			<GuideMetadata title="Sink Cut-Outs & Drainer Grooves in Stone Worktops" canonical={canonical} />
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
			<section className="page-hero">
				<div className="shell narrow">
					<p className="eyebrow">StoneMatch Planning Guide</p>
					<h1>Sink cut-outs and drainer grooves.<br /><em>Plan them before the stone is cut.</em></h1>
					<p className="lead">Plan undermount, inset and flush-mounted sinks, tap holes and drainer grooves before stone worktop templating. Know what to include in your quote so the opening, the finished edge and the draining detail are not left until fitting day.</p>
					<a className="button gold" href="/check-my-quote/">Upload my plan & quote →</a>
				</div>
			</section>
			<section className="section light"><div className="shell narrow"><h2>Choose the sink before the stone is cut</h2><p className="section-intro">The sink model and installation type determine the opening and finishing required. An inset sink has a rim above the worktop. An undermount sits below it and exposes the stone edge around the opening. A flush-mounted sink needs a recess matched to the selected model. Confirm compatibility with both the sink supplier and fabricator before ordering.</p></div></section>
			<section className="section cream-band"><div className="shell narrow"><h2>What does an undermount cut-out include?</h2><p className="section-intro">Ask whether your quotation includes the finished internal edge, the agreed sink reveal and the sink support arrangement. A sink fitted below the surface is a different specification from an opening hidden by an inset rim. Confirm who supplies and fits the sink, who provides its supports and who reconnects the plumbing.</p></div></section>
			<section className="section light"><div className="shell narrow"><h2>Decide on drainer grooves at quotation stage</h2><p className="section-intro">If you want grooves, specify the side of the sink, quantity and intended position. Ask the fabricator whether the detail is suitable for your chosen material and thickness and how drainage will be achieved. Grooves and a recessed draining area are different details: ask for the exact option to be shown on the quote and template drawing.</p></div></section>
			<section className="section cream-band"><div className="shell narrow"><h2>Porcelain needs a material-specific decision</h2><p className="section-intro">Do not assume a detail offered in Quartz is available in every Porcelain surface. Machining can expose a different body colour beneath a printed surface. Ask to see a representative finished cut-out or groove detail for the selected product before approving it.</p></div></section>
			<section className="section light"><div className="shell narrow"><h2>Tap holes and cabinet clearances</h2><p className="section-intro">Send the exact tap, sink and accessory models, including any filtered-water tap or soap dispenser. Check bowl clearance within the cabinet and leave the fabricator to confirm hole positions, edge distances and supporting arrangements against the relevant manufacturer instructions.</p></div></section>
			<section className="section cream-band"><div className="shell narrow"><h2>Before you approve the template</h2><p className="section-intro">Confirm the sink model, mounting type, cut-out position, reveal, tap holes and drainer details in writing. Have the sink and hob on site unless your fabricator has expressly agreed another arrangement. Later changes can require a revised template or replacement piece.</p></div></section>
			<section className="section light">
				<div className="shell narrow">
					<h2>Check the selected product instructions</h2>
					<p>Your fabricator should use the current instructions for your exact product. <a href="https://www.cosentino.com/en-gb/professional/technical-documentation/">Cosentino technical documentation</a> includes separate Silestone and Dekton installation guidance.</p>
					<h2>Related planning guides</h2>
					<p><a className="text-link" href="/guides/kitchen-worktop-templating/">Kitchen worktop templating →</a></p>
					<p><a className="text-link" href="/guides/how-to-compare-worktop-quotes/">Compare complete worktop quotes →</a></p>
					<p><a className="text-link" href="/guides/quartz-vs-porcelain-worktops/">Quartz vs Porcelain →</a></p>
					<p><a className="text-link" href="/guides/porcelain-worktops-pros-cons/">Porcelain worktops: pros and cons →</a></p>
					<p><a className="text-link" href="/guides/20mm-vs-30mm-quartz-worktops/">20mm vs 30mm quartz worktops →</a></p>
				</div>
			</section>
			<GuideFaq faqs={faqs} heading="Sink cut-outs and drainer grooves." />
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
