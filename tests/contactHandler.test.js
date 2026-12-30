import test from "node:test";
import assert from "node:assert/strict";
import { handleContactRequest, resetContactRateLimitForTests } from "../server/contactHandler.js";

const env = {
  RESEND_API_KEY: "test_key",
  CONTACT_TO_EMAIL: "aishu240106@gmail.com",
  CONTACT_FROM_EMAIL: "SEOHub <hello@example.test>",
};

function makeRequest(payload, { ip = "192.0.2.30", method = "POST" } = {}) {
  const headers = { "Content-Type": "application/json", "X-Real-IP": ip };
  return new Request("http://localhost/api/contact", {
    method,
    headers,
    ...(method === "GET" ? {} : { body: JSON.stringify(payload) }),
  });
}

const validForm = { name: "Aisha Example", email: "visitor@example.com", subject: "Question", message: "Hello SEOHub" };

test.beforeEach(() => resetContactRateLimitForTests());

test("sends validated contact details to the configured recipient after provider acceptance", async () => {
  let sent;
  const result = await handleContactRequest(makeRequest(validForm), {
    env,
    now: Date.UTC(2026, 0, 2, 3, 4, 5),
    fetchImpl: async (url, options) => {
      assert.equal(url, "https://api.resend.com/emails");
      sent = JSON.parse(options.body);
      return new Response(JSON.stringify({ id: "email_123" }), { status: 200 });
    },
  });

  assert.equal(result.status, 200);
  assert.deepEqual(await result.json(), { ok: true });
  assert.deepEqual(sent.to, ["aishu240106@gmail.com"]);
  assert.equal(sent.reply_to, validForm.email);
  assert.equal(sent.subject, "New Contact Enquiry - Question");
  assert.match(sent.text, /Submission Date and Time: 2026-01-02T03:04:05.000Z/);
});

test("rejects invalid email and missing required fields without calling provider", async () => {
  for (const payload of [
    { ...validForm, email: "not-an-email" },
    { ...validForm, subject: "" },
    { ...validForm, message: "" },
    { ...validForm, name: "" },
  ]) {
    const result = await handleContactRequest(makeRequest(payload), { env, fetchImpl: () => assert.fail("provider must not run") });
    assert.equal(result.status, 400);
  }
});

test("rejects non-POST requests and honeypot submissions", async () => {
  const methodResult = await handleContactRequest(makeRequest({}, { method: "GET" }), { env });
  const spamResult = await handleContactRequest(makeRequest({ ...validForm, website: "bot link" }), { env });
  assert.equal(methodResult.status, 405);
  assert.equal(spamResult.status, 400);
});

test("returns a safe failure when Resend rejects the email", async () => {
  const result = await handleContactRequest(makeRequest(validForm), {
    env,
    fetchImpl: async () => new Response(JSON.stringify({ name: "validation_error", message: "API key is invalid" }), { status: 401 }),
  });
  assert.equal(result.status, 502);
  assert.deepEqual(await result.json(), {
    code: "RESEND_AUTH_FAILED",
    error: "Contact email is temporarily unavailable because the server email credentials need attention.",
  });
});

test("identifies an unverified sender without exposing the provider response", async () => {
  const result = await handleContactRequest(makeRequest(validForm), {
    env,
    fetchImpl: async () => new Response(JSON.stringify({ name: "validation_error", message: "The sender domain is not verified." }), { status: 403 }),
  });
  assert.equal(result.status, 502);
  const payload = await result.json();
  assert.equal(payload.code, "RESEND_SENDER_NOT_VERIFIED");
  assert.doesNotMatch(payload.error, /sender domain is not verified/i);
});

test("returns a safe failure on network errors", async () => {
  const result = await handleContactRequest(makeRequest(validForm), {
    env,
    fetchImpl: async () => { throw new Error("network detail"); },
  });
  assert.equal(result.status, 502);
  assert.deepEqual(await result.json(), {
    code: "RESEND_NETWORK_ERROR",
    error: "The contact service could not reach the email provider. Please try again later.",
  });
});

test("requires server environment configuration", async () => {
  const result = await handleContactRequest(makeRequest(validForm), { env: {}, fetchImpl: () => assert.fail("provider must not run") });
  assert.equal(result.status, 503);
  assert.deepEqual(await result.json(), {
    code: "CONTACT_CONFIG_MISSING",
    missing: ["RESEND_API_KEY", "CONTACT_FROM_EMAIL"],
    error: "Contact email is temporarily unavailable because server email settings are incomplete.",
  });
});

test("defaults the recipient to the official address when it is not configured", async () => {
  let sent;
  const result = await handleContactRequest(makeRequest(validForm), {
    env: { RESEND_API_KEY: "test_key", CONTACT_FROM_EMAIL: env.CONTACT_FROM_EMAIL },
    fetchImpl: async (_url, options) => {
      sent = JSON.parse(options.body);
      return new Response(JSON.stringify({ id: "email_default_recipient" }), { status: 200 });
    },
  });
  assert.equal(result.status, 200);
  assert.deepEqual(sent.to, ["aishu240106@gmail.com"]);
});

test("rate limits repeated requests from the same IP", async () => {
  const first = await handleContactRequest(makeRequest(validForm), { env, now: 1000, fetchImpl: async () => new Response("{}") });
  assert.equal(first.status, 200);
  for (let attempt = 1; attempt < 5; attempt += 1) {
    const result = await handleContactRequest(makeRequest(validForm), { env, now: 1000 + attempt, fetchImpl: async () => new Response("{}") });
    assert.equal(result.status, 200);
  }
  const limited = await handleContactRequest(makeRequest(validForm), { env, now: 1006, fetchImpl: () => assert.fail("provider must not run") });
  assert.equal(limited.status, 429);
});
