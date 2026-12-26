import { CatalogueBreadcrumbs, CatalogueBuyingGuides } from "../components/catalogue-navigation";
import { Page } from "../components/site-shell";
import {
	SITE_ORIGIN,
	brandCategoryName,
	brandCategoryPath,
	brandColourDescription,
	brandColourEnquiryHref,
	brandColourLabel,
	brandColourTitle,
	brandPagePath,
	getBrandColour,
	relatedBrandColours,
	type BrandColour,
} from "../data/brand-colours";
import { getPorcelainBrand } from "../data/porcelain-brands";
import { getQuartzBrand } from "../data/quartz-brands";
import { jsonLd, pageMeta } from "../lib/page-meta";

function brandSpecs(colour: BrandColour) {
	if (colour.brand === "dekton") {
		const brand = getPorcelainBrand("dekton");
		return {
			finishes: brand?.finishes,
			thicknesses: brand?.thicknesses,
			formats: brand?.formats,
			note: brand?.note,
		};
	}
	const brand = getQuartzBrand(colour.brand);
	return {
		finishes: brand?.finishes,
		thicknesses: brand?.thicknesses,
		formats: colour.brand === "eclos" ? "Jumbo 327 × 159 cm" : undefined,
		note: brand?.note,
	};
}

export function meta({ params }: { params: { brand?: string; colour?: string } }) {
	const colour = getBrandColour(params.brand || "", params.colour || "");
	if (!colour) {
		return pageMeta(
			`${SITE_ORIGIN}/materials/brand-colours/`,
			"Brand Worktop Colour | StoneMatch",
			"Explore Eclos, Silestone, Dekton and Caesarstone worktop colours with StoneMatch.",
		);
	}
	return pageMeta(`${SITE_ORIGIN}${colour.href}`, brandColourTitle(colour), brandColourDescription(colour));
}

