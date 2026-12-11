import { Page } from "./site-shell";
import {
 installationCanonical,
 installationHref,
 installations,
 installationsForArea,
 matchProcess,
 type Installation,
} from "../data/installations";

const hubCanonical = "https://stonematch.co.uk/recent-installations/";
const hubTitle = "Recent Quartz Worktop Installations | StoneMatch";
const hubDescription = "Completed quartz kitchens: Calacatta Oro in South Birmingham, which saved £1,400 compared with a Wren quote, and 30mm Bianco Shimmer in Kidderminster.";

function countLabel(count: number) {
 return ["No", "One", "Two", "Three", "Four", "Five", "Six"][count] ?? String(count);
}

function joinPlaces(items: Installation[]) {
 const places = items.map((item) => item.place);
 if (places.length <= 1) return places[0] ?? "";
 return `${places.slice(0, -1).join(", ")} and ${places[places.length - 1]}`;
}

function jsonLd(data: unknown) {
 return JSON.stringify(data).replace(/</g, "\\u003c");
}

function InstallCard({ item }: { item: Installation }) {
 const hero = item.photos[0];
 return <a className="install-card" href={installationHref(item.slug)}>
  <img src={hero.src} width={hero.width} height={hero.height} alt={hero.alt} loading="lazy" decoding="async" />
  <span className="install-card-copy">
   <small>{item.location}</small>
   <strong>{item.stone}</strong>
   <p>{item.outcome}</p>
   <span>Read the installation</span>
  </span>
 </a>;
}

export function RecentInstallations({
 areaSlug,
 surface = "cream",
}: {
 areaSlug?: string;
 surface?: "cream" | "light";
}) {
 const items = areaSlug ? installationsForArea(areaSlug) : installations;
 if (items.length === 0) return null;
 const single = items.length === 1;
 const heading = areaSlug
  ? single
   ? <>A completed kitchen in <em>{items[0].place}.</em></>
   : <>Completed kitchens <em>in this area.</em></>
  : <>Real kitchens.<br /><em>Real quartz.</em></>;
  const intro = areaSlug
  ? single
   ? `${items[0].summary} The write-up shows what was fitted.`
   : `Completed quartz kitchens in ${joinPlaces(items)}.`
  : `${countLabel(items.length)} completed ${items.length === 1 ? "job" : "jobs"}, in ${joinPlaces(items)}. The photographs show the worktops that were fitted.`;
 return <section className={`section ${surface === "light" ? "light" : "cream-band"}`}>
  <div className="shell">
   <p className="eyebrow dark">Recent installations</p>
   <h2>{heading}</h2>
   <p className="section-intro">{intro}</p>
   <div className="install-grid">{items.map((item) => <InstallCard key={item.slug} item={item} />)}</div>
   <p className="install-more"><a className="text-link" href="/recent-installations/">All recent installations</a></p>
  </div>
 </section>;
}

function ProcessSteps() {
 return <div className="install-process">{matchProcess.map((item) => <article key={item.step}>
  <span>{item.step}</span>
  <h3>{item.title}</h3>
  <p>{item.copy}</p>
 </article>)}</div>;
}

function QuoteClose() {
 return <section className="section dark-section"><div className="shell split">
  <div>
   <p className="eyebrow">Your kitchen</p>
   <h2>Send the plan,<br /><em>or the quote you hold.</em></h2>
  </div>
  <div className="reason-copy">
   <p>StoneMatch matches the worktops on your plan to a fabricator who covers the postcode. If you do not have a plan yet, a sketch can go to design help first.</p>
   <a className="button gold" href="/check-my-quote/">Check my quote</a>
   <p><a className="text-link" href="/kitchen-design-help/">No kitchen plan yet? Get help with the design first.</a></p>
  </div>
 </div></section>;
}

export function installationMeta(item: Installation) {
 const url = installationCanonical(item.slug);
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
  { tagName: "link", rel: "canonical", href: hubCanonical },
  { title: hubTitle },
  { name: "description", content: hubDescription },
  { property: "og:title", content: hubTitle },
  { property: "og:description", content: hubDescription },
  { property: "og:url", content: hubCanonical },
  { name: "twitter:title", content: hubTitle },
  { name: "twitter:description", content: hubDescription },
 ];
}

