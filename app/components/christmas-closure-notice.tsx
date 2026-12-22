import { useEffect, useState } from "react";
import { isChristmasClosureNoticeOpen } from "../lib/christmas-closure";

const FORM_COPY = "We're closed for Christmas from 23 December to 11 January. You can still send your kitchen plan now. It'll be saved and we'll match you with a fabricator as soon as we're back.";
const DESIGN_FORM_COPY = "We're closed for Christmas from 23 December to 11 January. You can still send your kitchen plan now. It'll be saved and we'll introduce you to a design partner as soon as we're back.";
const HERO_COPY = "Closed for Christmas, 23 December to 11 January. You can still send your plan now.";

/**
 * Renders nothing until after mount, so prerendered HTML and the first client
 * render match. The date check then runs in the browser.
 */
export function ChristmasClosureNotice({ variant = "form" }: { variant?: "form" | "hero" | "design" }) {
 const [open, setOpen] = useState(false);
 useEffect(() => {
  setOpen(isChristmasClosureNoticeOpen(new Date()));
 }, []);
 if (!open) return null;
 if (variant === "hero") return <p className="closure-hero">{HERO_COPY}</p>;
 return <p className="closure-notice">{variant === "design" ? DESIGN_FORM_COPY : FORM_COPY}</p>;
}
