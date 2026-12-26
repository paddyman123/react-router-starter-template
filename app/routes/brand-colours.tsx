import { CatalogueBreadcrumbs } from "../components/catalogue-navigation";
import { ColourGallery } from "../components/colour-gallery";
import { Page } from "../components/site-shell";
import { brandColours } from "../data/brand-colours";
import { pageMeta } from "../lib/page-meta";

const canonical = "https://stonematch.co.uk/materials/brand-colours/";
const title = "Brand Worktop Colours | Eclos, Silestone, Dekton & Caesarstone | StoneMatch";
const description = "Search and filter the current UK colour catalogues for Eclos, Silestone, Dekton and Caesarstone, then check the complete installed quote with StoneMatch.";

export function meta() {
	return pageMeta(canonical, title, description);
}

export default function BrandColours() {
	const schema = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "CollectionPage",
				name: "Brand worktop colours",
				url: canonical,
				description,
				publisher: { "@id": "https://stonematch.co.uk/#organization" },
			},
			{
				"@type": "BreadcrumbList",
				itemListElement: [
					{ "@type": "ListItem", position: 1, name: "Home", item: "https://stonematch.co.uk/" },
					{ "@type": "ListItem", position: 2, name: "Materials", item: "https://stonematch.co.uk/materials/" },
					{ "@type": "ListItem", position: 3, name: "Brand colours", item: canonical },
				],
			},
		],
	};
	return (
		<Page>
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
			<CatalogueBreadcrumbs items={[{ name: "Home", href: "/" }, { name: "Materials", href: "/materials/" }, { name: "Brand colours", href: "/materials/brand-colours/" }]} />
			<section className="page-hero">
				<div className="shell narrow">
					<p className="eyebrow">StoneMatch brand catalogues</p>
					<h1>Search brand worktop colours.<br /><em>Then compare the installed job.</em></h1>
					<p className="lead">Browse the current UK colour catalogues for Eclos, Silestone, Dekton and Caesarstone. Filter by brand, colour, finish or collection, open a slab, then let StoneMatch compare the complete installed specification.</p>
					<div className="hero-actions">
						<a className="button gold" href="/check-my-quote/">Check my quote →</a>
						<a className="text-link light-link" href="/materials/">Back to materials →</a>
					</div>
				</div>
			</section>
			<ColourGallery
				colours={brandColours}
				eyebrow="UK brand catalogues"
				heading="All brand colours."
				note="Official UK catalogue slab photography from Cosentino and Caesarstone. Colour and pattern can vary between slabs and production batches; StoneMatch confirms the exact selected surface before ordering."
				showBrandFilter
				priorityFirst
			/>
			<section className="section cream-band">
				<div className="shell">
					<p className="eyebrow dark">Brand pages</p>
					<h2>Open one <em>collection.</em></h2>
					<div className="material-choices">
						<a className="material-choice" href="/materials/quartz/brands/eclos/"><strong>Eclos</strong><span>Cosentino inlayered mineral surface.</span><small>Browse Eclos colours →</small></a>
						<a className="material-choice" href="/materials/quartz/brands/silestone/"><strong>Silestone</strong><span>Cosentino low-silica mineral surface.</span><small>Browse Silestone colours →</small></a>
						<a className="material-choice" href="/materials/porcelain/brands/dekton/"><strong>Dekton</strong><span>Cosentino ultra-compact surface.</span><small>Browse Dekton colours →</small></a>
						<a className="material-choice" href="/materials/quartz/brands/caesarstone/"><strong>Caesarstone</strong><span>Quartz, Fusion and porcelain worktop colours.</span><small>Browse Caesarstone colours →</small></a>
					</div>
				</div>
			</section>
		</Page>
	);
}
