const ALLOWED_ORIGINS = new Set([
  "https://stonematch.co.uk",
  "https://www.stonematch.co.uk",
]);

function cors(origin) {
  const allowed = ALLOWED_ORIGINS.has(origin) ? origin : "https://stonematch.co.uk";
  return {
    "Access-Control-Allow-Origin": allowed,
    "Access-Control-Allow-Methods": "POST,OPTIONS,GET",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}

function json(data, status = 200, origin = "") {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", ...cors(origin) } });
}

async function getPipedriveToken(env) {
  if (typeof env.PIPEDRIVE_API_TOKEN === "string" && env.PIPEDRIVE_API_TOKEN) return env.PIPEDRIVE_API_TOKEN;
  if (typeof env.Pipedrive === "string" && env.Pipedrive) return env.Pipedrive;
  if (env.Pipedrive && typeof env.Pipedrive.get === "function") return await env.Pipedrive.get();
  return null;
}

async function requestPipedrive(baseUrl, path, token, options = {}) {
  const separator = path.includes("?") ? "&" : "?";
  const headers = { ...(options.headers || {}) };
  if (!(options.body instanceof FormData)) headers["Content-Type"] = "application/json";
  const response = await fetch(`${baseUrl}${path}${separator}api_token=${encodeURIComponent(token)}`, { ...options, headers });
  const body = await response.json().catch(() => ({}));
  if (!response.ok || body.success === false) {
    const message = body?.error || body?.error_info || body?.message || `Pipedrive request failed (${response.status})`;
    const error = new Error(String(message));
    error.pipedrive = { baseUrl, path, status: response.status, error: body?.error || null, error_info: body?.error_info || null, message: body?.message || null };
    throw error;
  }
  return body;
}

async function getCompanyApiBase(token) {
  const me = await requestPipedrive("https://api.pipedrive.com", "/api/v1/users/me", token, { method: "GET" });
  const companyDomain = me?.data?.company_domain;
  if (!companyDomain) throw new Error("Pipedrive did not return a company domain.");
  return `https://${companyDomain}.pipedrive.com`;
}

function clean(value, max = 2000) { return String(value ?? "").trim().slice(0, max); }
function nationalPhoneDigits(value) {
  let digits = String(value ?? "").replace(/\D/g, "");
  if (digits.startsWith("44")) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const MAX_TOTAL_BYTES = 40 * 1024 * 1024;
const MAX_FILE_COUNT = 8;
const ALLOWED_FILE_TYPES = new Set(["application/pdf","image/jpeg","image/jpg","image/png","image/webp","image/heic","image/heif","image/heic-sequence","image/heif-sequence"]);
function fileAllowed(file) {
  const type = String(file.type || "").toLowerCase();
  const name = String(file.name || "").toLowerCase();
  if (ALLOWED_FILE_TYPES.has(type)) return true;
  return (type === "" || type === "application/octet-stream") && /\.(pdf|jpe?g|png|webp|heic|heif)$/.test(name);
}
function takenFiles(form, field, kind) {
  return form.getAll(field).filter((value) => value instanceof File && value.size > 0).map((file) => ({ file, kind }));
}
function readable(value) { if (Array.isArray(value)) return value.map(v => typeof v === "object" ? JSON.stringify(v) : String(v)).join(", "); if (value && typeof value === "object") return Object.entries(value).map(([k,v])=>`${k}: ${Array.isArray(v)?v.join(", "):String(v)}`).join(" | "); return value; }
function escapeHtml(value) { return clean(readable(value), 5000).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;"); }

function enquiryFormLabel(page) {
  if (page === "kitchen-design-help") return "Kitchen design help";
  if (page === "no-quote") return "No quote yet";
  if (page === "check-my-quote") return "Check my quote";
  if (page === "check-worktop-quote") return "Check my worktop quote";
  if (page === "home") return "Homepage";
  return page || "Website enquiry";
}

async function emailCompletedEnquiry(env, { data, name, email, phone, postcode, files }) {
  if (!env.EMAIL || typeof env.EMAIL.send !== "function") {
    const emailError = "Email binding is not configured.";
    console.error(JSON.stringify({ event: "StoneMatch enquiry email failed", code: "", message: emailError }));
    return { emailSent: false, emailError };
  }
  const form = enquiryFormLabel(data.page);
  const lines = [
    "Completed StoneMatch enquiry",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "—"}`,
    `Postcode: ${postcode}`,
    `Form: ${form}`,
    `Page: ${data.page || "—"}`,
    `Project stage: ${data.projectStage || "—"}`,
    `Project type: ${data.projectType || "—"}`,
    `Material: ${data.material || "—"}`,
    `Style / colour: ${data.style || "—"}`,
    `Budget: ${data.budget || "—"}`,
    `Timescale: ${data.timescale || "—"}`,
    `Measurements / plans: ${data.measurements || "—"}`,
    `Existing quote: ${data.existingQuote || "—"}`,
    `Best time to call: ${data.bestTime || "—"}`,
    `Shortlist: ${data.shortlist || "—"}`,
    `Preferred edge detail: ${data.edgeDetail || "—"}`,
    `Build-up / fabrication: ${data.fabrication || "—"}`,
    `Notes: ${data.notes || "—"}`,
    "",
    "Files:",
    ...(files.length ? files.map((item) => `- ${item.kind}: ${item.file.name || "upload"}`) : ["- none"]),
  ];
  const attachments = [];
  const totalBytes = files.reduce((total, item) => total + item.file.size, 0);
  if (totalBytes > 0 && totalBytes <= 20 * 1024 * 1024) {
    for (const item of files) {
      attachments.push({
        content: await item.file.arrayBuffer(),
        filename: item.file.name || "upload",
        type: item.file.type || "application/octet-stream",
        disposition: "attachment",
      });
    }
  } else if (totalBytes > 20 * 1024 * 1024) {
    lines.push("", "The files were too large to attach to this email. They are on the Pipedrive lead.");
  }
  try {
    const result = await env.EMAIL.send({
      to: "enquiries@stonematch.co.uk",
      from: { email: "enquiries@stonematch.co.uk", name: "StoneMatch website" },
      replyTo: { email, name },
      subject: `${form} - ${name} - ${postcode}`,
      text: lines.join("\n"),
      html: `<p>${lines.map((line) => escapeHtml(line) || "&nbsp;").join("<br>")}</p>`,
      attachments,
    });
    return { emailSent: true, emailError: result?.messageId ? "" : "" };
  } catch (error) {
    const code = error?.code || "";
    const message = error?.message || "Email failed";
    console.error(JSON.stringify({ event: "StoneMatch enquiry email failed", code, message }));
    return { emailSent: false, emailError: String(code || message).slice(0, 180) };
  }
}

function finalLeadTitle(data, name, postcode) {
  return data.page === "kitchen-design-help" ? `Design help - ${name} - ${postcode}` : `StoneMatch - ${name} - ${postcode}`;
}

function b64url(bytes) {
  let text = "";
  for (const byte of bytes) text += String.fromCharCode(byte);
  return btoa(text).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

function fromB64url(value) {
  const padded = value.replaceAll("-", "+").replaceAll("_", "/") + "===".slice((value.length + 3) % 4);
  const binary = atob(padded);
  return new Uint8Array([...binary].map((char) => char.charCodeAt(0)));
}

async function hmacHex(secret, message) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message));
  return [...new Uint8Array(signature)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function signaturesMatch(left, right) {
  if (left.length !== right.length) return false;
  let diff = 0;
  for (let i = 0; i < left.length; i++) diff |= left.charCodeAt(i) ^ right.charCodeAt(i);
  return diff === 0;
}

async function signContinuation(secret, claims) {
  const body = b64url(new TextEncoder().encode(JSON.stringify(claims)));
  const signature = await hmacHex(secret, body);
  return `${body}.${signature}`;
}

async function readContinuation(secret, token) {
  const [body, signature] = String(token || "").split(".");
  if (!body || !signature) return null;
  const expected = await hmacHex(secret, body);
  if (!signaturesMatch(signature, expected)) return null;
  try {
    const claims = JSON.parse(new TextDecoder().decode(fromB64url(body)));
    if (!claims?.leadId || !claims?.personId || !claims?.noteId || !claims?.finalTitle || !claims?.exp) return null;
    if (Number(claims.exp) < Date.now()) return null;
    return claims;
  } catch { return null; }
}

function noteHtml(data, phone, postcode, status, namesFor) {
  const designHelp = data.page === "kitchen-design-help";
  const fields = [
    ["Status", status],
    ["Enquiry type", designHelp ? "Design help" : "Worktop enquiry"],["Project stage", data.projectStage],
    ["Project postcode", postcode || data.postcode],["Project type", data.projectType],["Material", data.material],["Style / colour", data.style],["Budget", data.budget],["Timescale", data.timescale],
    ["Measurements / plans", data.measurements],["Existing quote", data.existingQuote],["Phone", phone],["Best time to call", data.bestTime],
    ["Kitchen plan files", namesFor("Kitchen plan")],
    ["Quote files", namesFor("Quote")],
    ["Other files", namesFor("File")],
    ["StoneMatch shortlist", data.shortlist],["Matcher primary recommendation", data.primaryMaterial || data.recommendedMaterial],["Matcher secondary recommendation", data.secondaryMaterial],
    ["Matcher answers", data.matcherAnswers || data.answers],["Preferred edge detail", data.edgeDetail],["Build-up / fabrication preference", data.fabrication],["Enquiry page", data.page],["Lead source", data.attribution?.source],["Marketing medium", data.attribution?.medium],["Campaign", data.attribution?.campaign],["Ad / content", data.attribution?.content],["Search term", data.attribution?.term],["Landing page", data.attribution?.landingPage],["Referrer", data.attribution?.referrer],["Other notes", data.notes]
  ];
  return `<b>StoneMatch website enquiry</b><br><br>${fields.map(([key, value]) => `<b>${escapeHtml(key)}:</b> ${escapeHtml(value) || "—"}`).join("<br>")}`;
}

async function uploadLeadFiles(apiBase, token, leadId, files) {
  const uploadedFiles = [];
  for (const item of files) {
    const filename = item.file.name || "upload";
    const upload = new FormData();
    upload.append("file", item.file, filename);
    upload.append("lead_id", String(leadId));
    const saved = await requestPipedrive(apiBase, "/api/v1/files", token, { method: "POST", body: upload });
    if (!saved?.data?.id) throw new Error(`Pipedrive did not attach ${filename}.`);
    uploadedFiles.push({ name: filename, kind: item.kind, id: saved.data.id });
  }
  return uploadedFiles;
}

function refusal(message) {
  const error = new Error(message);
  error.status = 400;
  error.publicMessage = message;
  return error;
}

function personPhones(person) {
  const lists = [person?.phones, person?.phone].filter(Array.isArray);
  for (const list of lists) {
    const phones = list.map((item) => {
      const value = typeof item === "object" ? item?.value : item;
      if (!value) return null;
      return { value: String(value), primary: Boolean(item?.primary), label: item?.label || "work" };
    }).filter(Boolean);
    if (phones.length) return phones;
  }
  return [];
}

async function attachPersonPhone(apiBase, token, personId, phone) {
  if (!phone) return;
  const fetched = await requestPipedrive(apiBase, `/api/v2/persons/${personId}`, token, { method: "GET" });
  const existing = personPhones(fetched?.data);
  const wanted = nationalPhoneDigits(phone);
  if (existing.some((item) => nationalPhoneDigits(item.value) === wanted)) return;
  const phones = existing.map((item) => ({ value: item.value, primary: item.primary, label: item.label }));
  phones.push({ value: phone, primary: phones.every((item) => !item.primary), label: "mobile" });
  await requestPipedrive(apiBase, `/api/v2/persons/${personId}`, token, { method: "PATCH", body: JSON.stringify({ phones }) });
}

async function findOrCreatePerson(apiBase, token, { name, email, phone }) {
  let personId = null;
  for (const term of [email, phone].filter(Boolean)) {
    const found = await requestPipedrive(apiBase, `/api/v1/persons/search?term=${encodeURIComponent(term)}&fields=email,phone&exact_match=true&limit=1`, token, { method: "GET" });
    personId = found?.data?.items?.[0]?.item?.id || null;
    if (personId) break;
  }
  if (!personId) {
    const personBody = { name, emails: [{ value: email, primary: true, label: "work" }] };
    if (phone) personBody.phones = [{ value: phone, primary: true, label: "mobile" }];
    const personResult = await requestPipedrive(apiBase, "/api/v2/persons", token, { method: "POST", body: JSON.stringify(personBody) });
    personId = personResult?.data?.id;
  } else if (phone) {
    await requestPipedrive(apiBase, `/api/v2/persons/${personId}`, token, { method: "PATCH", body: JSON.stringify({ phones: [{ value: phone, primary: true, label: "mobile" }] }) });
  }
  if (!personId) throw new Error("Pipedrive did not return a person ID.");
  return personId;
}

async function designLabelIds(apiBase, token) {
  try {
    const labels = await requestPipedrive(apiBase, "/api/v1/leadLabels", token, { method: "GET" });
    const match = (labels?.data || []).find((label) => /design/i.test(label?.name || ""));
    return match?.id ? [match.id] : [];
  } catch (error) {
    console.error(JSON.stringify({ event: "StoneMatch lead label lookup failed", message: error?.message || "Unknown error" }));
    return [];
  }
}

async function createPartialLead(apiBase, pipedriveToken, { data, name, email, phone, postcode }) {
  const personId = await findOrCreatePerson(apiBase, pipedriveToken, { name, email, phone });
  const finalTitle = finalLeadTitle(data, name, postcode);
  const leadBody = { title: `Partial - ${finalTitle}`, person_id: personId };
  if (data.page === "kitchen-design-help") {
    const labelIds = await designLabelIds(apiBase, pipedriveToken);
    if (labelIds.length) leadBody.label_ids = labelIds;
  }
  const leadResult = await requestPipedrive(apiBase, "/api/v1/leads", pipedriveToken, { method: "POST", body: JSON.stringify(leadBody) });
  const leadId = leadResult?.data?.id;
  if (!leadId) throw new Error("Pipedrive did not return a lead ID.");
  const note = await requestPipedrive(apiBase, "/api/v1/notes", pipedriveToken, { method: "POST", body: JSON.stringify({ content: noteHtml(data, phone, postcode, "Files have not been uploaded yet.", () => ""), lead_id: leadId, pinned_to_lead_flag: 1 }) });
  const noteId = note?.data?.id;
  if (!noteId) throw new Error("Pipedrive did not return a note ID.");
  const continuation = await signContinuation(pipedriveToken, { leadId, personId, noteId, page: data.page || "", finalTitle, exp: Date.now() + 48 * 60 * 60 * 1000 });
  return { leadId, title: leadResult?.data?.title || `Partial - ${finalTitle}`, token: continuation };
}

async function completePartialLead(apiBase, pipedriveToken, env, { data, files, name, email, phone, postcode }) {
  const claims = await readContinuation(pipedriveToken, data.token);
  if (!claims) throw refusal("This enquiry could not be continued. Please start again.");
  const current = await requestPipedrive(apiBase, `/api/v1/leads/${encodeURIComponent(claims.leadId)}`, pipedriveToken, { method: "GET" });
  const currentTitle = String(current?.data?.title || "");
  if (currentTitle !== `Partial - ${claims.finalTitle}`) throw refusal("This enquiry could not be continued. Please start again.");
  if (phone) await attachPersonPhone(apiBase, pipedriveToken, claims.personId, phone);
  const uploadedFiles = await uploadLeadFiles(apiBase, pipedriveToken, claims.leadId, files);
  const namesFor = (kind) => uploadedFiles.filter((item) => item.kind === kind).map((item) => item.name).join(", ");
  const updated = await requestPipedrive(apiBase, `/api/v1/leads/${encodeURIComponent(claims.leadId)}`, pipedriveToken, { method: "PATCH", body: JSON.stringify({ title: claims.finalTitle }) });
  const content = noteHtml({ ...data, page: claims.page }, phone, postcode, "Details and files added.", namesFor);
  try {
    await requestPipedrive(apiBase, `/api/v1/notes/${encodeURIComponent(claims.noteId)}`, pipedriveToken, { method: "PUT", body: JSON.stringify({ content }) });
  } catch (error) {
    console.error(JSON.stringify({ event: "StoneMatch note update failed", message: error?.message || "Unknown error" }));
    await requestPipedrive(apiBase, "/api/v1/notes", pipedriveToken, { method: "POST", body: JSON.stringify({ content, lead_id: claims.leadId, pinned_to_lead_flag: 1 }) });
  }
  const emailed = await emailCompletedEnquiry(env, { data: { ...data, page: claims.page }, name, email, phone, postcode, files });
  return { leadId: claims.leadId, personId: claims.personId, title: updated?.data?.title || claims.finalTitle, filesUploaded: uploadedFiles.length, uploadedFiles, emailSent: emailed.emailSent, emailError: emailed.emailError || "" };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url), origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
    if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/health")) {
      const token = await getPipedriveToken(env); return json({ ok: true, service: "StoneMatch lead API", pipedriveConfigured: Boolean(token) }, 200, origin);
    }
    if (request.method !== "POST" || url.pathname !== "/api/lead") return json({ ok: false, error: "Not found" }, 404, origin);
    if (origin && !ALLOWED_ORIGINS.has(origin)) return json({ ok: false, error: "Origin not allowed" }, 403, origin);

    let data, files = [];
    try {
      if ((request.headers.get("Content-Type") || "").includes("multipart/form-data")) {
        const form = await request.formData();
        const raw = form.get("data");
        data = JSON.parse(typeof raw === "string" ? raw : "{}");
        files = [...takenFiles(form, "plans", "Kitchen plan"), ...takenFiles(form, "quotes", "Quote"), ...takenFiles(form, "files", "File")];
      } else data = await request.json();
    } catch { return json({ ok: false, error: "Invalid request" }, 400, origin); }
    const totalBytes = files.reduce((total, item) => total + item.file.size, 0);
    if (files.length > MAX_FILE_COUNT || totalBytes > MAX_TOTAL_BYTES) return json({ ok: false, error: "Please send no more than 8 files, and no more than 40MB in total." }, 400, origin);
    if (files.some((item) => item.file.size > MAX_FILE_BYTES)) return json({ ok: false, error: "Each file must be under 10MB." }, 400, origin);
    if (files.some((item) => !fileAllowed(item.file))) return json({ ok: false, error: "Uploads must be PDF, JPG, PNG, WEBP or HEIC files." }, 400, origin);
    const name = clean(data.name, 160), email = clean(data.email, 254).toLowerCase(), phone = clean(data.phone, 80), postcode = clean(data.postcode, 20).toUpperCase();
    // Phone is the customer's number from the form. It is not required here so an older cached page can still send a lead.
    if (!name || !email || !postcode) return json({ ok: false, error: "Name, email and postcode are required." }, 400, origin);
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const postcodeOk = /^(GIR ?0AA|(?:[A-Z]{1,2}\d[A-Z\d]?|[A-Z]{1,2}\d{1,2}) ?\d[A-Z]{2})$/i.test(postcode);
    const phoneDigits = phone.replace(/\D/g, "");
    const phoneOk = phoneDigits.length >= 10 && phoneDigits.length <= 15;
    if (!emailOk) return json({ ok: false, error: "Please enter a valid email address." }, 400, origin);
    if (phone && !phoneOk) return json({ ok: false, error: "Please enter a valid phone number." }, 400, origin);
    if (!postcodeOk) return json({ ok: false, error: "Please enter a valid UK postcode." }, 400, origin);
    const token = await getPipedriveToken(env); if (!token) return json({ ok: false, error: "Pipedrive is not configured." }, 503, origin);

    if (data.step === "contact" || data.step === "complete") {
      // Step 1 no longer collects a phone. Step 2 still requires a valid one.
      if (data.step === "complete" && !phoneOk) return json({ ok: false, error: "Please enter a valid phone number." }, 400, origin);
      if (data.step === "contact" && phone && !phoneOk) return json({ ok: false, error: "Please enter a valid phone number." }, 400, origin);
      try {
        const apiBase = await getCompanyApiBase(token);
        if (data.step === "contact") {
          const created = await createPartialLead(apiBase, token, { data, name, email, phone, postcode });
          return json({ ok: true, partial: true, ...created }, 201, origin);
        }
        const updated = await completePartialLead(apiBase, token, env, { data, files, name, email, phone, postcode });
        return json({ ok: true, ...updated }, 200, origin);
      } catch (error) {
        console.error(JSON.stringify({ event: "StoneMatch partial lead failed", message: error?.message || "Unknown error", pipedrive: error?.pipedrive || null }));
        return json({ ok: false, error: error.publicMessage || "We couldn't save your enquiry right now. Please try again." }, error.status || 502, origin);
      }
    }

    try {
      const apiBase = await getCompanyApiBase(token);
      // Reuse an existing Pipedrive person where possible so repeat enquiries do not create duplicate contacts.
      let personId = null;
      const searchTerms = [email, phone].filter(Boolean);
      for (const term of searchTerms) {
        const found = await requestPipedrive(apiBase, `/api/v1/persons/search?term=${encodeURIComponent(term)}&fields=email,phone&exact_match=true&limit=1`, token, { method: "GET" });
        personId = found?.data?.items?.[0]?.item?.id || null;
        if (personId) break;
      }
      if (!personId) {
        const personBody = { name, emails: [{ value: email, primary: true, label: "work" }] };
        if (phone) personBody.phones = [{ value: phone, primary: true, label: "mobile" }];
        const personResult = await requestPipedrive(apiBase, "/api/v2/persons", token, { method: "POST", body: JSON.stringify(personBody) });
        personId = personResult?.data?.id;
      } else if (phone) {
        await requestPipedrive(apiBase, `/api/v2/persons/${personId}`, token, { method: "PATCH", body: JSON.stringify({ phones: [{ value: phone, primary: true, label: "mobile" }] }) });
      }
      if (!personId) throw new Error("Pipedrive did not return a person ID.");
      const designHelp = data.page === "kitchen-design-help";
      const leadBody = { title: designHelp ? `Design help - ${name} - ${postcode}` : `StoneMatch - ${name} - ${postcode}`, person_id: personId };
      if (designHelp) {
        try {
          const labels = await requestPipedrive(apiBase, "/api/v1/leadLabels", token, { method: "GET" });
          const match = (labels?.data || []).find((label) => /design/i.test(label?.name || ""));
          if (match?.id) leadBody.label_ids = [match.id];
        } catch (error) {
          console.error(JSON.stringify({ event: "StoneMatch lead label lookup failed", message: error?.message || "Unknown error" }));
        }
      }
      const leadResult = await requestPipedrive(apiBase, "/api/v1/leads", token, { method: "POST", body: JSON.stringify(leadBody) });
      const leadId = leadResult?.data?.id; if (!leadId) throw new Error("Pipedrive did not return a lead ID.");

      const uploadedFiles = [];
      for (const item of files) {
        const filename = item.file.name || "upload";
        const upload = new FormData();
        upload.append("file", item.file, filename);
        upload.append("lead_id", String(leadId));
        const saved = await requestPipedrive(apiBase, "/api/v1/files", token, { method: "POST", body: upload });
        if (!saved?.data?.id) throw new Error(`Pipedrive did not attach ${filename}.`);
        uploadedFiles.push({ name: filename, kind: item.kind, id: saved.data.id });
      }
      const namesFor = (kind) => uploadedFiles.filter((item) => item.kind === kind).map((item) => item.name).join(", ");
      const fields = [
        ["Enquiry type", designHelp ? "Design help" : "Worktop enquiry"],["Project stage", data.projectStage],
        ["Project postcode", data.postcode],["Project type", data.projectType],["Material", data.material],["Style / colour", data.style],["Budget", data.budget],["Timescale", data.timescale],
        ["Measurements / plans", data.measurements],["Existing quote", data.existingQuote],["Phone", phone],["Best time to call", data.bestTime],
        ["Kitchen plan files", namesFor("Kitchen plan")],
        ["Quote files", namesFor("Quote")],
        ["Other files", namesFor("File")],
        ["StoneMatch shortlist", data.shortlist],["Matcher primary recommendation", data.primaryMaterial || data.recommendedMaterial],["Matcher secondary recommendation", data.secondaryMaterial],
        ["Matcher answers", data.matcherAnswers || data.answers],["Preferred edge detail", data.edgeDetail],["Build-up / fabrication preference", data.fabrication],["Enquiry page", data.page],["Lead source", data.attribution?.source],["Marketing medium", data.attribution?.medium],["Campaign", data.attribution?.campaign],["Ad / content", data.attribution?.content],["Search term", data.attribution?.term],["Landing page", data.attribution?.landingPage],["Referrer", data.attribution?.referrer],["Other notes", data.notes]
      ];
      const noteContent = `<b>StoneMatch website enquiry</b><br><br>${fields.map(([k,v]) => `<b>${escapeHtml(k)}:</b> ${escapeHtml(v) || "—"}`).join("<br>")}`;
      await requestPipedrive(apiBase, "/api/v1/notes", token, { method: "POST", body: JSON.stringify({ content: noteContent, lead_id: leadId, pinned_to_lead_flag: 1 }) });
      let phoneAttached = false;
      if (phone) {
        try {
          const fetched = await requestPipedrive(apiBase, `/api/v2/persons/${personId}`, token, { method: "GET" });
          const wanted = nationalPhoneDigits(phone);
          const lists = [fetched?.data?.phones, fetched?.data?.phone].filter(Array.isArray);
          phoneAttached = lists.some((list) => list.some((item) => nationalPhoneDigits(item?.value || item) === wanted));
        } catch (error) {
          console.error(JSON.stringify({ event: "StoneMatch phone read-back failed", message: error?.message || "Unknown error" }));
        }
      }
      const emailed = await emailCompletedEnquiry(env, { data, name, email, phone, postcode, files });
      const emailSent = emailed.emailSent;
      const emailError = emailed.emailError || "";
      return json({ ok: true, leadId, personId, phoneAttached, filesUploaded: uploadedFiles.length, uploadedFiles, emailSent, emailError }, 201, origin);
    } catch (error) {
      console.error(JSON.stringify({ event: "StoneMatch Pipedrive submission failed", message: error?.message || "Unknown error", pipedrive: error?.pipedrive || null }));
      return json({ ok: false, error: "We couldn't save your enquiry right now. Please try again." }, 502, origin);
    }
  },
};
