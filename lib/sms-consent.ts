// Keep the disclosure displayed at opt-in and its server-side audit record in sync.
// Change this version whenever the wording changes.
export const SMS_CONSENT_VERSION = "2026-12-11";
export const SMS_CONSENT_DISCLOSURE =
  "I agree to receive recurring service-related text messages from Top Notch Dryer Vent Cleaning Inc. at the mobile number I provided, including estimates, invoices, payment confirmations, appointment updates, and customer support. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. SMS consent is optional and is not a condition of purchase.";

export function smsConsentAudit(consented: boolean, receivedAt: string) {
  return [
    "WEBSITE SMS CONSENT RECORD (server-generated)",
    "Consent: " + (consented ? "YES — service-related SMS" : "NO — do not send SMS"),
    "Source: /contact service request form",
    "Received (UTC): " + receivedAt,
    "Disclosure version: " + SMS_CONSENT_VERSION,
    "Disclosure: " + SMS_CONSENT_DISCLOSURE,
  ].join("\n");
}

export function buildContactMessage(message: string, consented: boolean, receivedAt: string) {
  return smsConsentAudit(consented, receivedAt) + "\n\nCUSTOMER MESSAGE (unverified free text)\n" + (message || "None");
}
