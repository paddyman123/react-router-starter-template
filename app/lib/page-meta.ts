export function pageMeta(canonical: string, title: string, description: string) {
	return [
		{ tagName: "link" as const, rel: "canonical", href: canonical },
		{ title },
		{ name: "description", content: description },
		{ property: "og:title", content: title },
		{ property: "og:description", content: description },
		{ property: "og:url", content: canonical },
	];
}

export function breadcrumbList(items: { name: string; item: string }[]) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: items.map((entry, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: entry.name,
			item: entry.item,
		})),
	};
}

export function jsonLd(data: unknown) {
	return JSON.stringify(data).replace(/</g, "\\u003c");
}
