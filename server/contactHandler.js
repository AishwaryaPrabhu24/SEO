const EMAIL_PATTERN = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const DEFAULT_CONTACT_TO_EMAIL = "aishu240106@gmail.com";
const MAX_BODY_BYTES = 12_000;
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const recentRequests = new Map();

function response(status, payload) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

function cleanText(value, maxLength, { multiline = false } = {}) {
  if (typeof value !== "string") return "";
  const normalized = Array.from(value.replace(/\r\n?/g, "\n"))
    .filter((character) => {
      const code = character.codePointAt(0);
      return !((code < 32 && code !== 9 && code !== 10) || code === 127);
    })
    .join("");
  return (multiline ? normalized : normalized.replace(/[\r\n\t]/g, " ")).trim().slice(0, maxLength);
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

function requestIp(request) {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 100);
  const forwarded = request.headers.get("x-forwarded-for")?.split(",").map((entry) => entry.trim()).filter(Boolean);
  return forwarded?.at(-1)?.slice(0, 100) || "unknown";
}

function validSenderAddress(sender) {
  if (/[\r\n]/.test(sender)) return false;
  const match = sender.match(/^(?:[^<>\r\n]{1,80}\s<([^<>\s@]+@[^<>\s@]+)>|([^<>\s@]+@[^<>\s@]+))$/);
  return Boolean(match && EMAIL_PATTERN.test(match[1] || match[2]));
}

function isRateLimited(ip, now) {
  const attempts = (recentRequests.get(ip) || []).filter((timestamp) => now - timestamp < RATE_WINDOW_MS);
  if (attempts.length >= RATE_LIMIT) {
    recentRequests.set(ip, attempts);
    return true;
  }
  attempts.push(now);
  recentRequests.set(ip, attempts);
  if (recentRequests.size > 1000) {
    for (const [key, timestamps] of recentRequests) {
      if (!timestamps.some((timestamp) => now - timestamp < RATE_WINDOW_MS)) recentRequests.delete(key);
      if (recentRequests.size <= 800) break;
    }
  }
  return false;
}

export function resetContactRateLimitForTests() {
  recentRequests.clear();
}

