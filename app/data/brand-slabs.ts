export type BrandSlabImage = {
	src: string;
	alt: string;
	label: string;
	width: number;
	height: number;
};

export const eclosSlabs: BrandSlabImage[] = [
	{ src: "/brands/eclos/sandr-smooth-slab.webp", alt: "Eclos Sandr Smooth inlayered mineral surface slab by Cosentino", label: "Sandr · Smooth", width: 1800, height: 870 },
	{ src: "/brands/eclos/lumer-glossy-slab.webp", alt: "Eclos Lumer Glossy inlayered mineral surface slab by Cosentino", label: "Lumer · Glossy", width: 1800, height: 870 },
	{ src: "/brands/eclos/landr-glossy-slab.webp", alt: "Eclos Landr Glossy inlayered mineral surface slab by Cosentino", label: "Landr · Glossy", width: 1800, height: 870 },
	{ src: "/brands/eclos/tajnar-glossy-slab.webp", alt: "Eclos Tajnar Glossy inlayered mineral surface slab by Cosentino", label: "Tajnar · Glossy", width: 1800, height: 870 },
	{ src: "/brands/eclos/wondr-glossy-slab.webp", alt: "Eclos Wondr Glossy inlayered mineral surface slab by Cosentino", label: "Wondr · Glossy", width: 1800, height: 870 },
	{ src: "/brands/eclos/phantome-smooth-slab.webp", alt: "Eclos Phantome Smooth inlayered mineral surface slab by Cosentino", label: "Phantome · Smooth", width: 1800, height: 870 },
];

export const silestoneSlabs: BrandSlabImage[] = [
	{ src: "/brands/silestone/ethereal-glow-polished-slab.webp", alt: "Silestone Ethereal Glow polished mineral surface slab by Cosentino", label: "Ethereal Glow · Polished", width: 1800, height: 826 },
	{ src: "/brands/silestone/blanc-elysee-polished-slab.webp", alt: "Silestone Blanc Élysée polished mineral surface slab by Cosentino", label: "Blanc Élysée · Polished", width: 1800, height: 870 },
	{ src: "/brands/silestone/miami-white-polished-slab.webp", alt: "Silestone Miami White polished mineral surface slab by Cosentino", label: "Miami White · Polished", width: 1800, height: 814 },
	{ src: "/brands/silestone/lagoon-slab.webp", alt: "Silestone Lagoon mineral surface slab by Cosentino", label: "Lagoon · Polished or Suede", width: 1800, height: 872 },
	{ src: "/brands/silestone/charcoal-soapstone-polished-slab.webp", alt: "Silestone Charcoal Soapstone polished mineral surface slab by Cosentino", label: "Charcoal Soapstone · Polished", width: 1800, height: 842 },
];

export const caesarstoneSlabs: BrandSlabImage[] = [
	{ src: "/brands/caesarstone/calacatta-nuvo-polished-slab.webp", alt: "Caesarstone 5131 Calacatta Nuvo polished worktop slab", label: "5131 Calacatta Nuvo · Polished", width: 1800, height: 850 },
	{ src: "/brands/caesarstone/empira-white-polished-slab.webp", alt: "Caesarstone 5151 Empira White polished worktop slab", label: "5151 Empira White · Polished", width: 1800, height: 850 },
	{ src: "/brands/caesarstone/statuario-maximus-polished-slab.webp", alt: "Caesarstone 5031 Statuario Maximus polished worktop slab", label: "5031 Statuario Maximus · Polished", width: 1800, height: 850 },
	{ src: "/brands/caesarstone/dreamy-carrara-honed-slab.webp", alt: "Caesarstone 5140 Dreamy Carrara honed worktop slab", label: "5140 Dreamy Carrara · Honed", width: 1800, height: 850 },
	{ src: "/brands/caesarstone/taj-royale-polished-slab.webp", alt: "Caesarstone 5212 Taj Royale polished worktop slab", label: "5212 Taj Royale · Polished", width: 1800, height: 850 },
	{ src: "/brands/caesarstone/frosty-carrina-polished-slab.webp", alt: "Caesarstone 5141 Frosty Carrina polished worktop slab", label: "5141 Frosty Carrina · Polished", width: 1800, height: 850 },
];

export const dektonSlabs: BrandSlabImage[] = [
	{ src: "/brands/dekton/aura-slab.webp", alt: "Dekton Aura matte ultra-compact surface slab by Cosentino", label: "Aura · Matte", width: 1800, height: 824 },
	{ src: "/brands/dekton/kelya-slab.webp", alt: "Dekton Kelya matte ultra-compact surface slab by Cosentino", label: "Kelya · Matte", width: 1800, height: 816 },
	{ src: "/brands/dekton/rem-velvet-slab.webp", alt: "Dekton Rem velvet ultra-compact surface slab by Cosentino", label: "Rem · Velvet", width: 1800, height: 810 },
	{ src: "/brands/dekton/kreta-matte-slab.webp", alt: "Dekton Kreta matte ultra-compact surface slab by Cosentino", label: "Kreta · Matte", width: 1800, height: 814 },
	{ src: "/brands/dekton/danae-matte-slab.webp", alt: "Dekton Danae matte ultra-compact surface slab by Cosentino", label: "Danae · Matte", width: 1800, height: 872 },
	{ src: "/brands/dekton/helena-polished-slab.webp", alt: "Dekton Helena polished ultra-compact surface slab by Cosentino", label: "Helena · Polished", width: 1800, height: 824 },
];

export const quartzBrandSlabs: Record<string, BrandSlabImage[]> = {
	eclos: eclosSlabs,
	silestone: silestoneSlabs,
	caesarstone: caesarstoneSlabs,
};

export const porcelainBrandSlabs: Record<string, BrandSlabImage[]> = {
	dekton: dektonSlabs,
};