export default function BrandColourPage({ params }: { params: { brand?: string; colour?: string } }) {
	const colour = getBrandColour(params.brand || "", params.colour || "");
	if (!colour) {
		return (
			<Page>
				<section className="page-hero">
					<div className="shell narrow">
						<p className="eyebrow">StoneMatch brand catalogues</p>
						<h1>Colour not found.</h1>
						<a className="button gold" href="/materials/brand-colours/">Back to brand colours →</a>
					</div>
				</section>
			</Page>
		);
	}

	const label = brandColourLabel(colour);
	const specs = brandSpecs(colour);
	const related = relatedBrandColours(colour);
	const quoteHref = brandColourEnquiryHref(colour);
	const brandHref = brandPagePath(colour);
	const categoryHref = brandCategoryPath(colour);
	const categoryName = brandCategoryName(colour);
	const canonical = `${SITE_ORIGIN}${colour.href}`;
	const imageUrl = `${SITE_ORIGIN}${colour.src}`;
	const description = brandColourDescription(colour);
	const schema = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Product",
				name: `${colour.brandName} ${label}`,
				brand: { "@type": "Brand", name: colour.brandName },
				material: colour.material,
				image: imageUrl,
				description,
				url: canonical,
				category: colour.collection,
				color: colour.tone,
			},
			{
				"@type": "ImageObject",
				contentUrl: imageUrl,
				url: imageUrl,
				name: colour.alt,
				description: colour.alt,
				width: colour.width,
				height: colour.height,
			},
		],
	};

	return (
		<Page>
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
			<CatalogueBreadcrumbs
				items={[
					{ name: "Home", href: "/" },
					{ name: "Materials", href: "/materials/" },
					{ name: categoryName, href: categoryHref },
					{ name: colour.brandName, href: brandHref },
					{ name: label, href: colour.href },
				]}
			/>
			<section className="page-hero colour-hero">
				<div className="shell narrow">
					<p className="eyebrow">{colour.brandName} · {colour.collection}</p>
					<h1>{colour.brandName} {label} worktop</h1>
					<p className="lead">
						{colour.brandName} {label} is a {colour.tone.toLowerCase()} {colour.material.toLowerCase()} from the {colour.collection} collection
						{colour.finishes.length ? `, published with a ${colour.finishes.join(" and ")} finish` : ""}.
						{" "}Compare the complete installed specification with StoneMatch before you commit.
					</p>
					<div className="colour-actions">
						<a className="button gold" href={quoteHref}>Check a quote for this colour →</a>
						<a className="text-link light-link" href={brandHref}>Back to {colour.brandName} colours →</a>
					</div>
					<p>
						<a className="text-link light-link" href="/materials/brand-colours/">Search all brand colours →</a>
					</p>
				</div>
			</section>
			<section className="section light">
				<div className="shell colour-layout">
					<div className="colour-visual">
						<figure className="brand-feature-image brand-colour-slab">
							<img
								src={colour.src}
								alt={colour.alt}
								width={colour.width}
								height={colour.height}
								fetchPriority="high"
								decoding="async"
							/>
							<figcaption>{colour.brandName} {label} · approved UK catalogue slab photography</figcaption>
						</figure>
						<p className="image-note">
							Approved {colour.brandName} slab photography. Colour and pattern can vary between slabs and production batches, so confirm the current physical sample or slab before ordering.
						</p>
					</div>
					<div className="colour-spec">
						<p className="eyebrow dark">Catalogue details</p>
						<h2>Know what you’re <em>choosing.</em></h2>
						<p>
							These details come from the current UK {colour.brandName} catalogue held by StoneMatch. Availability, finish and thickness are confirmed against the selected slab before quotation.
						</p>
						<dl>
							<div><dt>Brand</dt><dd>{colour.brandName}</dd></div>
							<div><dt>Material</dt><dd>{colour.material}</dd></div>
							<div><dt>Collection</dt><dd>{colour.collection}</dd></div>
							{colour.code && <div><dt>Code</dt><dd>{colour.code}</dd></div>}
							<div><dt>Colour family</dt><dd>{colour.tone}</dd></div>
							<div><dt>Style</dt><dd>{colour.style}</dd></div>
							{colour.finishes.length > 0 && <div><dt>Finish</dt><dd>{colour.finishes.join(" · ")}</dd></div>}
							{specs.thicknesses && <div><dt>Thickness</dt><dd>{specs.thicknesses}</dd></div>}
							{specs.formats && <div><dt>Format</dt><dd>{specs.formats}</dd></div>}
						</dl>
						{specs.finishes && <p className="spec-note">Published {colour.brandName} finishes: {specs.finishes}. {specs.note}</p>}
						<div className="colour-actions">
							<a className="button gold" href={quoteHref}>Check my quote →</a>
							<a className="text-link" href={brandHref}>All {colour.brandName} colours →</a>
						</div>
					</div>
				</div>
			</section>
			{related.length > 0 && (
				<section className="section cream-band">
					<div className="shell">
						<div className="catalogue-head">
							<div>
								<p className="eyebrow dark">Related colours</p>
								<h2>More from <em>{colour.brandName}.</em></h2>
							</div>
							<a className="text-link" href={brandHref}>View all {colour.brandName} colours →</a>
						</div>
						<div className="related-colours">
							{related.map((item) => (
								<a href={item.href} key={item.slug}>
									<div className="related-project-image">
										<img src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" />
									</div>
									<strong>{brandColourLabel(item)}</strong>
									<span>{[item.collection, item.tone, item.finishes.join(" · ")].filter(Boolean).join(" · ")}</span>
								</a>
							))}
						</div>
					</div>
				</section>
			)}
			<section className="section dark-section">
				<div className="shell split">
					<div>
						<p className="eyebrow">Ready to compare?</p>
						<h2>Like {colour.name}?<br /><em>Check the installed job.</em></h2>
					</div>
					<div className="reason-copy">
						<p>Send StoneMatch the colour, the kitchen plan and any quote you already hold. We compare the complete installed specification and will say if the quote you have is already strong.</p>
						<div className="colour-actions">
							<a className="button gold" href={quoteHref}>Check my quote →</a>
							<a className="text-link light-link" href="/materials/brand-colours/">Search all brand colours →</a>
						</div>
					</div>
				</div>
			</section>
			<CatalogueBuyingGuides material={categoryName === "Porcelain" ? "Porcelain" : "Quartz"} />
		</Page>
	);
}
