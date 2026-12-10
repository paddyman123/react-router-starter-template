const LEAD_API = "https://stonematch.patrick-deakin.workers.dev/api/lead";

export type PartialLead = { token: string; leadId: string };

async function readResult(response: Response) {
 const result = await response.json().catch(() => ({}));
 if (!response.ok || !result.ok) throw new Error(result.error || "Submission failed");
 return result;
}

export async function createPartialLead(fields: Record<string, unknown>): Promise<PartialLead> {
 const response = await fetch(LEAD_API, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ ...fields, step: "contact" }),
 });
 const result = await readResult(response);
 if (!result.token || !result.leadId) throw new Error("Submission failed");
 return { token: result.token, leadId: result.leadId };
}

export async function completeLead(fields: Record<string, unknown>, plans: File[] = [], quotes: File[] = []) {
 const body = new FormData();
 body.append("data", JSON.stringify({ ...fields, step: "complete" }));
 plans.forEach((file) => body.append("plans", file));
 quotes.forEach((file) => body.append("quotes", file));
 const response = await fetch(LEAD_API, { method: "POST", body });
 return readResult(response);
}