export function InstallationArticle({ item }: { item: Installation }) {
 const url = installationCanonical(item.slug);
 const hero = item.photos[0];
 const gallery = item.photos.slice(1);
 const others = installations.filter((other) => other.slug !== item.slug);
 const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
   { "@type": "ListItem", position: 1, name: "Home", item: "https://stonematch.co.uk/" },
   { "@type": "ListItem", position: 2, name: "Recent installations", item: hubCanonical },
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
   url: `https://stonematch.co.uk${hero.src}`,
   width: hero.width,
   height: hero.height,
   caption: hero.alt,
  },
  about: {
   "@type": "Place",
   name: item.place,
   address: {
    "@type": "PostalAddress",
    postalCode: item.postcode,
    addressLocality: item.locality,
    addressRegion: item.region,
    addressCountry: "GB",
   },
  },
 };
 return <Page>
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumb) }} />
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(page) }} />
  <section className="page-hero"><div className="shell narrow">
   <p className="eyebrow">Real installation · {item.location}</p>
   <h1>{item.title}</h1>
   <p className="lead">{item.summary}</p>
   <p className="install-areas">{item.relatedAreas.map((area) => <a key={area.href} href={area.href}>{area.label}</a>)}<a href="/recent-installations/">All installations</a></p>
  </div></section>
  <section className="section light"><div className="shell">
   <figure className="install-hero">
    <img src={hero.src} width={hero.width} height={hero.height} alt={hero.alt} fetchPriority="high" decoding="async" />
    <figcaption>{hero.caption}</figcaption>
   </figure>
   {gallery.length > 0 && <div className="install-gallery">{gallery.map((image) => <figure key={image.src}>
    <img src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" decoding="async" />
    <figcaption>{image.caption}</figcaption>
   </figure>)}</div>}
  </div></section>
  <section className="section cream-band"><div className="shell split">
   <div>
    <p className="eyebrow dark">Stone and specification</p>
    <h2>What was fitted.</h2>
    <dl className="install-spec">{item.specs.map((spec) => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}</dl>
   </div>
   <div>
    <p className="eyebrow dark">The outcome</p>
    <h2>What it meant<br /><em>for this kitchen.</em></h2>
    {item.outcomeFigure && <p className="install-figure"><strong>{item.outcomeFigure}</strong><span>{item.outcomeLabel}</span></p>}
    <p className="install-outcome">{item.outcome}</p>
   </div>
  </div></section>
  <section className="section light"><div className="shell">
   <p className="eyebrow dark">How StoneMatch works</p>
   <h2>From the plan<br /><em>to the fit.</em></h2>
   <p className="section-intro">Send the plan, get a matched quote, pay the deposit on that quote, then the fabricator laser-templates, fabricates and fits.</p>
   <ProcessSteps />
  </div></section>
  <QuoteClose />
  {others.length > 0 && <section className="section light"><div className="shell">
   <p className="eyebrow dark">Also completed</p>
   <h2>{others.length === 1 ? "The other kitchen." : "Other completed kitchens."}</h2>
   <div className="install-grid">{others.map((other) => <InstallCard key={other.slug} item={other} />)}</div>
  </div></section>}
 </Page>;
}

export function InstallationsHub() {
 const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
   { "@type": "ListItem", position: 1, name: "Home", item: "https://stonematch.co.uk/" },
   { "@type": "ListItem", position: 2, name: "Recent installations", item: hubCanonical },
  ],
 };
 const list = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Recent StoneMatch installations",
  itemListElement: installations.map((item, index) => ({
   "@type": "ListItem",
   position: index + 1,
   name: item.title,
   url: installationCanonical(item.slug),
  })),
 };
 return <Page>
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumb) }} />
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(list) }} />
  <section className="page-hero"><div className="shell narrow">
   <p className="eyebrow">StoneMatch · Completed jobs</p>
   <h1>Recent installations.</h1>
   <p className="lead">{countLabel(installations.length)} completed quartz {installations.length === 1 ? "kitchen" : "kitchens"}, in {joinPlaces(installations)}. The photographs and the outcomes are from those jobs.</p>
   <a className="button gold" href="/check-my-quote/">Check my quote</a>
  </div></section>
  <section className="section light"><div className="shell">
   <p className="eyebrow dark">The jobs</p>
   <h2>What was fitted,<br /><em>and what it meant.</em></h2>
   <div className="install-grid">{installations.map((item) => <InstallCard key={item.slug} item={item} />)}</div>
  </div></section>
  <section className="section cream-band"><div className="shell">
   <p className="eyebrow dark">How StoneMatch works</p>
   <h2>From the plan<br /><em>to the fit.</em></h2>
   <ProcessSteps />
  </div></section>
  <QuoteClose />
 </Page>;
}

export function MissingInstallation() {
 return <Page><section className="page-hero"><div className="shell narrow">
  <p className="eyebrow">Recent installations</p>
  <h1>That installation is not on the site.</h1>
  <p className="lead">The completed jobs we have written up are listed together.</p>
  <a className="button gold" href="/recent-installations/">Recent installations</a>
 </div></section></Page>;
}

export function hubShareImage() {
 return installations[0] ? {
  url: `https://stonematch.co.uk${installations[0].photos[0].src}`,
  alt: installations[0].photos[0].alt,
  width: installations[0].photos[0].width,
  height: installations[0].photos[0].height,
  type: "image/webp",
 } : undefined;
}
