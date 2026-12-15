/** First London calendar day the Christmas closure notice is shown. */
export const CLOSURE_NOTICE_FROM = "2026-12-16";
/** Last London calendar day the notice is shown (through the end of that day). */
export const CLOSURE_NOTICE_UNTIL = "2027-01-10";

/** YYYY-MM-DD for an instant, in Europe/London. */
export function londonCalendarDate(instant: Date): string {
 const parts = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
 }).formatToParts(instant);
 const value = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? "";
 return `${value("year")}-${value("month")}-${value("day")}`;
}

/** True from 16 December 2026 00:00 through the end of 10 January 2027, UK time. */
export function isChristmasClosureNoticeOpen(now: Date): boolean {
 const day = londonCalendarDate(now);
 return day >= CLOSURE_NOTICE_FROM && day <= CLOSURE_NOTICE_UNTIL;
}
