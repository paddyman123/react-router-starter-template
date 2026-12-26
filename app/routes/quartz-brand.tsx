import { CatalogueBreadcrumbs, CatalogueBuyingGuides } from "../components/catalogue-navigation";
import { ColourGallery } from "../components/colour-gallery";
import { GuideFaq, faqSchema } from "../components/guide-faq";
import { Page } from "../components/site-shell";
import { brandColourItemList, coloursByBrand } from "../data/brand-colours";
import { getQuartzBrand, quartzBrands } from "../data/quartz-brands";
import { imageSize } from "../lib/image-size";
import { jsonLd, pageMeta } from "../lib/page-meta";

type BrandImage = { src: string; alt: string; label: string; width?: number; height?: number };
const partnerImages: BrandImage[] = [
	{ src: "/quartz/partner-range/white-dove-installed-1.jpg", alt: "White Dove quartz installed worktop", label: "White Dove · genuine installed project" },
	{ src: "/quartz/partner-range/calacatta-gold-installed-5.webp", alt: "Calacatta Gold quartz installed worktop", label: "Calacatta Gold · genuine installed project" },
	{ src: "/quartz/partner-range/lydia-gold-project-1.webp", alt: "Lydia Gold quartz installed worktop", label: "Lydia Gold · genuine installed project" },
	{ src: "/quartz/partner-range/london-grey-project-4.webp", alt: "London Grey quartz installed worktop", label: "London Grey · genuine installed project" },
	{ src: "/quartz/partner-range/arctic-white.jpg", alt: "Arctic White quartz installed worktop", label: "Arctic White · genuine installed project" },
	{ src: "/quartz/partner-range/arabescato-verde-installed-4.webp", alt: "Arabescato Verde quartz installed worktop", label: "Arabescato Verde · genuine installed project" },
];
const inspirationLinks: Record<string, { href: string; label: string }> = {
	silestone: { href: "https://www.cosentino.com/en-gb/silestone/", label: "Explore official Silestone imagery" },
	eclos: { href: "https://www.cosentino.com/en-gb/eclos/", label: "Explore official Eclos imagery" },
	technistone: { href: "https://www.technistone.com/gallery", label: "Explore official TechniStone gallery" },
	caesarstone: { href: "https://www.caesarstone.co.uk/gallery/", label: "Explore official Caesarstone gallery" },
	"b-stone": { href: "https://bstoneuk.co.uk/material/bquartz/", label: "Explore official BQuartz collection" },
	"unistone-bqs": { href: "https://www.brachot.com/en/brachot-academy/unistone/", label: "Explore official Unistone collection" },
};

function brandTitle(name: string, slug: string) {
	if (slug === "worldwide-stone") return "Worldwide Stones Quartz: Colours, Matching & Quote Check | StoneMatch";
	if (slug === "eclos") return "Eclos Worktops | Cosentino Mineral Surface | StoneMatch";
	const label = /quartz/i.test(name) ? name : `${name} Quartz`;
	return `${label} Worktops | Compare Specification & Quotes | StoneMatch`;
}

function brandDescription(brand: NonNullable<ReturnType<typeof getQuartzBrand>>) {
	if (brand.slug === "worldwide-stone") return "Worldwide Stones quartz colours, how StoneMatch matches a brief, and how to check a quote for the complete installed worktop.";
	if (brand.slug === "eclos") return "Eclos by Cosentino is an inlayered mineral surface with INLAYR 3D design. Compare Eclectic Veins colours, finishes and the complete installed quote with StoneMatch.";
	return `${brand.name} quartz worktops: ${brand.strapline} Compare finishes, thickness, fabrication and the complete installed quote with StoneMatch.`;
}

export function meta({ params }: { params: { slug?: string } }) {
	const brand = getQuartzBrand(params.slug || "");
	const slug = params.slug || "";
	return pageMeta(
		`https://stonematch.co.uk/materials/quartz/brands/${slug}/`,
		brand ? brandTitle(brand.name, brand.slug) : "Quartz Brand Worktops | StoneMatch",
		brand ? brandDescription(brand) : "Explore quartz brands with StoneMatch.",
	);
}