export async function handleContactRequest(request, {
  env = process.env,
  fetchImpl = fetch,
  now = Date.now(),
} = {}) {
  if (request.method !== "POST") {
    return response(405, { error: "Method not allowed." });
  }

  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return response(415, { error: "Unsupported request format." });
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_BODY_BYTES) return response(413, { error: "Request is too large." });

  if (isRateLimited(requestIp(request), now)) {
    return response(429, { error: "Too many requests. Please try again later." });
  }

  let submitted;
  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).length > MAX_BODY_BYTES) return response(413, { error: "Request is too large." });
    submitted = JSON.parse(rawBody);
  } catch {
    return response(400, { error: "Invalid request." });
  }

  if (!submitted || typeof submitted !== "object" || Array.isArray(submitted)) {
    return response(400, { error: "Invalid request." });
  }

  const name = cleanText(submitted.name, 120);
  const email = cleanText(submitted.email, 254);
  const subject = cleanText(submitted.subject, 160);
  const message = cleanText(submitted.message, 5000, { multiline: true });
  const honeypot = cleanText(submitted.website, 200);

  if (honeypot) return response(400, { error: "Invalid submission." });
  if (!name || !email || !subject || !message || !EMAIL_PATTERN.test(email)) {
    return response(400, { error: "Please provide a valid name, email, subject, and message." });
  }

  const apiKey = env.RESEND_API_KEY?.trim();
  const recipient = env.CONTACT_TO_EMAIL?.trim() || DEFAULT_CONTACT_TO_EMAIL;
  const sender = env.CONTACT_FROM_EMAIL?.trim();
  const missingConfiguration = [
    ["RESEND_API_KEY", apiKey],
    ["CONTACT_FROM_EMAIL", sender],
  ].filter(([, value]) => !value).map(([name]) => name);
  if (missingConfiguration.length) {
    console.error("[contact] Missing server environment variables:", missingConfiguration.join(", "));
    return response(503, {
      code: "CONTACT_CONFIG_MISSING",
      missing: missingConfiguration,
      error: "Contact email is temporarily unavailable because server email settings are incomplete.",
    });
  }
  if (!EMAIL_PATTERN.test(recipient)) {
    console.error("[contact] CONTACT_TO_EMAIL is not a valid email address.");
    return response(503, { code: "CONTACT_RECIPIENT_INVALID", error: "Contact email is temporarily unavailable because its recipient setting is invalid." });
  }
  if (!validSenderAddress(sender)) {
    console.error("[contact] CONTACT_FROM_EMAIL is not a valid sender address.");
    return response(503, { code: "CONTACT_SENDER_INVALID", error: "Contact email is temporarily unavailable because its sender setting is invalid." });
  }

  const submittedAt = new Date(now).toISOString();
  const plainText = [
    "Website: SEOHub",
    `Visitor's Full Name: ${name}`,
    `Visitor's Email Address: ${email}`,
    `Subject: ${subject}`,
    "",
    "Complete Message:",
    message,
    "",
    `Submission Date and Time: ${submittedAt}`,
  ].join("\n");
  const html = `<h1>New Contact Enquiry</h1><p><strong>Website:</strong> SEOHub</p><p><strong>Visitor's Full Name:</strong> ${escapeHtml(name)}</p><p><strong>Visitor's Email Address:</strong> ${escapeHtml(email)}</p><p><strong>Subject:</strong> ${escapeHtml(subject)}</p><h2>Complete Message</h2><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p><p><strong>Submission Date and Time:</strong> ${escapeHtml(submittedAt)}</p>`;

  try {
    const providerResponse = await fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: email,
        subject: `New Contact Enquiry - ${subject}`,
        text: plainText,
        html,
      }),
    });
    if (!providerResponse.ok) {
      let providerError = {};
      try {
        providerError = await providerResponse.json();
      } catch {
        providerError = {};
      }
      const providerCode = typeof providerError.name === "string"
        ? providerError.name.slice(0, 100)
        : typeof providerError.code === "string" ? providerError.code.slice(0, 100) : "unknown";
      const providerMessage = typeof providerError.message === "string"
        ? providerError.message.replace(/[\r\n\t]/g, " ").slice(0, 500)
        : "No provider message returned.";
      const lowerMessage = providerMessage.toLowerCase();
      let code = "RESEND_REJECTED";
      let error = "The email provider did not accept the message. Please try again later.";
      if (lowerMessage.includes("domain") && lowerMessage.includes("verif") || lowerMessage.includes("only send testing emails")) {
        code = "RESEND_SENDER_NOT_VERIFIED";
        error = "Contact email is temporarily unavailable because the configured sender domain needs verification with the email provider.";
      } else if (lowerMessage.includes("api key") || lowerMessage.includes("authorization") || providerCode === "missing_api_key") {
        code = "RESEND_AUTH_FAILED";
        error = "Contact email is temporarily unavailable because the server email credentials need attention.";
      } else if (lowerMessage.includes("recipient") || lowerMessage.includes("`to`") || lowerMessage.includes(" to field")) {
        code = "RESEND_RECIPIENT_REJECTED";
        error = "The email provider could not accept the configured contact recipient.";
      }
      console.error("[contact] Resend rejected request:", JSON.stringify({ httpStatus: providerResponse.status, providerCode, providerMessage, classification: code }));
      return response(502, { code, error });
    }
    return response(200, { ok: true });
  } catch (error) {
    console.error("[contact] Resend network request failed:", error instanceof Error ? error.name : "unknown error");
    return response(502, { code: "RESEND_NETWORK_ERROR", error: "The contact service could not reach the email provider. Please try again later." });
  }
}
