import { type PresetSlug } from "@/data/presets";
import { LOCALIZED_SLUGS, type Language } from "@/data/translations";
import { SITE_NAME, SITE_URL } from "@/config/site";

type TemplateSeoSchemaProps = {
  lang: Language;
  preset: PresetSlug;
  title: string;
  description: string;
  pageUrl: string;
};

export default function TemplateSeoSchema({
  lang,
  title,
  description,
  pageUrl,
}: TemplateSeoSchemaProps) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/${lang}/${LOCALIZED_SLUGS[lang]}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: title,
        item: pageUrl,
      },
    ],
  };

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    inLanguage: lang,
    name: title,
    description,
    url: pageUrl,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    inLanguage: lang,
    name: `How to generate ${title}`,
    description,
    step: [
      { "@type": "HowToStep", name: "Fill manufacturer and operator details" },
      { "@type": "HowToStep", name: "Select destination countries and warnings" },
      { "@type": "HowToStep", name: "Choose symbols and label format" },
      { "@type": "HowToStep", name: "Export PDF, PNG, and listing text output" },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
    </>
  );
}
