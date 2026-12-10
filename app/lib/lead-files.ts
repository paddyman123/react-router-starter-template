export const MAX_FILE_BYTES = 10 * 1024 * 1024;
export const MAX_TOTAL_BYTES = 40 * 1024 * 1024;
export const MAX_FILE_COUNT = 8;
export const FILE_ACCEPT = ".pdf,.jpg,.jpeg,.png,.webp,.heic,.heif,application/pdf,image/jpeg,image/png,image/webp,image/heic,image/heif";

const ALLOWED_TYPES = new Set([
 "application/pdf",
 "image/jpeg",
 "image/jpg",
 "image/png",
 "image/webp",
 "image/heic",
 "image/heif",
 "image/heic-sequence",
 "image/heif-sequence",
]);

export function leadFileAllowed(file: File): boolean {
 const type = (file.type || "").toLowerCase();
 const name = file.name.toLowerCase();
 if (ALLOWED_TYPES.has(type)) return true;
 return (type === "" || type === "application/octet-stream") && /\.(pdf|jpe?g|png|webp|heic|heif)$/.test(name);
}

export function leadFileProblem(files: File[]): string {
 if (files.some((file) => file.size > MAX_FILE_BYTES)) return "Each file must be under 10MB. Please choose a smaller photo or PDF.";
 if (files.reduce((total, file) => total + file.size, 0) > MAX_TOTAL_BYTES) return "Those files together are over 40MB. Please send fewer or smaller files.";
 if (files.length > MAX_FILE_COUNT) return "Please send no more than 8 files.";
 if (files.some((file) => !leadFileAllowed(file))) return "Please use a PDF or a photo (JPG, PNG, WEBP or HEIC).";
 return "";
}

export const PLAN_MISSING = "Please add your kitchen plan. A drawing, sketch or photo is fine.";
export const QUOTE_MISSING = "Please add your quote. A photo or PDF of each quote is fine.";
