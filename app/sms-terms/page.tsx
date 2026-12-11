import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "SMS Terms and Conditions",
  description: "Terms of the Top Notch Dryer Vent Cleaning Inc. service-related messaging program.",
  alternates: { canonical: "/sms-terms" },
};

export default function SmsTermsPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-white text-slate-900">
        <header className="border-b border-sky-100 bg-[#edf8fc] px-5 py-14 sm:px-8">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-4xl font-black text-[#082544]">SMS Terms and Conditions</h1>
            <p className="mt-4 leading-7 text-slate-700">
              Top Notch Dryer Vent Cleaning Inc. (also operating as Top Notch AC Services) — Service Text Messages.
            </p>
            <p className="mt-2 text-sm text-slate-600">Effective December 11, 2026</p>
          </div>
        </header>
        <div className="mx-auto max-w-3xl space-y-10 px-5 py-12 leading-7 text-slate-700 sm:px-8 sm:py-16">
          <section>
            <h2 className="text-xl font-bold text-[#082544]">Program and enrollment</h2>
            <p className="mt-3">
              Customers who affirmatively opt in may receive recurring, non-promotional service texts from Top Notch Dryer Vent Cleaning Inc.
              These may include requested estimates, invoices and payment links, payment confirmations, appointment and job updates,
              and responses to service questions. Consent to receive SMS is voluntary and is not required to purchase services.
              You can request service by phone or email instead. To enroll, select the separate optional SMS checkbox on the{" "}
              <Link className="font-bold text-sky-700 underline" href="/contact#request-service">service request form</Link>.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-[#082544]">Frequency and charges</h2>
            <p className="mt-3">
              Message frequency varies with your service requests and communications. Message and data rates may apply according to your mobile plan.
              Wireless carriers are not responsible for delayed or undelivered messages.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-[#082544]">Stop or get help</h2>
            <p className="mt-3">
              Reply STOP to cancel service texts. We will respect your opt-out and may send one confirmation of the cancellation.
              Reply HELP for assistance, call <a className="font-bold text-sky-700 underline" href="tel:+19545908028">954-590-8028</a>, or email{" "}
              <a className="font-bold text-sky-700 underline" href="mailto:topnotch.acservices@gmail.com">topnotch.acservices@gmail.com</a>.
              If you wish to receive texts again, you must opt in again. For urgent service, please call the office directly.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-[#082544]">Privacy</h2>
            <p className="mt-3">
              Please read our <Link className="font-bold text-sky-700 underline" href="/privacy">Privacy Policy</Link> to learn how we process
              your contact details and consent information. This SMS program is for service-related communications, not promotional messages.
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
