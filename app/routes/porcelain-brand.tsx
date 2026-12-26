import { CatalogueBreadcrumbs, CatalogueBuyingGuides } from "../components/catalogue-navigation";
import { ColourGallery } from "../components/colour-gallery";
import { GuideFaq, faqSchema } from "../components/guide-faq";
import { Page } from "../components/site-shell";
import { brandColourItemList, coloursByBrand } from "../data/brand-colours";
import { getPorcelainBrand, porcelainBrands } from "../data/porcelain-brands";
import { jsonLd, pageMeta } from "../lib/page-meta";

const brandImages = coloursByBrand;
const inspirationLinks: Record<string, { href: string; label: string }> = {
	dekton: { href: "https://www.cosentino.com/en-gb/dekton/worktops/", label: "See official Dekton worktop inspiration" },
	infinity: { href: "https://www.infinitysurfaces.it/en/", label: "Explore official Infinity surfaces" },
	marazzi: { href: "https://www.marazzi.it/the-top/", label: "Explore official Marazzi collections" },
	"atlas-plan": { href: "https://www.atlasplan.com/", label: "Explore official Atlas Plan surfaces" },
	uniceramica: { href: "https://uniceramica.co.uk/", label: "Explore official Uniceramica collection" },
	xtone: { href: "https://www.xtone-surface.com/", label: "Explore official XTONE surfaces" },
	sapienstone: { href: "https://www.sapienstone.com/", label: "Explore official SapienStone surfaces" },
};

function brandTitle(name: string, slug: string) {
	if (slug === "dekton") return "Dekton Worktops | Compare Specification & Quotes | StoneMatch";
	if (slug === "xtone") return "Porcelanosa XTONE Worktops | Compare Quotes | StoneMatch";
	return `${name} Porcelain Worktops | Compare Specification & Quotes | StoneMatch`;
}

function brandDescription(brand: NonNullable<ReturnType<typeof getPorcelainBrand>>) {
	if (brand.slug === "dekton") return "Dekton worktops by Cosentino: formats, thicknesses, heat performance and what to compare on a complete installed quote with StoneMatch.";
	return `${brand.name} porcelain worktops: ${brand.strapline} Compare finishes, thickness, fabrication and the complete installed quote with StoneMatch.`;
}

export function meta({ params }: { params: { slug?: string } }) {
	const brand = getPorcelainBrand(params.slug || "");
	const slug = params.slug || "";
	const canonical = `https://stonematch.co.uk/materials/porcelain/brands/${slug}/`;
	return pageMeta(
		canonical,
		brand ? brandTitle(brand.name, brand.slug) : "Porcelain Brand Worktops | StoneMatch",
		brand ? brandDescription(brand) : "Explore porcelain worktop brands with StoneMatch.",
	);
}

