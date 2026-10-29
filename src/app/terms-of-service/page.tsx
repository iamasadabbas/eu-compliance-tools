import type { Metadata } from "next";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Terms of Service | GPSR LabelCraft",
  description:
    "Terms of Service for GPSR LabelCraft, including legal scope, non-liability, and regulatory role limitations.",
};

export default function TermsOfServicePage() {
  return (
    <>
      <Navbar lang="en" />
      <main id="main-content" className="mx-auto w-full max-w-4xl px-4 py-10 text-slate-200 md:px-6">
      <h1 className="text-3xl font-bold text-slate-100">Terms of Service</h1>
      <p className="mt-3 text-sm text-slate-300">Last updated: 2026-10-29</p>

      <section className="mt-8 space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-5">
        <h2 className="text-xl font-semibold text-slate-100">Service Description</h2>
        <p>
          GPSR LabelCraft is a document formatting and export utility that helps users structure product safety labels,
          warnings, and marketplace disclosure text. The service provides templates, rendering tools, and output
          formatting only.
        </p>
      </section>

      <section className="mt-6 space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-5">
        <h2 className="text-xl font-semibold text-slate-100">No Legal Advice or Representation</h2>
        <p>
          GPSR LabelCraft does not provide legal advice, legal interpretation, or regulatory certification. Use of this
          service does not create a lawyer-client relationship or consulting engagement. You remain solely responsible
          for verifying that your final labels and listings satisfy all applicable laws and marketplace requirements.
        </p>
      </section>

      <section className="mt-6 space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-5">
        <h2 className="text-xl font-semibold text-slate-100">Non-Liability for EU Regulatory Roles</h2>
        <p>
          GPSR LabelCraft does not act as, appoint, or replace an EU Authorized Representative, EU Responsible Person,
          importer, manufacturer, distributor, or any other economic operator under Regulation (EU) 2023/988. Any
          references to such roles in generated outputs are based solely on user-provided information.
        </p>
      </section>

      <section className="mt-6 space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-5">
        <h2 className="text-xl font-semibold text-slate-100">User Responsibilities</h2>
        <p>
          You agree to provide accurate data, maintain supporting technical documentation, and perform your own legal
          and regulatory validation before publishing or printing outputs. You are responsible for your use of generated
          files on Amazon, Etsy, Shopify, or other sales channels.
        </p>
      </section>

      <section className="mt-6 space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-5">
        <h2 className="text-xl font-semibold text-slate-100">Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by law, GPSR LabelCraft and its operators are not liable for any direct,
          indirect, incidental, consequential, regulatory, commercial, or reputational damages arising from use or
          misuse of the tool, generated outputs, or reliance on formatted content.
        </p>
      </section>
    </main>
    </>
  );
}
