// Light UK check: 07 mobiles, +44, and landlines. Spaces and brackets are fine.
export function isAcceptableUkPhone(value: string): boolean {
 const compact = value.trim().replace(/[\s()-]/g, "");
 if (!/^(?:\+44|44|0)\d+$/.test(compact)) return false;
 const digits = compact.replace(/\D/g, "");
 return digits.length >= 10 && digits.length <= 15;
}
