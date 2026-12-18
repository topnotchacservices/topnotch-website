"use client";

import { useEffect } from "react";
import Script from "next/script";
import { conversionIntent, conversionPage } from "@/lib/conversion-intent";

// Leave disabled until the owner approves the consent and measurement setup.
const approved = process.env.NEXT_PUBLIC_GOOGLE_ADS_MEASUREMENT_APPROVED === "true";
const bookingClickLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_BOOKING_CLICK_LABEL;
const validBookingClickLabel = bookingClickLabel && /^[A-Za-z0-9_-]+$/.test(bookingClickLabel) ? bookingClickLabel : null;
const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const phoneClickLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_PHONE_CLICK_LABEL;
const formSubmitLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_FORM_SUBMIT_LABEL;
const validAdsId = adsId && /^AW-\d+$/.test(adsId) ? adsId : null;
const validPhoneClickLabel = phoneClickLabel && /^[A-Za-z0-9_-]+$/.test(phoneClickLabel) ? phoneClickLabel : null;
const validFormSubmitLabel = formSubmitLabel && /^[A-Za-z0-9_-]+$/.test(formSubmitLabel) ? formSubmitLabel : null;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function sendConversion(label: string | null) {
  if (!approved || !validAdsId || !label) return;
  window.gtag?.("event", "conversion", { send_to: `${validAdsId}/${label}`, page_path: conversionPage(window.location.pathname) });
}

export function trackContactFormSuccess() {
  sendConversion(validFormSubmitLabel);
}

export function GoogleAdsTracking() {
  useEffect(() => {
    if (!approved || !validAdsId || (!validPhoneClickLabel && !validBookingClickLabel)) return;

    function handleClick(event: MouseEvent) {
      if (!(event.target instanceof Element) || event.button !== 0 || event.defaultPrevented) return;
      const link = event.target.closest("a[href]");
      const href = link?.getAttribute("href");
      if (!href) return;
      const intent = conversionIntent(href, window.location.origin);
      if (intent === "phone") sendConversion(validPhoneClickLabel);
      if (intent === "booking") sendConversion(validBookingClickLabel);
    }

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  if (!approved || !validAdsId || (!validPhoneClickLabel && !validFormSubmitLabel && !validBookingClickLabel)) return null;

  return (
    <>
      <Script id="google-ads-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || []; window.gtag = function(){window.dataLayer.push(arguments)}; window.gtag('js', new Date()); window.gtag('config', '${validAdsId}');`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${validAdsId}`} strategy="afterInteractive" />
    </>
  );
}