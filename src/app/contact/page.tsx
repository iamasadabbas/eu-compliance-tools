import type { Metadata } from "next";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Contact & About | GPSR LabelCraft",
  description:
    "Contact GPSR LabelCraft and learn about the mission to support cross-border SMBs and marketplace sellers with practical compliance formatting tools.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar lang="en" />
      <main id="main-content" className="mx-auto w-full max-w-4xl px-4 py-10 text-slate-200 md:px-6">
      <h1 className="text-3xl font-bold text-slate-100">Contact & About</h1>
      <p className="mt-3 text-sm text-slate-300">Support: hello@gpsr-labelcraft.com</p>

      <section className="mt-8 space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-5">
        <h2 className="text-xl font-semibold text-slate-100">Our Mission</h2>
        <p>
          GPSR LabelCraft is built to help cross-border SMBs, independent brands, and marketplace sellers create
          consistent product safety disclosures for EU listings. We focus on practical output generation: print labels,
          safety image assets, and structured compliance text blocks that teams can use quickly.
        </p>
        <p>
          The platform emphasizes privacy-first execution by processing label data in the browser. This approach helps
          sellers handle sensitive product and responsible-person details without uploading content to a remote label
          builder database.
        </p>
      </section>

      <section className="mt-6 space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-5">
        <h2 className="text-xl font-semibold text-slate-100">Who We Serve</h2>
        <p>
          We support Amazon, Etsy, and Shopify merchants selling into EU markets, especially teams that need multilingual
          warning content and repeatable compliance formatting workflows across multiple SKUs.
        </p>
      </section>

      <section className="mt-6 space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-5">
        <h2 className="text-xl font-semibold text-slate-100">Contact Channels</h2>
        <p>
          For product questions, partnership inquiries, or policy clarifications, contact{" "}
          <a href="mailto:hello@gpsr-labelcraft.com" className="text-indigo-300 underline underline-offset-2">
            hello@gpsr-labelcraft.com
          </a>
          .
        </p>
        <p>
          We respond in English and support requests from sellers operating in Germany, France, Spain, Italy,
          Netherlands, Poland, and broader EU destinations.
        </p>
      </section>
    </main>
    </>
  );
}
