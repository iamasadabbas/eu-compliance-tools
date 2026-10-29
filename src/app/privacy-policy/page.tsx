import type { Metadata } from "next";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Privacy Policy | GPSR LabelCraft",
  description:
    "Privacy policy for GPSR LabelCraft including client-side processing policy, AdSense cookie disclosure, and GDPR consent approach.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar lang="en" />
      <main id="main-content" className="mx-auto w-full max-w-4xl px-4 py-10 text-slate-200 md:px-6">
      <h1 className="text-3xl font-bold text-slate-100">Privacy Policy</h1>
      <p className="mt-3 text-sm text-slate-300">Last updated: 2026-10-29</p>

      <section className="mt-8 space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-5">
        <h2 className="text-xl font-semibold text-slate-100">
          100% Client-Side Local Browser Processing (Zero Server Uploads of Product/RP Data)
        </h2>
        <p>
          GPSR LabelCraft is designed as a browser-executed utility. Manufacturer details, Responsible Person details,
          product identifiers, warning selections, and generated label outputs are processed locally on your device
          using in-browser rendering. We do not require account creation and we do not provide user data upload
          endpoints for label generation.
        </p>
        <p>
          PDF, PNG, and copied compliance text are generated from browser memory at request time. You are responsible
          for storing or sharing exported files through your own systems. We recommend avoiding sensitive personal
          details that are not required for compliance disclosure.
        </p>
      </section>

      <section className="mt-6 space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-5">
        <h2 className="text-xl font-semibold text-slate-100">Google AdSense & DoubleClick DART Cookie Disclosure</h2>
        <p>
          We may use Google AdSense to serve advertisements on this website. Google, as a third-party vendor, may use
          cookies including the DoubleClick DART cookie to serve ads based on a user&apos;s visits to this and other
          websites.
        </p>
        <p>
          Users may opt out of personalized advertising by visiting{" "}
          <a
            href="https://www.google.com/settings/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-300 underline underline-offset-2"
          >
            Google Ads Settings
          </a>{" "}
          or by using consent tools available in their region. Third-party ad networks may also use cookies, scripts,
          and related technologies subject to their own privacy policies.
        </p>
      </section>

      <section className="mt-6 space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-5">
        <h2 className="text-xl font-semibold text-slate-100">GDPR / EU User Consent Policy</h2>
        <p>
          For users in the European Economic Area, we aim to follow consent requirements before using non-essential
          cookies and personalized advertising features. Where required, a consent management workflow may be displayed
          to collect, store, and update user choices.
        </p>
        <p>
          You can request clarification regarding data-related questions via the contact page. Because label generation
          occurs client-side, we typically do not retain form payloads used in your compliance documents.
        </p>
      </section>

      <section className="mt-6 space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-5">
        <h2 className="text-xl font-semibold text-slate-100">Policy Scope</h2>
        <p>
          This policy applies to website usage analytics, advertising disclosures, and operational communications. It
          does not replace the privacy terms of third-party services you choose to use for hosting your product files
          or marketplace documentation.
        </p>
      </section>
    </main>
    </>
  );
}
