const areaServed = [
	{ "@type": "AdministrativeArea", name: "West Midlands, England" },
	{ "@type": "AdministrativeArea", name: "Birmingham" },
	{ "@type": "AdministrativeArea", name: "Worcestershire" },
	{ "@type": "AdministrativeArea", name: "Warwickshire" },
	{ "@type": "AdministrativeArea", name: "Staffordshire" },
	{ "@type": "AdministrativeArea", name: "Shropshire" },
	{ "@type": "AdministrativeArea", name: "Leicestershire" },
	{ "@type": "AdministrativeArea", name: "Nottinghamshire" },
	{ "@type": "AdministrativeArea", name: "Derbyshire" },
	{ "@type": "AdministrativeArea", name: "Oxfordshire" },
	{ "@type": "AdministrativeArea", name: "Gloucestershire" },
	{ "@type": "AdministrativeArea", name: "Bristol" },
];

// LocalBusiness for touched pages. No telephone: StoneMatch does not publish a phone number.
export const localBusinessSchema = {
	"@context": "https://schema.org",
	"@type": "LocalBusiness",
	"@id": "https://stonematch.co.uk/#localbusiness",
	name: "StoneMatch",
	legalName: "Deakin Surfaces Limited",
	url: "https://stonematch.co.uk/",
	email: "enquiries@stonematch.co.uk",
	description: "Independent, free, no-deposit like-for-like checks of bespoke quartz, porcelain and natural stone worktop quotes.",
	parentOrganization: { "@id": "https://stonematch.co.uk/#organization" },
	areaServed,
	address: { "@type": "PostalAddress", addressCountry: "GB" },
	sameAs: ["https://www.instagram.com/stonematchuk/"],
};

export const quoteCheckServiceSchema = {
	"@context": "https://schema.org",
	"@type": "Service",
	"@id": "https://stonematch.co.uk/#quote-check",
	name: "Independent worktop quote check",
	serviceType: "Kitchen worktop quote comparison",
	provider: { "@id": "https://stonematch.co.uk/#organization" },
	areaServed,
	description: "A free, like-for-like check of a quartz, porcelain, granite or marble worktop quote before a homeowner pays a deposit.",
	url: "https://stonematch.co.uk/check-my-quote/",
};
