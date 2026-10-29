import {
  DEFAULT_FORM_DATA,
  type DestinationCountry,
  type GpsrFormData,
  type Language,
  type WarningKey,
} from "@/data/translations";

export const PRESET_SLUGS = [
  "etsy-handmade-jewelry-crafts",
  "candles-home-fragrance",
  "toys-children-products",
  "cosmetics-skincare",
  "apparel-textiles",
  "electronics-ce-weee",
] as const;

export type PresetSlug = (typeof PRESET_SLUGS)[number];

type PresetLocaleContent = {
  title: string;
  description: string;
  shortLabel: string;
  guideTitle: string;
};

type PresetConfig = {
  slug: PresetSlug;
  locale: Record<Language, PresetLocaleContent>;
  defaults: {
    productName: string;
    model: string;
    destinations: DestinationCountry[];
    selectedWarnings: WarningKey[];
    symbols: GpsrFormData["symbols"];
    labelFormat: GpsrFormData["labelFormat"];
  };
  guideParagraphs: string[];
};

export const PRESETS: Record<PresetSlug, PresetConfig> = {
  "etsy-handmade-jewelry-crafts": {
    slug: "etsy-handmade-jewelry-crafts",
    locale: {
      en: {
        title: "GPSR Label Generator for Etsy Handmade Jewelry & Crafts",
        description:
          "Generate GPSR-ready labels, warnings, and listing safety blocks for Etsy handmade jewelry, accessories, and craft products.",
        shortLabel: "Etsy Handmade Jewelry & Crafts",
        guideTitle: "Etsy Handmade Jewelry GPSR Compliance Guide",
      },
      de: {
        title: "GPSR-Etiketten-Generator für Etsy Handmade Schmuck & Crafts",
        description:
          "Erstellen Sie GPSR-konforme Etiketten und Sicherheitstexte für Etsy Handmade Schmuck und Bastelprodukte.",
        shortLabel: "Etsy Handmade Schmuck & Crafts",
        guideTitle: "GPSR-Leitfaden für Etsy Handmade Schmuck",
      },
      fr: {
        title: "Générateur GPSR pour bijoux artisanaux Etsy et créations",
        description:
          "Créez des étiquettes GPSR et des textes conformité pour bijoux artisanaux Etsy et produits créatifs.",
        shortLabel: "Bijoux artisanaux Etsy",
        guideTitle: "Guide GPSR pour bijoux artisanaux Etsy",
      },
      es: {
        title: "Generador GPSR para joyería artesanal y crafts en Etsy",
        description:
          "Crea etiquetas GPSR y textos de cumplimiento para joyería artesanal y productos handmade en Etsy.",
        shortLabel: "Joyería artesanal Etsy",
        guideTitle: "Guía GPSR para joyería artesanal en Etsy",
      },
    },
    defaults: {
      productName: "Handmade Sterling Silver Moon Necklace",
      model: "Type: Pendant Necklace | Batch: ETSY-JWL-2026-11 | SKU: HND-MOON-925",
      destinations: ["DE", "FR", "ES", "IT", "NL", "IE"],
      selectedWarnings: ["choking_hazard", "read_manual", "plastic_bag"],
      symbols: {
        ce: false,
        weee: false,
        age03: true,
        fire: false,
        fragile: true,
        recyclable: true,
      },
      labelFormat: "50x30_compact",
    },
    guideParagraphs: [
      "Handmade jewelry and craft goods sold on Etsy are often low-volume products, but GPSR obligations still apply when these items are offered to EU consumers. Sellers should treat each listing as a product communication point that must clearly identify who made the item, where that economic operator can be contacted, and what known risks should be presented to buyers. A polished compliance workflow prevents repeated marketplace questions and reduces listing interruption risk.",
      "For jewelry makers, traceability starts with consistent naming and batch logic. Even if you make only small runs, assign a simple model and batch convention that maps to your workshop records and material invoices. If a customer reports an issue or authorities ask for details, you should be able to locate the exact production lot quickly. This discipline becomes increasingly valuable once your catalog grows beyond a few products.",
      "Small-part and suffocation warnings are highly relevant in handmade categories that include beads, charms, clasps, and packaging bags. GPSR communication should match realistic hazards, not generic copy pasted across every listing. If your product contains detachable components, use explicit wording and keep warning visibility high in both the label and listing description. For gift items, multilingual warnings help buyers in destination countries understand risk without ambiguity.",
      "On Etsy, your compliance text should align with the information shown in images and any downloadable safety documents. If your technical and care notes are hosted online, include a stable QR link and make sure it remains available after purchase. A broken documentation URL can undermine trust during a random compliance check even when your product is otherwise safe.",
      "Because jewelry labels are often small, focus on readable hierarchy: operator details first, product identification second, then warnings and symbols. Compact label formats can still be compliant if they are legible and paired with a fuller marketplace disclosure block. Use high-contrast black text on white background for print clarity and test one physical print run before shipping at scale.",
      "Treat your Etsy safety label system as an ongoing process rather than a one-time setup. Revisit language coverage when you expand to new EU markets, refresh warnings when components change, and keep records synchronized with your listed product variants. Consistency and traceability are the practical foundations that make handmade GPSR compliance manageable for solo makers and small studios.",
    ],
  },
  "candles-home-fragrance": {
    slug: "candles-home-fragrance",
    locale: {
      en: {
        title: "GPSR Candle & Home Fragrance Safety Label Maker",
        description:
          "Create safety warning labels and marketplace disclosure text for candles, wax melts, reed diffusers, and home fragrance products.",
        shortLabel: "Candles & Home Fragrance",
        guideTitle: "Candle and Home Fragrance GPSR Label Guide",
      },
      de: {
        title: "GPSR Sicherheitsetiketten-Generator für Kerzen & Home Fragrance",
        description:
          "Erstellen Sie Warnetiketten und Marktplatztexte für Kerzen, Duftwachs und Raumdüfte.",
        shortLabel: "Kerzen & Home Fragrance",
        guideTitle: "GPSR-Leitfaden für Kerzen und Raumduft",
      },
      fr: {
        title: "Générateur d'étiquettes sécurité GPSR pour bougies et parfums d'intérieur",
        description:
          "Créez des avertissements et textes conformité pour bougies, fondants parfumés et diffuseurs.",
        shortLabel: "Bougies & parfum maison",
        guideTitle: "Guide GPSR bougies et parfum d'intérieur",
      },
      es: {
        title: "Generador GPSR de etiquetas de seguridad para velas y hogar",
        description:
          "Genera advertencias y textos de cumplimiento para velas, wax melts y fragancias para el hogar.",
        shortLabel: "Velas y fragancias",
        guideTitle: "Guía GPSR para velas y fragancias del hogar",
      },
    },
    defaults: {
      productName: "Soy Wax Candle - Cedar & Citrus 220g",
      model: "Model: CNDL-CC220 | Batch: LOT-2026-10 | Burn Time: 42h",
      destinations: ["DE", "FR", "ES", "IT", "NL", "PL", "IE"],
      selectedWarnings: ["fire_hazard", "read_manual", "plastic_bag"],
      symbols: {
        ce: false,
        weee: false,
        age03: false,
        fire: true,
        fragile: true,
        recyclable: true,
      },
      labelFormat: "100x50_thermal",
    },
    guideParagraphs: [
      "Candle and home fragrance sellers operate in a category where clear hazard communication is essential. Products involving open flame, heated wax, fragrance oils, and glass containers require labels that move beyond branding and provide direct, practical safety instructions. Under GPSR, the objective is to ensure consumers understand foreseeable risks before and during product use, regardless of whether the sale occurs on your own site, Etsy, Amazon, or another marketplace.",
      "A strong candle compliance label starts with operator traceability. Include manufacturer details that are complete and stable across all channels, then pair each listing with product identifiers such as scent variant, vessel type, and batch code. If you source from contract manufacturers, maintain internal records that map each lot to wax composition, wick type, and fragrance supplier data so you can respond quickly to incident reports or quality concerns.",
      "Fire warnings are typically central for candles and some diffusers. Avoid vague language and communicate core precautions in concise statements. If glass breakage is possible in transport or use, include fragile handling indicators and ensure packaging reflects that risk. For products with small decorative elements, evaluate whether choking warnings are appropriate based on realistic user scenarios and packaging presentation.",
      "Marketplaces increasingly assess whether safety communication is visible in listing media, not only in long-form description text. A dedicated safety image generated from your label can help standardize that visual proof. Keep warning hierarchy readable on mobile screens, and verify that translated warnings match destination markets where you ship. Consistency across product image, downloadable document, and on-package label reduces moderation friction.",
      "When labels are printed on thermal stock, test durability and contrast under warehouse conditions. Smudged or low-density print can reduce legibility and create avoidable compliance risk. For small jars and tins, consider a compact label for the physical product and a more detailed marketplace text block that repeats key warnings and operator information in full format.",
      "GPSR readiness in this niche depends on repeatable operating practice: controlled templates, versioned warning text, and update discipline whenever formulas, vessels, or destination markets change. Treat each new scent line as a compliance release, not just a marketing launch, and your documentation footprint will scale cleanly as your brand grows.",
    ],
  },
  "toys-children-products": {
    slug: "toys-children-products",
    locale: {
      en: {
        title: "GPSR Toy EN-71 & Age Warning Label Generator",
        description:
          "Generate toy safety labels with age restrictions, choking warnings, and multilingual consumer messaging for EU marketplace sales.",
        shortLabel: "Toys & Children Products",
        guideTitle: "Toy Safety, EN-71, and GPSR Labeling Guide",
      },
      de: {
        title: "GPSR-Spielzeug-Etikettengenerator mit EN-71 und Alterswarnung",
        description:
          "Erstellen Sie Spielzeug-Sicherheitslabels mit Altersangaben, Erstickungswarnungen und Mehrsprachigkeit.",
        shortLabel: "Spielzeug & Kinderprodukte",
        guideTitle: "Leitfaden EN-71 und GPSR für Spielzeug",
      },
      fr: {
        title: "Générateur GPSR jouets EN-71 et avertissements d'âge",
        description:
          "Créez des étiquettes de sécurité jouets avec avertissements d'âge et textes multilingues pour l'UE.",
        shortLabel: "Jouets et produits enfants",
        guideTitle: "Guide EN-71 et GPSR pour jouets",
      },
      es: {
        title: "Generador GPSR para juguetes EN-71 y advertencias de edad",
        description:
          "Genera etiquetas de seguridad para juguetes con advertencias de edad y textos multilingües para la UE.",
        shortLabel: "Juguetes y productos infantiles",
        guideTitle: "Guía EN-71 y GPSR para juguetes",
      },
    },
    defaults: {
      productName: "Wooden Stacking Animal Puzzle",
      model: "Model: TOY-EN71-STACK | Batch: KIDS-2026-09 | Age Grade: 3+",
      destinations: ["DE", "FR", "ES", "IT", "NL", "PL", "IE"],
      selectedWarnings: ["choking_hazard", "read_manual", "plastic_bag"],
      symbols: {
        ce: true,
        weee: false,
        age03: true,
        fire: false,
        fragile: false,
        recyclable: true,
      },
      labelFormat: "4x6_thermal",
    },
    guideParagraphs: [
      "Toy and children product listings are among the most scrutinized categories in EU commerce. GPSR expectations intersect with toy-specific safety frameworks and practical child-risk communication, which means your labels must be precise, legible, and aligned with product age grading logic. Even for low-volume sellers, inconsistent warnings or missing operator information can trigger listing restrictions and delayed reinstatement.",
      "For toys, age suitability is not just a merchandising detail. If a product contains small components, detachable accessories, or packaging pieces that can create aspiration risk, an explicit under-36-month warning is often essential. This warning should appear in a clear visual block and be reinforced by a recognizable symbol. Ensure your age messaging remains consistent across packaging, product images, and listing text.",
      "Traceability should include a stable model name and batch convention tied to your conformity records and supplier tests. If your toy line evolves with material or design updates, assign version-aware identifiers so that each batch can be tracked accurately. This approach supports efficient incident handling and demonstrates operational control when authorities request evidence.",
      "Multilingual warnings are especially important in this niche because caregivers need immediate comprehension of usage constraints. If you ship to multiple countries, include translated warnings by destination and avoid machine-translated phrasing that changes legal meaning. A maintained warning dictionary helps keep phrasing consistent as your catalog expands.",
      "When marketplace reviewers assess toy compliance, they often compare your safety image, bullet points, and detail-page description for consistency. A dedicated safety image that clearly shows operator details, age warnings, and key symbols can reduce back-and-forth during validation. For products sold on Amazon, this image can complement your supporting documentation workflow and reduce manual clarification requests.",
      "Operationally, treat every toy release as a controlled compliance package: tested product, structured label output, aligned listing text, and archived revision history. This process lowers risk, speeds international scaling, and gives parents confidence that safety communication has been designed deliberately rather than added as an afterthought.",
    ],
  },
  "cosmetics-skincare": {
    slug: "cosmetics-skincare",
    locale: {
      en: {
        title: "GPSR Cosmetics & Beauty RP Label Maker",
        description:
          "Create compliant product safety label blocks for cosmetics, skincare, and beauty products with EU Responsible Person details.",
        shortLabel: "Cosmetics & Skincare",
        guideTitle: "Cosmetics and Skincare Labeling Guide",
      },
      de: {
        title: "GPSR-Label Maker für Kosmetik, Beauty und EU-RP-Angaben",
        description:
          "Erstellen Sie Sicherheits- und RP-Etikettenblöcke für Kosmetik- und Hautpflegeprodukte.",
        shortLabel: "Kosmetik & Skincare",
        guideTitle: "Leitfaden für Kosmetik- und Skincare-Labels",
      },
      fr: {
        title: "Générateur GPSR pour cosmétiques, beauté et RP UE",
        description:
          "Créez des blocs d'étiquetage sécurité et personne responsable pour cosmétiques et soins.",
        shortLabel: "Cosmétiques & skincare",
        guideTitle: "Guide d'étiquetage cosmétique et soin",
      },
      es: {
        title: "Generador GPSR para cosmética, belleza y RP UE",
        description:
          "Crea bloques de etiquetado de seguridad y persona responsable para cosmética y cuidado de la piel.",
        shortLabel: "Cosmética y skincare",
        guideTitle: "Guía de etiquetado para cosmética y skincare",
      },
    },
    defaults: {
      productName: "Vitamin C Brightening Face Serum 30ml",
      model: "Model: COS-VITC-30 | Batch: BATCH-VC-2026-12 | PAO: 12M",
      destinations: ["DE", "FR", "ES", "IT", "NL", "PL", "IE"],
      selectedWarnings: ["cosmetic_external", "read_manual", "plastic_bag"],
      symbols: {
        ce: false,
        weee: false,
        age03: false,
        fire: false,
        fragile: true,
        recyclable: true,
      },
      labelFormat: "100x50_thermal",
    },
    guideParagraphs: [
      "Cosmetics and skincare products require a careful balance between marketing claims and mandatory safety communication. While product presentation often focuses on ingredients and benefits, compliance workflows must guarantee traceable operator details, clear usage boundaries, and consistent multilingual warnings where relevant. For EU marketplace sales, those fundamentals are increasingly reviewed through listing content as well as on-product labeling.",
      "A reliable cosmetics label begins with precise identification of manufacturer and EU-based responsible contact information. Buyers, platforms, and authorities need to determine who can provide product documentation quickly. In cross-border settings, incomplete addresses or generic contact entries can delay verification and create avoidable friction in category checks.",
      "External-use warnings are common for many skincare items and should be phrased in simple, direct language. If eye contact or misuse could cause irritation, present this clearly in both label output and product description text. Consider the practical customer journey: shoppers may see your listing image first, then skim description bullets, and only later read packaging in hand.",
      "Batch and model traceability matter for complaint handling and corrective actions. Establish a naming structure that captures formula variant, production period, and package size so issues can be isolated quickly. If you rely on private-label production, preserve documentation that links each lot to ingredient specifications and manufacturing controls.",
      "Marketplace-facing compliance should also include stable access to extended safety information. If you host care or ingredient support documents online, verify QR links are persistent and mobile readable. Broken links or stale documentation can weaken confidence in your internal controls even when primary labeling appears complete.",
      "As your cosmetics range expands, template-driven labels reduce risk of omission and maintain consistent legal messaging. Revalidate warnings whenever formulations, packaging, or intended user groups change. The operational goal is not only to meet baseline requirements once, but to sustain a repeatable compliance standard that scales with product launches and seasonal collections.",
    ],
  },
  "apparel-textiles": {
    slug: "apparel-textiles",
    locale: {
      en: {
        title: "GPSR Clothing, Apparel & Textile Care Label Builder",
        description:
          "Build structured safety and product-identification labels for apparel, textile accessories, and marketplace compliance pages.",
        shortLabel: "Apparel & Textiles",
        guideTitle: "Apparel and Textile GPSR Label Guide",
      },
      de: {
        title: "GPSR Label Builder für Kleidung, Apparel und Textilien",
        description:
          "Erstellen Sie strukturierte Sicherheits- und Identifikationsetiketten für Bekleidung und Textilprodukte.",
        shortLabel: "Bekleidung & Textilien",
        guideTitle: "GPSR-Leitfaden für Bekleidung und Textil",
      },
      fr: {
        title: "Constructeur d'étiquettes GPSR pour vêtements et textiles",
        description:
          "Créez des étiquettes sécurité et identification produit pour vêtements et accessoires textiles.",
        shortLabel: "Vêtements et textiles",
        guideTitle: "Guide GPSR vêtements et textiles",
      },
      es: {
        title: "Constructor GPSR de etiquetas para ropa y textiles",
        description:
          "Crea etiquetas de seguridad e identificación para ropa, accesorios y productos textiles.",
        shortLabel: "Ropa y textiles",
        guideTitle: "Guía GPSR para ropa y textiles",
      },
    },
    defaults: {
      productName: "Organic Cotton Baby Bodysuit - Long Sleeve",
      model: "Model: TXT-BODY-LS | Batch: COTTON-2026-08 | Size Range: 3M-24M",
      destinations: ["DE", "FR", "ES", "IT", "NL", "PL", "IE"],
      selectedWarnings: ["choking_hazard", "read_manual"],
      symbols: {
        ce: false,
        weee: false,
        age03: true,
        fire: false,
        fragile: false,
        recyclable: true,
      },
      labelFormat: "100x50_thermal",
    },
    guideParagraphs: [
      "Apparel and textile products are often viewed as lower-risk inventory, yet GPSR still requires clear identification and safety communication where hazards are foreseeable. In practice, textile compliance on marketplaces depends heavily on consistent operator information, robust traceability, and transparent care or use instructions that reduce misuse risk.",
      "For clothing and accessories, product identity should be specific enough to distinguish variants by model, size range, and batch period. This structure helps when quality issues arise, especially for children apparel or products with decorative attachments. If parts can detach or packaging includes small components, add an age-related warning where appropriate and ensure the same message appears in listing content.",
      "Cross-border textile sellers should align all channels: garment tag data, listing text, and any safety image provided to platforms. Mismatched contact details or incomplete operator entries can trigger compliance reviews even for otherwise straightforward products. A single source of truth for manufacturer and EU responsible contact data is essential.",
      "Textile categories also benefit from clear care communication. While care instructions are often treated as brand support content, they can function as risk-reduction messaging for consumer safety and product longevity. If misuse could create hazard scenarios, include concise instruction prompts and preserve a full guidance URL through QR access when space is limited.",
      "From a marketplace perspective, visual consistency is critical. Uploading a structured safety image with manufacturer details, product identifier, and warning block can improve moderation outcomes by making compliance evidence easy to parse. This matters when selling across multiple EU storefronts where language expectations differ.",
      "As your catalog scales, standardized label templates prevent omissions and reduce manual editing errors. Update warnings and identifiers whenever trims, fibers, suppliers, or destination markets change. A disciplined textile labeling workflow supports both legal readiness and customer trust, making GPSR compliance an operational advantage rather than a recurring blocker.",
    ],
  },
  "electronics-ce-weee": {
    slug: "electronics-ce-weee",
    locale: {
      en: {
        title: "GPSR Electronics CE & WEEE Compliance Sticker Maker",
        description:
          "Produce CE/WEEE-ready electronics safety labels and multilingual marketplace compliance blocks for EU sales channels.",
        shortLabel: "Electronics CE & WEEE",
        guideTitle: "Electronics CE/WEEE and GPSR Label Guide",
      },
      de: {
        title: "GPSR Compliance Sticker Maker für Elektronik CE & WEEE",
        description:
          "Erstellen Sie CE/WEEE-Sicherheitslabels und Compliance-Texte für Elektronikverkäufe in der EU.",
        shortLabel: "Elektronik CE & WEEE",
        guideTitle: "Leitfaden Elektronik CE/WEEE und GPSR",
      },
      fr: {
        title: "Générateur d'autocollants conformité GPSR électronique CE & DEEE",
        description:
          "Produisez des étiquettes CE/DEEE et des blocs conformité multilingues pour la vente en UE.",
        shortLabel: "Électronique CE & DEEE",
        guideTitle: "Guide étiquetage électronique CE/DEEE et GPSR",
      },
      es: {
        title: "Generador GPSR de stickers para electrónica CE y WEEE",
        description:
          "Genera etiquetas CE/WEEE y bloques de cumplimiento multilingües para ventas de electrónica en la UE.",
        shortLabel: "Electrónica CE y WEEE",
        guideTitle: "Guía de etiquetado GPSR para electrónica CE/WEEE",
      },
    },
    defaults: {
      productName: "USB-C Fast Charging Desk Lamp",
      model: "Model: ELEC-LAMP-65W | Batch: CE-2026-07 | Input: 5V/3A",
      destinations: ["DE", "FR", "ES", "IT", "NL", "PL", "IE"],
      selectedWarnings: ["fire_hazard", "read_manual", "plastic_bag"],
      symbols: {
        ce: true,
        weee: true,
        age03: false,
        fire: true,
        fragile: true,
        recyclable: true,
      },
      labelFormat: "4x6_thermal",
    },
    guideParagraphs: [
      "Electronics categories face the highest documentation expectations in EU marketplace environments. Beyond branding and technical features, listings and product labels should present clear operator details, traceable model identifiers, and visible compliance symbols where applicable. In this segment, incomplete safety communication often causes immediate listing friction, especially when platforms request evidence of CE and disposal-related marking.",
      "A robust electronics label should include manufacturer and EU responsible contact information that matches your marketplace profile and technical documents. Inconsistencies between these sources can prompt additional verification cycles. Use a stable model naming system that maps to your declaration files, internal test references, and packaging batches to simplify investigation workflows when incidents or returns occur.",
      "CE and WEEE symbols are often expected signals in this category, but symbol visibility alone is not enough. Pair marks with understandable warning statements and user guidance, including fire or handling cautions when relevant. If your device includes accessories, chargers, or detachable parts, evaluate whether additional warnings are needed for specific use contexts and destination markets.",
      "Multilingual warning support is particularly valuable for electronics sold across EU regions. Translating core safety statements by destination helps reduce misuse and demonstrates proactive compliance practice. Keep translations in a controlled dictionary to avoid drift between listing pages, printed labels, and downloadable manuals.",
      "For Amazon and other marketplaces, a dedicated product safety image can accelerate moderation because reviewers can quickly verify operator data, model identification, and key symbols in one frame. Pair that image with a structured text block that repeats essential information in plain language. This dual format is more resilient when category checks are automated or escalated to manual review.",
      "Finally, treat electronics label generation as part of release management. Any hardware revision, power specification update, or supplier change should trigger a compliance output refresh. A repeatable CE/WEEE labeling pipeline with version control reduces operational risk and supports sustainable scaling across multiple EU storefronts.",
    ],
  },
};

export function isPresetSlug(value: string): value is PresetSlug {
  return PRESET_SLUGS.includes(value as PresetSlug);
}

export function getPresetFormData(preset: PresetSlug): GpsrFormData {
  const config = PRESETS[preset].defaults;
  return {
    ...DEFAULT_FORM_DATA,
    productName: config.productName,
    model: config.model,
    destinations: config.destinations,
    selectedWarnings: config.selectedWarnings,
    symbols: config.symbols,
    labelFormat: config.labelFormat,
  };
}
