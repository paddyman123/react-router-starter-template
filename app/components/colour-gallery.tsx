import { useEffect, useMemo, useState } from "react";
import type { BrandColour } from "../data/brand-colours";

const PAGE_SIZE = 24;

function uniqueSorted(values: string[]) {
	return [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b, "en-GB"));
}

function haystack(colour: BrandColour) {
	return [
		colour.name,
		colour.code,
		colour.collection,
		colour.tone,
		colour.style,
		colour.material,
		colour.brandName,
		colour.finishes.join(" "),
	]
		.join(" ")
		.toLowerCase();
}

export function ColourGallery({
	colours,
	eyebrow,
	heading,
	note,
	showBrandFilter = false,
	priorityFirst = false,
}: {
	colours: BrandColour[];
	eyebrow: string;
	heading: string;
	note: string;
	showBrandFilter?: boolean;
	priorityFirst?: boolean;
}) {
	const [query, setQuery] = useState("");
	const [tone, setTone] = useState("");
	const [finish, setFinish] = useState("");
	const [collection, setCollection] = useState("");
	const [brand, setBrand] = useState("");
	const [material, setMaterial] = useState("");
	const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
	const [activeIndex, setActiveIndex] = useState<number | null>(null);

	const tones = useMemo(() => uniqueSorted(colours.map((colour) => colour.tone)), [colours]);
	const finishes = useMemo(() => uniqueSorted(colours.flatMap((colour) => colour.finishes)), [colours]);
	const collections = useMemo(() => uniqueSorted(colours.map((colour) => colour.collection)), [colours]);
	const brands = useMemo(() => uniqueSorted(colours.map((colour) => colour.brandName)), [colours]);
	const materials = useMemo(() => uniqueSorted(colours.map((colour) => colour.material)), [colours]);
	const showMaterialFilter = materials.length > 1;

	const filtered = useMemo(() => {
		const needle = query.trim().toLowerCase();
		return colours.filter((colour) => {
			if (tone && colour.tone !== tone) return false;
			if (finish && !colour.finishes.includes(finish)) return false;
			if (collection && colour.collection !== collection) return false;
			if (brand && colour.brandName !== brand) return false;
			if (material && colour.material !== material) return false;
			if (needle && !haystack(colour).includes(needle)) return false;
			return true;
		});
	}, [colours, query, tone, finish, collection, brand, material]);

	const filtersActive = Boolean(query || tone || finish || collection || brand || material);
	const shown = filtersActive ? filtered : filtered.slice(0, visibleCount);
	const active = activeIndex === null ? null : filtered[activeIndex] ?? null;

	useEffect(() => {
		setVisibleCount(PAGE_SIZE);
		setActiveIndex(null);
	}, [query, tone, finish, collection, brand, material]);

	useEffect(() => {
		if (activeIndex === null) return;
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "Escape") setActiveIndex(null);
			if (event.key === "ArrowRight") setActiveIndex((current) => (current === null ? current : Math.min(filtered.length - 1, current + 1)));
			if (event.key === "ArrowLeft") setActiveIndex((current) => (current === null ? current : Math.max(0, current - 1)));
		};
		document.body.style.overflow = "hidden";
		window.addEventListener("keydown", onKey);
		return () => {
			document.body.style.overflow = "";
			window.removeEventListener("keydown", onKey);
		};
	}, [activeIndex, filtered.length]);

	if (colours.length === 0) return null;

	const clearFilters = () => {
		setQuery("");
		setTone("");
		setFinish("");
		setCollection("");
		setBrand("");
		setMaterial("");
		setVisibleCount(PAGE_SIZE);
	};

	return (
		<section className="section light colour-gallery-section">
			<div className="shell">
				<p className="eyebrow dark">{eyebrow}</p>
				<h2>{heading}</h2>
				<div className="colour-gallery-toolbar">
					<label className="colour-gallery-search">
						<span>Search colours</span>
						<input
							type="search"
							value={query}
							onChange={(event) => setQuery(event.target.value)}
							placeholder="Name, code, collection or finish"
							autoComplete="off"
						/>
					</label>
					<div className="colour-gallery-filters">
						{showBrandFilter && (
							<label>
								<span>Brand</span>
								<select value={brand} onChange={(event) => setBrand(event.target.value)}>
									<option value="">All brands</option>
									{brands.map((item) => (
										<option key={item} value={item}>{item}</option>
									))}
								</select>
							</label>
						)}
						{showMaterialFilter && (
							<label>
								<span>Material</span>
								<select value={material} onChange={(event) => setMaterial(event.target.value)}>
									<option value="">All materials</option>
									{materials.map((item) => (
										<option key={item} value={item}>{item}</option>
									))}
								</select>
							</label>
						)}
						<label>
							<span>Colour</span>
							<select value={tone} onChange={(event) => setTone(event.target.value)}>
								<option value="">All colours</option>
								{tones.map((item) => (
									<option key={item} value={item}>{item}</option>
								))}
							</select>
						</label>
						{finishes.length > 0 && (
							<label>
								<span>Finish</span>
								<select value={finish} onChange={(event) => setFinish(event.target.value)}>
									<option value="">All finishes</option>
									{finishes.map((item) => (
										<option key={item} value={item}>{item}</option>
									))}
								</select>
							</label>
						)}
						<label>
							<span>Collection</span>
							<select value={collection} onChange={(event) => setCollection(event.target.value)}>
								<option value="">All collections</option>
								{collections.map((item) => (
									<option key={item} value={item}>{item}</option>
								))}
							</select>
						</label>
					</div>
					<div className="colour-gallery-status">
						<p>
							<strong>{filtered.length}</strong> {filtered.length === 1 ? "colour" : "colours"}
							{filtersActive ? " match" : ` in this catalogue`}
							{!filtersActive && filtered.length > shown.length ? ` · showing ${shown.length}` : ""}
						</p>
						{filtersActive && (
							<button type="button" className="colour-gallery-clear" onClick={clearFilters}>
								Clear filters
							</button>
						)}
					</div>
				</div>
				{filtered.length === 0 ? (
					<p className="colour-gallery-empty">No colours match that search. Clear the filters or try a colour name, code or collection.</p>
				) : (
					<div className="colour-gallery-grid">
						{filtered.map((colour, index) => {
							const visible = filtersActive || index < visibleCount;
							const label = [colour.code, colour.name].filter(Boolean).join(" ");
							return (
								<article className="colour-gallery-card" key={`${colour.brand}-${colour.slug}`} hidden={!visible}>
									<a className="colour-gallery-open" href={colour.href}>
										<img
											src={colour.src}
											alt={colour.alt}
											width={colour.width}
											height={colour.height}
											decoding="async"
											{...(priorityFirst && index < 4 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
										/>
										<span className="colour-gallery-card-copy">
											<small>{showBrandFilter ? `${colour.brandName} · ${colour.collection}` : colour.collection}</small>
											<strong>{label}</strong>
											<em>{[colour.tone, colour.finishes.join(" · "), colour.style].filter(Boolean).join(" · ")}</em>
											<b>View colour →</b>
										</span>
									</a>
									<button type="button" className="colour-gallery-preview" onClick={() => setActiveIndex(index)}>
										Quick preview
									</button>
								</article>
							);
						})}
					</div>
				)}
				{!filtersActive && visibleCount < filtered.length && (
					<div className="colour-gallery-more">
						<button type="button" className="button gold" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
							Show more colours
						</button>
					</div>
				)}
				<p className="image-note">{note}</p>
				<noscript>
					<style>{`.colour-gallery-card[hidden]{display:block!important}.colour-gallery-more{display:none!important}`}</style>
				</noscript>
			</div>
			{active && (
				<div className="colour-lightbox" role="dialog" aria-modal="true" aria-labelledby="colour-lightbox-title">
					<button type="button" className="colour-lightbox-backdrop" aria-label="Close slab preview" onClick={() => setActiveIndex(null)} />
					<div className="colour-lightbox-panel">
						<button type="button" className="colour-lightbox-close" onClick={() => setActiveIndex(null)}>
							Close
						</button>
						<img src={active.src} alt={active.alt} width={active.width} height={active.height} />
						<div className="colour-lightbox-copy">
							<p className="eyebrow dark">{active.brandName}{active.collection ? ` · ${active.collection}` : ""}</p>
							<h3 id="colour-lightbox-title">{[active.code, active.name].filter(Boolean).join(" ")}</h3>
							<p>{[active.material, active.tone, active.finishes.join(" · "), active.style].filter(Boolean).join(" · ")}</p>
							<div className="colour-lightbox-nav">
								<button type="button" disabled={activeIndex === 0} onClick={() => setActiveIndex((current) => (current === null ? current : Math.max(0, current - 1)))}>
									Previous
								</button>
								<button type="button" disabled={activeIndex === filtered.length - 1} onClick={() => setActiveIndex((current) => (current === null ? current : Math.min(filtered.length - 1, current + 1)))}>
									Next
								</button>
							</div>
							<a className="button gold" href={active.href}>Open colour page →</a>
							<a className="text-link" href="/check-my-quote/">Check a quote for this colour →</a>
						</div>
					</div>
				</div>
			)}
		</section>
	);
}
