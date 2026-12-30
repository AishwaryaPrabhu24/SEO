import { handleContactRequest } from "../server/contactHandler.js";

export default async function contactApi(req, res) {
  const headers = new Headers();
  for (const [name, value] of Object.entries(req.headers || {})) {
    if (typeof value === "string") headers.set(name, value);
    else if (Array.isArray(value)) headers.set(name, value.join(", "));
  }

  let body;
  if (req.method !== "GET" && req.method !== "HEAD") {
    body = typeof req.body === "string" ? req.body : JSON.stringify(req.body ?? {});
    if (!headers.has("content-type")) headers.set("content-type", "application/json");
    headers.set("content-length", String(new TextEncoder().encode(body).length));
  }

  const request = new Request(`https://${headers.get("host") || "localhost"}/api/contact`, {
    method: req.method || "GET",
    headers,
    ...(body === undefined ? {} : { body }),
  });
  const result = await handleContactRequest(request);
  const payload = await result.json();
  res.statusCode = result.status;
  for (const [name, value] of result.headers) res.setHeader(name, value);
  res.end(JSON.stringify(payload));
}
