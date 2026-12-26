import type { BrandSlabImage } from "../data/brand-slabs";

export function BrandSlabGallery({
	images,
	eyebrow,
	heading,
	note,
	priorityFirst = false,
}: {
	images: BrandSlabImage[];
	eyebrow: string;
	heading: string;
	note: string;
	priorityFirst?: boolean;
}) {
	if (images.length === 0) return null;
	return (
		<section className="section light">
			<div className="shell">
				<p className="eyebrow dark">{eyebrow}</p>
				<h2>{heading}</h2>
				<div className="brand-image-gallery brand-slab-gallery">
					{images.map((image, index) => (
						<figure key={image.src}>
							<img
								src={image.src}
								alt={image.alt}
								width={image.width}
								height={image.height}
								decoding="async"
								{...(priorityFirst && index === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
							/>
							<figcaption>{image.label}</figcaption>
						</figure>
					))}
				</div>
				<p className="image-note">{note}</p>
			</div>
		</section>
	);
}
