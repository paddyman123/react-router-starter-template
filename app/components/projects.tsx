import { useEffect, useRef } from "react";
import { Page } from "./site-shell";
import {
 projectCanonical,
 projectHref,
 projects,
 projectsHubCanonical,
 projectsHubDescription,
 projectsHubTitle,
 type Project,
} from "../data/projects";

function jsonLd(data: unknown) {
 return JSON.stringify(data).replace(/</g, "\\u003c");
}

function ProjectVideo({ item, play }: { item: Project; play?: boolean }) {
 const video = item.video;
 const ref = useRef<HTMLVideoElement>(null);
 useEffect(() => {
  const node = ref.current;
  if (!node || !play) return;
  node.muted = true;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
   node.pause();
   return;
  }
  const attempt = node.play();
  if (attempt) attempt.catch(() => { /* Controls stay available for click-to-play. */ });
 }, [play]);
 return <video
  ref={ref}
  width={video.width}
  height={video.height}
  poster={video.poster}
  muted
  playsInline
  loop
  autoPlay={play || undefined}
  preload={play ? "metadata" : "none"}
  controls
  aria-label={video.alt}
 >
  <source src={video.src} type="video/mp4" />
 </video>;
}

function ProjectLinks({ item, includeHub }: { item: Project; includeHub?: boolean }) {
 return <p className="project-links">
  {item.related.map((link) => <a key={link.href} className="text-link" href={link.href}>{link.label}</a>)}
  {includeHub && <a className="text-link" href="/projects/">All projects</a>}
 </p>;
}

function ProjectMedia({ item, play }: { item: Project; play?: boolean }) {
 return <figure className="project-frame">
  <ProjectVideo item={item} play={play} />
  <figcaption>{item.video.caption}</figcaption>
 </figure>;
}

function ProjectStory({ item, includeHub }: { item: Project; includeHub?: boolean }) {
 return <div className="project-copy">
  <p>{item.body}</p>
  <blockquote className="project-words">
   <p>{item.words}</p>
   <cite>StoneMatch</cite>
  </blockquote>
  <ProjectLinks item={item} includeHub={includeHub} />
 </div>;
}

function ProjectSpec({ item }: { item: Project }) {
 return <section className="section cream-band"><div className="shell split">
  <div>
   <p className="eyebrow dark">Specification</p>
   <h2>What this job shows.</h2>
   <dl className="install-spec">{item.specs.map((spec) => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}</dl>
  </div>
  <div>
   <p className="eyebrow dark">Your kitchen</p>
   <h2>Ask for this stone,<br /><em>or a match for it.</em></h2>
   <p className="install-outcome">{item.ctaCopy}</p>
   <p className="project-cta"><a className="button gold" href="/check-my-quote/">Check my quote</a></p>
   <p><a className="text-link" href="/no-quote/">No quote yet</a></p>
  </div>
 </div></section>;
}

export function projectMeta(item: Project) {
 const url = projectCanonical(item.slug);
 return [
  { tagName: "link", rel: "canonical", href: url },
  { title: item.metaTitle },
  { name: "description", content: item.metaDescription },
  { property: "og:title", content: item.metaTitle },
  { property: "og:description", content: item.metaDescription },
  { property: "og:url", content: url },
  { name: "twitter:title", content: item.metaTitle },
  { name: "twitter:description", content: item.metaDescription },
 ];
}

export function hubMeta() {
 return [
  { tagName: "link", rel: "canonical", href: projectsHubCanonical },
  { title: projectsHubTitle },
  { name: "description", content: projectsHubDescription },
  { property: "og:title", content: projectsHubTitle },
  { property: "og:description", content: projectsHubDescription },
  { property: "og:url", content: projectsHubCanonical },
  { name: "twitter:title", content: projectsHubTitle },
  { name: "twitter:description", content: projectsHubDescription },
 ];
}

export function ProjectArticle({ item }: { item: Project }) {
 const url = projectCanonical(item.slug);
 const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
   { "@type": "ListItem", position: 1, name: "Home", item: "https://stonematch.co.uk/" },
   { "@type": "ListItem", position: 2, name: "Projects", item: projectsHubCanonical },
   { "@type": "ListItem", position: 3, name: item.title, item: url },
  ],
 };
 const page = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": url,
  url,
  name: item.metaTitle,
  description: item.metaDescription,
  inLanguage: "en-GB",
  isPartOf: { "@id": "https://stonematch.co.uk/#website" },
  primaryImageOfPage: {
   "@type": "ImageObject",
   url: `https://stonematch.co.uk${item.video.poster}`,
   width: item.video.width,
   height: item.video.height,
   caption: item.video.alt,
  },
 };
 const video = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: item.title,
  description: item.metaDescription,
  thumbnailUrl: `https://stonematch.co.uk${item.video.poster}`,
  contentUrl: `https://stonematch.co.uk${item.video.src}`,
  embedUrl: url,
  width: item.video.width,
  height: item.video.height,
 };
 return <Page>
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumb) }} />
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(page) }} />
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(video) }} />
  <section className="page-hero"><div className="shell narrow">
   <p className="eyebrow">{item.eyebrow}</p>
   <h1>{item.title}</h1>
   <p className="lead">{item.summary}</p>
   <p className="install-areas"><a href="/projects/">All projects</a>{item.related.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}</p>
  </div></section>
  <section className="section light"><div className="shell project-stage">
   <ProjectMedia item={item} play />
   <ProjectStory item={item} includeHub />
  </div></section>
  <ProjectSpec item={item} />
 </Page>;
}

export function ProjectsHub() {
 const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
   { "@type": "ListItem", position: 1, name: "Home", item: "https://stonematch.co.uk/" },
   { "@type": "ListItem", position: 2, name: "Projects", item: projectsHubCanonical },
  ],
 };
 const list = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "StoneMatch projects",
  itemListElement: projects.map((item, index) => ({
   "@type": "ListItem",
   position: index + 1,
   name: item.title,
   url: projectCanonical(item.slug),
  })),
 };
 return <Page>
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumb) }} />
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(list) }} />
  <section className="page-hero"><div className="shell narrow">
   <p className="eyebrow">StoneMatch · Projects</p>
   <h1>Projects.</h1>
   <p className="lead">Standout worktop jobs and products. Ask for the stone you see here, or a match for it.</p>
   <a className="button gold" href="/check-my-quote/">Check my quote</a>
  </div></section>
  {projects.map((item, index) => <article className="project-feature" key={item.slug} id={item.slug}>
   <section className="section light"><div className="shell project-stage">
    <ProjectMedia item={item} play={index === 0} />
    <div className="project-copy">
     <p className="eyebrow dark">{item.eyebrow}</p>
     <h2>{item.title}</h2>
     <p className="section-intro">{item.summary}</p>
     <p>{item.body}</p>
     <blockquote className="project-words">
      <p>{item.words}</p>
      <cite>StoneMatch</cite>
     </blockquote>
     <p className="project-links"><a className="text-link" href={projectHref(item.slug)}>This project</a>{item.related.map((link) => <a key={link.href} className="text-link" href={link.href}>{link.label}</a>)}</p>
    </div>
   </div></section>
   <ProjectSpec item={item} />
  </article>)}
 </Page>;
}

export function MissingProject() {
 return <Page><section className="page-hero"><div className="shell narrow">
  <p className="eyebrow">Projects</p>
  <h1>That project is not on the site.</h1>
  <p className="lead">The standout jobs and products we have written up are listed together.</p>
  <a className="button gold" href="/projects/">Projects</a>
 </div></section></Page>;
}
