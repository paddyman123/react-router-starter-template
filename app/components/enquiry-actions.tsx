import { trackCtaClick } from "../lib/enquiry-analytics";
import { useEffect, useState, type MouseEvent } from "react";

export type EnquiryIntent = "quote" | "none";
const INTENT_EVENT = "stonematch-intent";

export function chooseEnquiryIntent(intent: EnquiryIntent) {
 if (typeof window === "undefined") return;
 window.dispatchEvent(new CustomEvent(INTENT_EVENT, { detail: intent }));
 document.getElementById("home-enquiry")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function onEnquiryIntent(listener: (intent: EnquiryIntent) => void) {
 const handler = (event: Event) => {
  const detail = (event as CustomEvent<EnquiryIntent>).detail;
  if (detail === "quote" || detail === "none") listener(detail);
 };
 window.addEventListener(INTENT_EVENT, handler);
 return () => window.removeEventListener(INTENT_EVENT, handler);
}

type ActionsProps = {
 location: string;
 tone?: "light" | "dark";
 quoteHref?: string;
 noQuoteHref?: string;
};

export function EnquiryActions({ location, tone = "light", quoteHref, noQuoteHref }: ActionsProps) {
 const secondary = tone === "dark" ? "button quiet on-dark" : "button quiet";
 function go(event: MouseEvent<HTMLAnchorElement>, intent: EnquiryIntent, label: string) {
  trackCtaClick(location, label);
  if (quoteHref || noQuoteHref) return;
  event.preventDefault();
  chooseEnquiryIntent(intent);
 }
 return <div className="section-ctas">
  <a className="button gold" href={quoteHref || "#home-enquiry"} onClick={(event) => go(event, "quote", "check_my_quote")}>Check my quote</a>
  <a className={secondary} href={noQuoteHref || "#home-enquiry"} onClick={(event) => go(event, "none", "no_quote")}>No quote yet</a>
 </div>;
}

export function MobileEnquiryBar() {
 const [visible, setVisible] = useState(false);
 useEffect(() => {
  const target = document.getElementById("home-enquiry");
  if (!target) return;
  const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), { threshold: 0.12 });
  observer.observe(target);
  return () => observer.disconnect();
 }, []);
 if (!visible) return null;
 return <div className="mobile-enquiry-bar" role="region" aria-label="Send an enquiry">
  <a className="button gold" href="#home-enquiry" onClick={(event) => { event.preventDefault(); trackCtaClick("sticky", "check_my_quote"); chooseEnquiryIntent("quote"); }}>Check my quote</a>
  <a className="button quiet on-dark" href="#home-enquiry" onClick={(event) => { event.preventDefault(); trackCtaClick("sticky", "no_quote"); chooseEnquiryIntent("none"); }}>No quote yet</a>
 </div>;
}
