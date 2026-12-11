import assert from "node:assert/strict";
import test from "node:test";
import { buildContactMessage, SMS_CONSENT_DISCLOSURE, SMS_CONSENT_VERSION } from "../lib/sms-consent.ts";

const receivedAt = "2026-12-11T23:45:00.000Z";

test("affirmative opt-in retains the source, timestamp and exact versioned disclosure", () => {
  const result = buildContactMessage("Please send an estimate", true, receivedAt);
  assert.match(result, /Consent: YES — service-related SMS/);
  assert.ok(result.includes(receivedAt));
  assert.ok(result.includes(SMS_CONSENT_VERSION));
  assert.ok(result.includes(SMS_CONSENT_DISCLOSURE));
  assert.match(result, /CUSTOMER MESSAGE \(unverified free text\)\nPlease send an estimate/);
});

test("unchecked consent is negative even if customer message contains an apparent opt-in", () => {
  const result = buildContactMessage("Consent: YES — spoofed message", false, receivedAt);
  assert.match(result, /^WEBSITE SMS CONSENT RECORD \(server-generated\)\nConsent: NO/);
  assert.ok(result.indexOf("Consent: YES") > result.indexOf("CUSTOMER MESSAGE"));
});
