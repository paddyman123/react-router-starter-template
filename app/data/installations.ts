export type InstallPhoto = {
 src: string;
 width: number;
 height: number;
 alt: string;
 caption: string;
};

export type InstallSpec = {
 label: string;
 value: string;
};

export type RelatedArea = {
 href: string;
 label: string;
};

export type Installation = {
 slug: string;
 title: string;
 metaTitle: string;
 metaDescription: string;
 place: string;
 location: string;
 postcode: string;
 locality: string;
 region: string;
 stone: string;
 summary: string;
 outcome: string;
 outcomeFigure?: string;
 outcomeLabel?: string;
 specs: InstallSpec[];
 photos: InstallPhoto[];
 /** Area-page slugs that should cross-link this job. */
 areaPages: string[];
 relatedAreas: RelatedArea[];
};

export type ShareImage = {
 url: string;
 alt: string;
 width: number;
 height: number;
 type: string;
};

const PHOTO_WIDTH = 1600;
const PHOTO_HEIGHT = 1200;

function photo(file: string, alt: string, caption: string): InstallPhoto {
 return {
  src: `/installations/${file}`,
  width: PHOTO_WIDTH,
  height: PHOTO_HEIGHT,
  alt,
  caption,
 };
}

export const matchProcess: { step: string; title: string; copy: string }[] = [
 { step: "01", title: "Send the plan", copy: "Send the kitchen plan, or a quote you already hold, with the postcode." },
 { step: "02", title: "Matched quote", copy: "StoneMatch matches the job to a fabricator who covers that area. The quote is for the worktops on your plan." },
 { step: "03", title: "Deposit", copy: "When you accept the quote, the deposit agreed on it is taken." },
 { step: "04", title: "Laser template", copy: "The fabricator laser-templates the worktops once the kitchen units are fixed." },
 { step: "05", title: "Fabrication and fitting", copy: "The pieces are cut from that template and fitted." },
];

/**
 * Completed jobs only. Add the next installation here.
 * Prerender paths are derived from this list. Also add the new canonical URL to public/sitemap.xml.
 */
