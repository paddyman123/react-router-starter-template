import { EnquiryActions, MobileEnquiryBar } from "../components/enquiry-actions";
import { trackCtaClick } from "../lib/enquiry-analytics";
import { ChristmasClosureNotice } from "../components/christmas-closure-notice";
import { HomeEnquiryForm } from "../components/home-enquiry-form";
import { RecentInstallations } from "../components/installations";
import { Reviews } from "../components/reviews";
import { Brand, PrimaryTabs, Footer } from "../components/site-shell";

const benefits = [
 ["01", "Send what you have", "A quote is ideal. A postcode and a rough idea of the kitchen is enough if you are earlier than that."],
 ["02", "We compare like for like", "Material, thickness, edges, cut-outs, fabrication and fitting. The headline price is only part of the job."],
 ["03", "You decide", "No deposit to StoneMatch, and no obligation. If the quote you have is already fair, we'll say so."],
];

export function Welcome({ message: _message }: { message: string }) {
 return <main>
  <header className="site-header home-header"><nav className="nav shell home-nav"><Brand /><div className="nav-links"><a className="shortlist-nav" href="/recent-installations/">Installations</a><a className="shortlist-nav" href="/shortlist/">Shortlist</a><a className="start-match" href="#home-enquiry" onClick={() => trackCtaClick("header", "check_my_quote")}>Check my quote</a></div></nav><div className="shell"><PrimaryTabs /></div></header>

  <section id="top" className="hero"><div className="hero-glow" /><div className="shell hero-layout">
   <div className="hero-copy">
    <ChristmasClosureNotice variant="hero" />
    <p className="eyebrow">Free for homeowners</p>
    <h1>Check your worktop quote.<br /><em>Before you pay a deposit.</em></h1>
    <p className="lead">Free, like for like, and no obligation.</p>
    <div className="trust"><span>Free for homeowners</span><span>No obligation</span><span>Like for like</span></div>
   </div>
   <div id="home-enquiry" className="hero-form-card"><HomeEnquiryForm /></div>
  </div></section>

  <section id="how" className="section light"><div className="shell">
   <p className="eyebrow dark">How it works</p>
   <h2>Three steps.<br /><em>Before the deposit.</em></h2>
   <div className="steps">{benefits.map(([n, t, d]) => <article className="step" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
   <p className="honest-line">Free for homeowners. StoneMatch is not the fabricator. We help you compare the quote, and you agree the work with the supplier you choose. If your current quote is already the best deal, we'll say so.</p>
   <EnquiryActions location="how" />
  </div></section>

  <section id="why" className="section dark-section"><div className="shell split">
   <div><p className="eyebrow">Why StoneMatch?</p><h2>Same kitchen.<br /><em>A clearer comparison.</em></h2></div>
   <div className="reason-copy">
    <p>Kitchen retailers can add margin between you and the company making and fitting the stone.</p>
    <p><strong>StoneMatch helps you compare suitable suppliers and fabricators, including the material, fabrication and installation.</strong></p>
    <EnquiryActions location="why" tone="dark" />
   </div>
  </div></section>

  <RecentInstallations />

  <section className="section light"><div className="shell split">
   <div><p className="eyebrow dark">Stone kitchen worktops</p><h2>Find the right surface.<br /><em>Then compare the finished job.</em></h2><EnquiryActions location="materials" /></div>
   <div className="reason-copy dark-copy">
    <p><a className="text-link" href="/materials/quartz/">Quartz worktops →</a><br />Explore engineered stone designs, brands and the details that affect your quotation.</p>
    <p><a className="text-link" href="/materials/quartz/brands/eclos/">Eclos worktops →</a><br />Cosentino's inlayered mineral surface, with official Eclectic Veins slab photography.</p>
    <p><a className="text-link" href="/materials/quartz/brands/silestone/">Silestone →</a> · <a className="text-link" href="/materials/quartz/brands/caesarstone/">Caesarstone →</a> · <a className="text-link" href="/materials/porcelain/brands/dekton/">Dekton →</a></p>
    <p><a className="text-link" href="/materials/brand-colours/">Search brand colours →</a><br />Open dedicated pages for the current UK Eclos, Silestone, Dekton and Caesarstone catalogues.</p>
    <p><a className="text-link" href="/materials/quartz/brands/nile-quartz/">Nile Quartz →</a> · <a className="text-link" href="/materials/quartz/brands/unistone-bqs/">Unistone / BQS →</a> · <a className="text-link" href="/materials/quartz/partner-range/london-grey/">London Grey →</a></p>
    <p><a className="text-link" href="/materials/porcelain/">Porcelain worktops →</a><br />Compare porcelain and sintered surfaces, thicknesses and fabrication options.</p>
    <p><a className="text-link" href="/materials/granite/">Granite worktops →</a><br />Choose natural stone by the exact slab and confirm the complete installed specification.</p>
    <p><a className="text-link" href="/materials/marble/">Marble worktops →</a><br />Explore individual natural slabs and understand care and finish before you order.</p>
    <p>Not sure where to start? <a href="/worktop-matcher/">Use the Worktop Matcher</a>, or read <a href="/guides/how-to-compare-worktop-quotes/">what to include when comparing worktop quotes</a>.</p>
    <p><a className="text-link" href="/areas-we-cover/">Areas we cover →</a> Birmingham, the Black Country, Oxford, Bristol, Nottingham, Derby and the other towns on the fabricator map.</p>
   </div>
  </div></section>

  <section className="section cream-band"><div className="shell split">
   <div><p className="eyebrow dark">Independent worktop guidance</p><h2>It's about knowing<br /><em>what you're paying for.</em></h2></div>
   <div className="reason-copy dark-copy">
    <p>Material · Thickness · Edge detail · Finish · Fabrication · Installation.</p>
    <p>StoneMatch helps you get the specification right before comparing the price, so you know where it's worth spending extra and where it isn't.</p>
    <p><a className="text-link" href="/guides/worktop-edge-profiles/">Explore worktop edge profiles →</a></p>
    <p><a className="text-link" href="/guides/20mm-vs-30mm-quartz-worktops/">20mm vs 30mm quartz worktops →</a></p>
    <p><a className="text-link" href="/guides/porcelain-worktops-pros-cons/">Porcelain worktops pros and cons →</a></p>
    <p><a className="text-link" href="/materials/quartz/">Quartz brands and Partner Range →</a></p>
    <EnquiryActions location="guidance" />
   </div>
  </div></section>

  <section className="section light"><div className="shell split">
   <div><p className="eyebrow dark">Our promise</p><h2>If it's already fair,<br /><em>we'll say so.</em></h2></div>
   <div className="reason-copy dark-copy">
    <p>If we can find a better-value route, we'll show you the difference. If your existing deal is already strong, we'll tell you that too.</p>
    <EnquiryActions location="promise" />
   </div>
  </div></section>

  <Reviews />
  <Footer />
  <MobileEnquiryBar mode="home" />
 </main>;
}
