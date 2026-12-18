import test from "node:test";
import assert from "node:assert/strict";
import { bookingDestination, bookingHref } from "../lib/booking-links.ts";

const choices = {
  "ac-repair": "HVAC::Maintenance::Diagnostic Service Call",
  "ac-installation": "HVAC::Maintenance::Ac Install estimate",
  "air-duct-cleaning": "Air Duct Cleaning::Cleaning::Whole House Duct Cleaning",
  "ac-maintenance": "HVAC::Maintenance::Preventive Maintenance",
  "dryer-vent-cleaning": "Dryer Vent Cleaning::Cleaning::Standard Dryer Vent Cleaning",
};

test("every service-specific button redirects to its matching booking service", () => {
  for (const [slug, key] of Object.entries(choices)) {
    assert.equal(bookingHref(slug), "/book-service?service=" + slug);
    const url = new URL(bookingDestination(slug));
    assert.equal(url.origin, "https://top-notch-hvac-manager-release-20261013.onrender.com");
    assert.equal(url.pathname, "/book-online");
    assert.equal(url.searchParams.get("service"), key);
  }
});

test("generic or unknown inputs cannot alter the destination or inject parameters", () => {
  for (const value of [undefined, [], ["ac-repair", "air-duct-cleaning"], "constructor", "__proto__", "https://example.org", "ac-repair&service=other"]) {
    assert.equal(bookingDestination(value), "https://top-notch-hvac-manager-release-20261013.onrender.com/book-online");
  }
});

test("city booking links preserve the service and verified city", () => {
  assert.equal(bookingHref("ac-repair", "pompano-beach"), "/book-service?service=ac-repair&city=pompano-beach");
  assert.equal(bookingHref(undefined, "boca-raton"), "/book-service?city=boca-raton");
  const url = new URL(bookingDestination("ac-repair", "Pompano Beach"));
  assert.equal(url.searchParams.get("service"), choices["ac-repair"]);
  assert.equal(url.searchParams.get("city"), "Pompano Beach");
});

test("shared header and mobile booking links preserve page context", async () => {
  const { bookingHrefForPath } = await import("../lib/booking-links.ts");
  for (const slug of Object.keys(choices)) assert.equal(bookingHrefForPath("/" + slug), bookingHref(slug));
  assert.equal(bookingHrefForPath("/ac-replacement"), bookingHref("ac-installation"));
  assert.equal(bookingHrefForPath("/emergency-ac-repair"), bookingHref("ac-repair"));
  assert.equal(bookingHrefForPath("/service-areas/boca-raton"), bookingHref(undefined, "boca-raton"));
  for (const page of ["/", "/ac-services", "/contact", "/service-areas", "/service-areas/a?b", "/service-areas/a/b", "/constructor"]) assert.equal(bookingHrefForPath(page), "/book-service");
});