export default function PorcelainBrand({ params }: { params: { slug?: string } }) {
	const brand = getPorcelainBrand(params.slug || "");
	if (!brand) return <Page><section className="page-hero"><div className="shell narrow"><p className="eyebrow">Porcelain catalogue</p><h1>Brand not found.</h1><a className="button gold" href="/materials/porcelain/">Back to Porcelain →</a></div></section></Page>;
	const images = brand.slug === "dekton" ? brandImages.dekton : [];
	const inspiration = inspirationLinks[brand.slug];
	const related = porcelainBrands.filter((item) => item.slug !== "partner-range" && item.slug !== brand.slug);
	const galleryCanonical = `https://stonematch.co.uk/materials/porcelain/brands/${brand.slug}/`;
	const gallerySchema = images.length > 0
		? {
			"@context": "https://schema.org",
			"@graph": [brandColourItemList(images, `${brand.name} colours`, galleryCanonical)],
		}
		: null;
	const faqs: [string, string][] = [
		[`What should I check before choosing ${brand.name}?`, `${brand.summary} Confirm the exact colour, finish and thickness against the current sample or slab before you order.`],
		[`Which finishes and thicknesses does ${brand.name} offer?`, `Published finishes: ${brand.finishes}. Published thicknesses: ${brand.thicknesses}. Availability still varies by colour, so StoneMatch confirms the selected design before quotation.`],
		[`Can StoneMatch compare a ${brand.name} quote?`, `Yes. Send the colour, the kitchen plan and any quote you already hold. We compare the surface with suitable fabrication and installation routes, and we will say if the quote you have is already strong.`],
		["Does the brand name decide the installed price?", "No. The complete job depends on the colour, thickness, edge, cut-outs, splashbacks, templating and fitting. Compare those details like for like."],
	];
	if (brand.slug === "dekton") {
		faqs.unshift(["Is Dekton a porcelain worktop?", "Dekton is an ultra-compact surface from Cosentino, often compared with porcelain and sintered worktops. Treat it as its own product: confirm the colour, thickness, finish and edge with the fabricator rather than assuming a quartz detail will copy across."]);
	}
	return (
		<Page>
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
			{gallerySchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(gallerySchema) }} />}
			<CatalogueBreadcrumbs items={[{ name: "Home", href: "/" }, { name: "Materials", href: "/materials/" }, { name: "Porcelain", href: "/materials/porcelain/" }, { name: brand.name, href: `/materials/porcelain/brands/${brand.slug}/` }]} />
			<section className="page-hero brand-hero">
				<div className="shell narrow">
					<p className="eyebrow">Porcelain · StoneMatch Brand Catalogue</p>
					<h1>{brand.slug === "dekton" ? "Dekton worktops" : `${brand.name} porcelain worktops`}</h1>
					<p className="lead">{brand.strapline} Use this page to understand {brand.name}, then compare the complete installed specification rather than the brand name alone.</p>
					<div className="hero-actions">
						<a className="button gold" href="/check-my-quote/">Find better value on {brand.name} →</a>
						<a className="text-link light-link" href="/materials/porcelain/">Compare porcelain brands →</a>
					</div>
				</div>
			</section>
			<ColourGallery
				colours={images}
				eyebrow="Official UK colour catalogue"
				heading="Dekton colours."
				note="Approved Dekton slab photography from Cosentino’s current UK catalogue. Colour and pattern can vary between slabs and production batches; StoneMatch confirms the exact selected surface before ordering."
				priorityFirst
			/>
			{images.length > 0 && (
				<section className="section cream-band">
					<div className="shell split">
						<div><p className="eyebrow dark">All brand colours</p><h2>Compare more than one <em>catalogue.</em></h2></div>
						<div className="reason-copy dark-copy">
							<p>Search Eclos, Silestone, Dekton and Caesarstone together if you already know the look you want.</p>
							<p><a className="text-link" href="/materials/brand-colours/">Search all brand colours →</a></p>
						</div>
					</div>
				</section>
			)}
			<section className="section light">
				<div className="shell colour-layout">
					<div className="colour-visual">
						{images[0] ? <figure className="brand-feature-image"><img src={images[0].src} alt={images[0].alt} width={images[0].width} height={images[0].height} decoding="async" /><figcaption>{images[0].name}{images[0].finishes.length ? ` · ${images[0].finishes.join(" · ")}` : ""}</figcaption></figure> : <div className="brand-inspiration-panel"><small>OFFICIAL BRAND COLLECTION</small><h3>Explore {brand.name}<br />from the source.</h3><p>StoneMatch links to the manufacturer's current collection rather than displaying an unrelated slab or installation. Choose the colour you like and we will compare the complete installed option.</p>{inspiration && <a className="button gold" href={inspiration.href} target="_blank" rel="noreferrer">{inspiration.label} ↗</a>}</div>}
						<p className="image-note">Choose the exact colour from the current manufacturer collection and StoneMatch will confirm its live specification before ordering.</p>
					</div>
					<div className="colour-spec">
						<p className="eyebrow dark">Brand overview</p>
						<h2>Where it <em>fits.</em></h2>
						<p>{brand.summary}</p>
						<dl>
							<div><dt>Formats</dt><dd>{brand.formats}</dd></div>
							<div><dt>Thickness</dt><dd>{brand.thicknesses}</dd></div>
							<div><dt>Finishes</dt><dd>{brand.finishes}</dd></div>
						</dl>
						<div className="spec-tags">{brand.bestFor.map((item) => <span key={item}>{item}</span>)}</div>
						{brand.note && <p className="spec-note">{brand.note}</p>}
						{brand.website && <a className="text-link" href={brand.website} target="_blank" rel="noreferrer">View the manufacturer's current collection ↗</a>}
					</div>
				</div>
			</section>
			<section className="section cream-band">
				<div className="shell split">
					<div><p className="eyebrow dark">StoneMatch view</p><h2>The slab is only<br /><em>part of the decision.</em></h2></div>
					<div className="reason-copy dark-copy">
						<p>Porcelain fabrication can vary significantly between suppliers. Edge construction, cut-outs, slab yield, pattern positioning, templating and installation all affect the finished result and price.</p>
						<p><strong>StoneMatch compares the complete installed proposition — not simply the cost of the slab.</strong></p>
						<p><a className="text-link" href="/guides/porcelain-worktops-pros-cons/">Porcelain worktops: pros and cons →</a></p>
						<p><a className="text-link" href="/guides/porcelain-worktop-care/">Porcelain worktop care →</a></p>
						<p><a className="text-link" href="/guides/quartz-vs-porcelain-worktops/">Quartz vs porcelain →</a></p>
						{brand.slug === "dekton" && <p><a className="text-link" href="/materials/quartz/brands/silestone/">Silestone by Cosentino →</a></p>}
						{brand.slug === "dekton" && <p><a className="text-link" href="/materials/quartz/brands/eclos/">Eclos by Cosentino →</a></p>}
					</div>
				</div>
			</section>
			<GuideFaq faqs={faqs} heading={`${brand.name} worktops.`} />
			<section className="section cream-band">
				<div className="shell">
					<p className="eyebrow dark">Other porcelain brands</p>
					<h2>Compare more than one <em>collection.</em></h2>
					<div className="material-choices">
						<a className="material-choice dark" href="/materials/porcelain/partner-range/"><strong>Partner Range porcelain</strong><span>Curated large-format surfaces for kitchens and islands.</span><small>Browse colours →</small></a>
						{related.map((item) => <a className="material-choice" href={`/materials/porcelain/brands/${item.slug}/`} key={item.slug}><strong>{item.name}</strong><span>{item.strapline}</span><small>Explore brand →</small></a>)}
					</div>
				</div>
			</section>
			<section className="section dark-section">
				<div className="shell split">
					<div><p className="eyebrow">StoneMatch it</p><h2>Found a colour<br /><em>you love?</em></h2></div>
					<div className="reason-copy">
						<p>Send us the brand and colour — or your existing kitchen worktop quotation. We can compare suitable routes for the material, specification, fabrication and installation to look for a better-value option.</p>
						<a className="button gold" href="/check-my-quote/">Find my saving →</a>
					</div>
				</div>
			</section>
			<CatalogueBuyingGuides material="Porcelain" />
		</Page>
	);
}