export default function QuartzBrand({ params }: { params: { slug?: string } }) {
	const brand = getQuartzBrand(params.slug || "");
	if (!brand) return <Page><section className="page-hero"><div className="shell narrow"><p className="eyebrow">StoneMatch Quartz</p><h1>Brand not found.</h1><a className="button gold" href="/materials/quartz/">Back to quartz →</a></div></section></Page>;
	const isEclos = brand.slug === "eclos";
	const slabImages = brand.slug === "eclos" || brand.slug === "silestone" || brand.slug === "caesarstone" ? coloursByBrand[brand.slug] : [];
	const images = brand.slug === "partner-range" ? partnerImages : [];
	const inspiration = inspirationLinks[brand.slug];
	const related = quartzBrands.filter((item) => item.slug !== "partner-range" && item.slug !== brand.slug);
	const galleryCanonical = `https://stonematch.co.uk/materials/quartz/brands/${brand.slug}/`;
	const gallerySchema = slabImages.length > 0
		? {
			"@context": "https://schema.org",
			"@graph": [brandColourItemList(slabImages, `${brand.name} colours`, galleryCanonical)],
		}
		: null;
	const faqs: [string, string][] = isEclos
		? [
			["What is Eclos?", "Eclos is Cosentino's inlayered mineral surface. INLAYR technology builds veins, gradients and texture through the thickness of the slab, so the design is visible on the face and on cut edges."],
			["Is Eclos a quartz worktop?", "Cosentino describes Eclos as an inlayered mineral surface, not conventional quartz. Compare it with Silestone, Dekton and other premium surfaces on the exact colour, finish, thickness and fabrication, rather than treating the names as interchangeable."],
			["Is Eclos silica-free?", "Cosentino states that the debut Eclectic Veins collection is formulated with zero crystalline silica. The same guidance notes that traces below 1% can still occur as impurities, and points fabricators to the safety data on osh.cosentino.com."],
			["Which finishes and thicknesses does Eclos offer?", "Cosentino publishes Smooth and Glossy finishes, depending on colour, with 20mm and 30mm thicknesses and a Jumbo format of 327 × 159 cm. Eclos is specified for indoor applications. Heat resistance is published up to 220 °C."],
			["Can StoneMatch compare an Eclos quote?", "Yes. Send the colour, the kitchen plan and any quote you already hold. We compare the surface with suitable fabrication and installation routes, and we will say if the quote you have is already strong."],
		]
		: [
			[`What should I check before choosing ${brand.name}?`, `${brand.summary} Confirm the exact colour, finish and thickness against the current sample or slab before you order.`],
			[`Which finishes and thicknesses does ${brand.name} offer?`, `Published finishes: ${brand.finishes}. Published thicknesses: ${brand.thicknesses}. Availability still varies by colour, so StoneMatch confirms the selected design before quotation.`],
			[`Can StoneMatch compare a ${brand.name} quote?`, `Yes. Send the colour, the kitchen plan and any quote you already hold. We compare the surface with suitable fabrication and installation routes, and we will say if the quote you have is already strong.`],
			["Does the brand name decide the installed price?", "No. The complete job depends on the colour, thickness, edge, cut-outs, splashbacks, templating and fitting. Compare those details like for like."],
		];
	return (
		<Page>
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
			{gallerySchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(gallerySchema) }} />}
			<CatalogueBreadcrumbs items={[{ name: "Home", href: "/" }, { name: "Materials", href: "/materials/" }, { name: "Quartz", href: "/materials/quartz/" }, { name: brand.name, href: `/materials/quartz/brands/${brand.slug}/` }]} />
			<section className="page-hero brand-hero">
				<div className="shell narrow">
					<p className="eyebrow">{isEclos ? "Cosentino · Inlayered mineral surface" : "Quartz · StoneMatch Brand Catalogue"}</p>
					<h1>{isEclos ? "Eclos worktops" : /quartz/i.test(brand.name) ? `${brand.name} worktops` : `${brand.name} quartz worktops`}</h1>
					<p className="lead">{brand.strapline}{brand.slug === "worldwide-stone" ? " Worldwide Stones quartz runs from quiet whites to stronger marble-effect colours, and StoneMatch can match one to the kitchen before you check a quote." : ` Use this page to understand ${brand.name}, then compare the complete installed specification rather than the brand name alone.`}</p>
					<div className="hero-actions">
						<a className="button gold" href="/check-my-quote/">Find better value on {brand.name} →</a>
						<a className="text-link light-link" href="/materials/quartz/">{isEclos ? "Compare related surfaces →" : "Compare quartz brands →"}</a>
					</div>
				</div>
			</section>
			{images.length > 0 && (
				<section className="section light">
					<div className="shell">
						<div className="catalogue-head">
							<div><p className="eyebrow dark">Real installations</p><h2>See it <em>installed.</em></h2></div>
							<a className="text-link" href="/materials/quartz/partner-range/">Explore all Partner Range colours →</a>
						</div>
						<div className="brand-image-gallery">{images.map((image) => {
							const size = imageSize(image.src);
							return <figure key={image.src}><img src={image.src} alt={image.alt} loading="lazy" decoding="async" {...(size || {})} /><figcaption>{image.label}</figcaption></figure>;
						})}</div>
						<p className="image-note">Genuine project photography. Quartz pattern, tone and movement can vary between production batches; always confirm the current physical sample or slab before ordering.</p>
					</div>
				</section>
			)}
			<ColourGallery
				colours={slabImages}
				eyebrow="Official UK colour catalogue"
				heading={isEclos ? "Eclectic Veins, in the slab." : `${brand.name} colours.`}
				note={`Approved ${brand.name} slab photography from the manufacturer’s current UK catalogue. Colour and pattern can vary between slabs and production batches; StoneMatch confirms the exact selected surface before ordering.`}
				priorityFirst
			/>
			{slabImages.length > 0 && (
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
			{isEclos && (
				<section className="section cream-band">
					<div className="shell">
						<p className="eyebrow dark">Why Eclos is different</p>
						<h2>Design through the slab,<br /><em>not only on the face.</em></h2>
						<div className="material-choices">
							<div className="material-choice"><small>INLAYR</small><strong>3D body design</strong><span>Veins, gradients and texture run through the thickness, so cut edges and recesses still show the pattern.</span></div>
							<div className="material-choice"><small>Heat</small><strong>Up to 220 °C</strong><span>Cosentino states that hot cookware can be placed on the surface straight from the hob or oven.</span></div>
							<div className="material-choice"><small>Eclectic Veins</small><strong>Zero crystalline silica</strong><span>The debut collection is formulated with zero crystalline silica, with possible traces below 1% noted by Cosentino.</span></div>
							<div className="material-choice"><small>Indoor use</small><strong>Worktops and interiors</strong><span>Eclos is specified for indoor kitchens, bathrooms, cladding and furniture, in 20mm and 30mm.</span></div>
						</div>
					</div>
				</section>
			)}
			<section className="section light">
				<div className="shell brand-detail">
					<div>
						<p className="eyebrow dark">StoneMatch view</p>
						{brand.slug === "worldwide-stone" ? <h2>Worldwide Stones quartz.<br /><em>Colours, matching and a quote check.</em></h2> : isEclos ? <h2>Eclos by Cosentino.<br /><em>Compare the whole job.</em></h2> : <h2>{brand.name} quartz.<br /><em>Compare the whole job.</em></h2>}
						<p className="brand-summary">{brand.summary}</p>
						{brand.note && <p className="brand-note">{brand.note}</p>}
						{brand.slug === "partner-range" && <a className="button gold" href="/materials/quartz/partner-range/">Browse Partner Range colours →</a>}
						{inspiration && slabImages.length === 0 && <div className="manufacturer-gallery-link"><p><strong>Want to see the full current collection?</strong><br />We link directly to the manufacturer's own imagery so colours and installations are not misrepresented.</p><a className="button gold" href={inspiration.href} target="_blank" rel="noreferrer">{inspiration.label} ↗</a></div>}
						{inspiration && slabImages.length > 0 && <p><a className="text-link" href={inspiration.href} target="_blank" rel="noreferrer">{inspiration.label} ↗</a></p>}
					</div>
					<aside className="brand-facts">
						<div><small>BEST FOR</small>{brand.bestFor.map((item) => <span key={item}>✓ {item}</span>)}</div>
						<dl>
							<div><dt>Material</dt><dd>{isEclos ? "Inlayered mineral surface" : brand.slug === "silestone" ? "Low-silica mineral surface" : "Quartz"}</dd></div>
							<div><dt>Finishes</dt><dd>{brand.finishes}</dd></div>
							<div><dt>Thickness</dt><dd>{brand.thicknesses}</dd></div>
							{isEclos && <div><dt>Format</dt><dd>Jumbo 327 × 159 cm</dd></div>}
						</dl>
						{brand.verified && <p className="verified-spec">✓ Published specification checked</p>}
						{brand.website && <a className="text-link" href={brand.website} target="_blank" rel="noreferrer">Visit manufacturer website ↗</a>}
					</aside>
				</div>
			</section>
			<section className="section cream-band">
				<div className="shell split">
					<div><p className="eyebrow dark">Why StoneMatch?</p><h2>Love the brand?<br /><em>Don't overpay for the job.</em></h2></div>
					<div className="reason-copy dark-copy">
						<p>A premium brand may be exactly the right choice — but the logo alone does not tell you whether the complete quotation represents value.</p>
						<p>We compare the surface you like with suitable fabrication and installation routes to look for better value. If the quote you already have is already strong, we'll tell you.</p>
						<p><a className="text-link" href="/guides/20mm-vs-30mm-quartz-worktops/">20mm vs 30mm quartz worktops →</a></p>
						<p><a className="text-link" href="/guides/how-to-compare-worktop-quotes/">How to compare worktop quotes →</a></p>
						{(brand.slug === "silestone" || isEclos) && <p><a className="text-link" href="/materials/porcelain/brands/dekton/">Compare Dekton worktops →</a></p>}
						{brand.slug === "silestone" && <p><a className="text-link" href="/materials/quartz/brands/eclos/">See Eclos by Cosentino →</a></p>}
						{isEclos && <p><a className="text-link" href="/materials/quartz/brands/silestone/">See Silestone by Cosentino →</a></p>}
					</div>
				</div>
			</section>
			<GuideFaq faqs={faqs} heading={isEclos ? "Eclos worktops." : `${brand.name} quartz worktops.`} />
			<section className="section cream-band">
				<div className="shell">
					<p className="eyebrow dark">{isEclos ? "Related surfaces" : "Other quartz brands"}</p>
					<h2>Compare more than one <em>collection.</em></h2>
					<div className="material-choices">
						<a className="material-choice dark" href="/materials/quartz/partner-range/"><strong>Partner Range quartz</strong><span>Contract, Contract Plus, Vital and Essence colours.</span><small>Browse colours →</small></a>
						{isEclos && <a className="material-choice" href="/materials/porcelain/brands/dekton/"><strong>Dekton</strong><span>Cosentino ultra-compact surface for demanding worktops.</span><small>Explore brand →</small></a>}
						{related.map((item) => <a className="material-choice" href={`/materials/quartz/brands/${item.slug}/`} key={item.slug}><strong>{item.name}</strong><span>{item.strapline}</span><small>Explore brand →</small></a>)}
					</div>
				</div>
			</section>
			<section className="section dark-section">
				<div className="shell split">
					<div><p className="eyebrow">The StoneMatch difference</p><h2>Found a colour you love?<br /><em>Now let's find the value.</em></h2></div>
					<div className="reason-copy">
						<p>Send StoneMatch the exact colour or inspiration. We can then compare availability, thickness, finish, fabrication details and the installed quotation through the right partner.</p>
						<p><strong>You do not have to know which supplier or fabricator to call.</strong></p>
						<a className="button gold" href="/check-my-quote/">Start my match →</a>
					</div>
				</div>
			</section>
			<CatalogueBuyingGuides material="Quartz" />
		</Page>
	);
}
