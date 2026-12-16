export type ProjectSpec = {
 label: string;
 value: string;
};

export type ProjectLink = {
 href: string;
 label: string;
};

export type ProjectVideo = {
 src: string;
 poster: string;
 width: number;
 height: number;
 alt: string;
 caption: string;
};

export type Project = {
 slug: string;
 title: string;
 metaTitle: string;
 metaDescription: string;
 eyebrow: string;
 summary: string;
 body: string;
 /** The owner's own description of the job. */
 words: string;
 specs: ProjectSpec[];
 video: ProjectVideo;
 related: ProjectLink[];
 ctaCopy: string;
};

export type ShareImage = {
 url: string;
 alt: string;
 width: number;
 height: number;
 type: string;
};

/**
 * Standout jobs and products. Recent installations stay a separate list of customer jobs.
 * Add the next project here. Prerender paths are derived from this list.
 * Also add the new canonical URL to public/sitemap.xml.
 */
export const projects: Project[] = [
 {
  slug: "sapienstone-fior-di-viola",
  title: "SapienStone Fior di Viola.",
  metaTitle: "SapienStone Fior di Viola Porcelain | StoneMatch",
  metaDescription: "SapienStone Fior di Viola porcelain with a double bullnose edge, 40mm thick. A partner fabricator's job for a high-end showroom, with the veining running through the edge.",
  eyebrow: "Partner fabricator · High-end showroom",
  summary: "A partner fabricator's job for a high-end showroom. The worktop is SapienStone Fior di Viola porcelain, with a double bullnose edge at 40mm thick.",
  body: "The showroom kitchen has pale grey and taupe cabinets with gold handles. The island worktop is white, with bold purple, grey and brown veining, an undermount sink and a gold bridge tap. A matching full-height splashback sits behind the worktop.",
  words: "Notice the pattern flows through the side. This is the beauty of 4D porcelain. This was one of our partners' jobs for a high-end showroom.",
  specs: [
   { label: "Stone", value: "SapienStone Fior di Viola porcelain" },
   { label: "Edge", value: "Double bullnose, 40mm thick" },
   { label: "Splashback", value: "Matching full-height splashback" },
   { label: "Sink", value: "Undermount sink with a gold bridge tap" },
   { label: "Cabinets", value: "Pale grey and taupe, with gold handles" },
   { label: "Job", value: "A partner fabricator's job for a high-end showroom" },
  ],
  video: {
   src: "/projects/sapienstone-fior-di-viola.mp4",
   poster: "/projects/sapienstone-fior-di-viola.webp",
   width: 720,
   height: 1280,
   alt: "Showroom kitchen island in SapienStone Fior di Viola porcelain. A white worktop with bold purple, grey and brown veining, a double bullnose edge, an undermount sink and a gold bridge tap. Pale grey and taupe cabinets with gold handles, and a matching full-height splashback.",
   caption: "The camera pans along the rounded edge. The veining carries over the curve with no break.",
  },
  related: [
   { href: "/materials/porcelain/brands/sapienstone/", label: "SapienStone porcelain" },
   { href: "/materials/porcelain/", label: "Porcelain worktops" },
   { href: "/guides/worktop-edge-profiles/", label: "Worktop edge profiles" },
  ],
  ctaCopy: "Tell us you want SapienStone Fior di Viola, or a porcelain in a similar colour with a double bullnose edge. Send the kitchen plan, or a quote you already hold. Once the units are fixed, the fabricator laser-templates the worktops before they are cut.",
 },
];

export const projectsHubPath = "/projects";

export const projectsHubTitle = "Projects | StoneMatch";

export const projectsHubDescription = "Standout worktop jobs, including SapienStone Fior di Viola porcelain with a double bullnose edge, 40mm thick, on a partner fabricator's job for a high-end showroom.";

export const projectsHubCanonical = "https://stonematch.co.uk/projects/";

export const projectPrerenderPaths = [
 projectsHubPath,
 ...projects.map((item) => `${projectsHubPath}/${item.slug}`),
];

export function projectHref(slug: string) {
 return `/projects/${slug}/`;
}

export function projectCanonical(slug: string) {
 return `https://stonematch.co.uk/projects/${slug}/`;
}

export function getProject(slug: string | undefined) {
 if (!slug) return undefined;
 return projects.find((item) => item.slug === slug);
}

export function shareImageFor(item: Project): ShareImage {
 return {
  url: `https://stonematch.co.uk${item.video.poster}`,
  alt: item.video.alt,
  width: item.video.width,
  height: item.video.height,
  type: "image/webp",
 };
}

export function hubShareImage() {
 const item = projects[0];
 return item ? shareImageFor(item) : undefined;
}
