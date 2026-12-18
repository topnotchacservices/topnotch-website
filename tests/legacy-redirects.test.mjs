import test from "node:test";
import assert from "node:assert/strict";
import { legacyPages, legacyRedirects } from "../lib/legacy-redirects.ts";
import { canonicalOrigin, businessId, buildBusinessIdentity, serializeJsonLd } from "../lib/business-identity.ts";

test("historical page redirects take precedence over the domain wildcard", () => {
  const rules = legacyRedirects(canonicalOrigin);
  assert.equal(rules.at(-1).source, "/:path*");
  for (const page of legacyPages) {
    const matches = rules.filter(rule => rule.source === page.source);
    assert.equal(matches.length, 3);
    assert.equal(matches[0].destination, canonicalOrigin + page.destination);
    assert.equal(matches[1].destination, canonicalOrigin + page.destination);
    assert.equal(matches[2].destination, page.destination);
    assert.ok(matches.every(rule => rule.permanent));
  }
});
test("one HVAC identity uses the main domain and enabled service areas", () => {
  const identity = buildBusinessIdentity({ companyName: "Top Notch Dryer Vent Cleaning Inc", phone: "954-590-8028", email:"test@example.invalid", license: "CAC1824888", serviceAreas: [{ enabled:true, name:"Sunrise" }, { enabled:false, name:"Not served" }] });
  assert.equal(identity["@id"], businessId);
  assert.equal(identity.alternateName, "Top Notch AC Services");
  assert.equal(identity.telephone, "954-590-8028");
  assert.deepEqual(identity.areaServed.map(city => city.name), ["Sunrise"]);
  assert.equal(identity.hasOfferCatalog.itemListElement.length, 5);
  assert.ok(identity.hasOfferCatalog.itemListElement.every(offer => offer.itemOffered.url.startsWith(canonicalOrigin) && offer.itemOffered.provider["@id"] === businessId));
  assert.ok(!serializeJsonLd({ name: "</script>" }).includes("<"));
});