export const installations: Installation[] = [
 {
  slug: "calacatta-oro-quartz-birmingham-b31",
  title: "Calacatta Oro quartz in South Birmingham.",
  metaTitle: "Calacatta Oro Quartz in South Birmingham (B31) | StoneMatch",
  metaDescription: "Calacatta Oro quartz in South Birmingham (B31): L-shaped worktops, an island, a Belfast sink and a full-height splashback. Saved £1,400 compared with a Wren quote.",
  place: "South Birmingham",
  location: "South Birmingham (B31)",
  postcode: "B31",
  locality: "Birmingham",
  region: "West Midlands",
  stone: "Calacatta Oro quartz",
  summary: "L-shaped Calacatta Oro quartz worktops, a freestanding island, a Belfast sink and a full-height splashback, with sage green shaker units.",
  outcome: "Saved £1,400 overall compared with a Wren quote, even after adding the full-height splashback.",
  outcomeFigure: "£1,400",
  outcomeLabel: "Saved overall, compared with a Wren quote",
  specs: [
   { label: "Location", value: "South Birmingham (B31)" },
   { label: "Stone", value: "Calacatta Oro quartz" },
   { label: "Worktops", value: "L-shaped perimeter worktops and a freestanding kitchen island" },
   { label: "Sink", value: "Belfast sink cut-out with cut-in drainer grooves" },
   { label: "Upstands", value: "Matching quartz upstands" },
   { label: "Windowsill", value: "Matching quartz windowsill" },
   { label: "Splashback", value: "Full-height matching splashback behind the induction hob, with socket cut-outs" },
   { label: "Units", value: "Sage green shaker" },
  ],
  photos: [
   photo(
    "calacatta-oro-birmingham-kitchen.webp",
    "Calacatta Oro quartz worktops in a South Birmingham kitchen, with an L-shaped run, a freestanding island, a Belfast sink, a matching windowsill and a full-height splashback, fitted with sage green shaker units.",
    "The full kitchen: L-shaped worktops, freestanding island, Belfast sink, windowsill and full-height splashback.",
   ),
   photo(
    "calacatta-oro-birmingham-hob.webp",
    "Calacatta Oro quartz worktop and full-height veined splashback behind an induction hob in South Birmingham, with socket cut-outs, cut-in drainer grooves and a Belfast sink.",
    "The hob run, full-height splashback with socket cut-outs, drainer grooves and Belfast sink.",
   ),
   photo(
    "calacatta-oro-birmingham-sink.webp",
    "Belfast sink set into a Calacatta Oro quartz worktop in South Birmingham, with cut-in drainer grooves, a matching upstand and a matching windowsill.",
    "Belfast sink, cut-in drainer grooves, matching upstand and windowsill.",
   ),
  ],
  areaPages: ["worktops-birmingham", "worktops-west-midlands"],
  relatedAreas: [
   { href: "/worktops-birmingham/", label: "Worktops in Birmingham" },
   { href: "/worktops-west-midlands/", label: "West Midlands" },
  ],
 },
 {
  slug: "bianco-shimmer-quartz-kidderminster-dy11",
  title: "30mm Bianco Shimmer quartz in Kidderminster.",
  metaTitle: "30mm Bianco Shimmer Quartz in Kidderminster (DY11) | StoneMatch",
  metaDescription: "30mm Bianco Shimmer quartz in Kidderminster (DY11): two kitchen runs, matching upstands, an overmount stainless steel sink and an induction hob cut-out.",
  place: "Kidderminster",
  location: "Kidderminster (DY11)",
  postcode: "DY11",
  locality: "Kidderminster",
  region: "Worcestershire",
  stone: "30mm Bianco Shimmer quartz",
  summary: "30mm Bianco Shimmer quartz across a window sink run and a separate hob run, with matching upstands, sage green shaker units and brass knobs.",
  outcome: "The homeowners never thought they would be able to afford quartz until comparing fabricators through StoneMatch.",
  specs: [
   { label: "Location", value: "Kidderminster (DY11, Worcestershire)" },
   { label: "Stone", value: "30mm Bianco Shimmer quartz" },
   { label: "Layout", value: "Two runs: a long window sink run and a separate hob and oven run" },
   { label: "Sink", value: "Overmount stainless steel sink cut-out" },
   { label: "Hob", value: "Induction hob cut-out" },
   { label: "Upstands", value: "Matching quartz upstands throughout" },
   { label: "Units", value: "Sage green shaker units with brass knobs" },
  ],
  photos: [
   photo(
    "bianco-shimmer-kidderminster-hob.webp",
    "30mm Bianco Shimmer quartz worktop and matching upstands on a hob and oven run in a Kidderminster kitchen, with sage green shaker units and brass knobs.",
    "The hob and oven run, in 30mm Bianco Shimmer quartz, with matching upstands on three sides.",
   ),
   photo(
    "bianco-shimmer-kidderminster-sink.webp",
    "30mm Bianco Shimmer quartz worktop on a long window run in Kidderminster, with matching upstands and an overmount stainless steel sink.",
    "The long window sink run, with matching upstands and an overmount stainless steel sink.",
   ),
  ],
  areaPages: ["worktops-worcester", "worktops-west-midlands"],
  relatedAreas: [
   { href: "/worktops-worcester/", label: "Worktops in Worcester and Worcestershire" },
   { href: "/worktops-west-midlands/", label: "West Midlands" },
  ],
 },
];

export const installationHubPath = "/recent-installations";

export const installationPrerenderPaths = [
 installationHubPath,
 ...installations.map((item) => `${installationHubPath}/${item.slug}`),
];

export function installationHref(slug: string) {
 return `/recent-installations/${slug}/`;
}

export function installationCanonical(slug: string) {
 return `https://stonematch.co.uk/recent-installations/${slug}/`;
}

export function getInstallation(slug: string | undefined) {
 if (!slug) return undefined;
 return installations.find((item) => item.slug === slug);
}

export function installationsForArea(areaSlug: string) {
 return installations.filter((item) => item.areaPages.includes(areaSlug));
}

export function shareImageFor(item: Installation): ShareImage {
 const hero = item.photos[0];
 return {
  url: `https://stonematch.co.uk${hero.src}`,
  alt: hero.alt,
  width: hero.width,
  height: hero.height,
  type: "image/webp",
 };
}
