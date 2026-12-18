import test from "node:test";
import assert from "node:assert/strict";
import { conversionIntent, conversionPage } from "../lib/conversion-intent.ts";

const origin = "https://www.topnotchdryerventcleaning.com";
test("only deliberate phone and same-site booking links are classified", () => {
  assert.equal(conversionIntent("tel:9545908028", origin), "phone");
  assert.equal(conversionIntent("/book-service?service=ac-repair&city=sunrise", origin), "booking");
  assert.equal(conversionIntent(origin + "/book-service", origin), "booking");
  for (const url of ["/contact", "#request-service", "/ac-repair", "https://example.org/book-service", "//example.org/book-service", "mailto:office@example.org", "/book-service-extra", "javascript:void(0)"]) assert.equal(conversionIntent(url, origin), null);
});
test("conversion page context is limited to public categories", () => {
  assert.equal(conversionPage("/ac-repair"), "/ac-repair");
  assert.equal(conversionPage("/service-areas/sunrise"), "/service-areas/[city]");
  assert.equal(conversionPage("/admin/customer/123"), "/other");
  assert.equal(conversionPage("/contact?email=private@example.org"), "/other");
});
