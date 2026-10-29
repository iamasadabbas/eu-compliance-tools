import { type Language } from "@/data/translations";

export const BFSG_LOCALIZED_SLUGS: Record<Language, string> = {
  de: "bfsg-barrierefreiheitserklaerung-generator",
  fr: "generateur-declaration-accessibilite-eaa",
  en: "eaa-accessibility-statement-generator",
  es: "generador-declaracion-accesibilidad-eaa",
};

export const BFSG_BARRIER_KEYS = [
  "pdf_documents",
  "third_party_widgets",
  "media_captions",
  "focus_contrast",
  "unverhaeltnismaessige_belastung",
] as const;

export type BfsgBarrierKey = (typeof BFSG_BARRIER_KEYS)[number];
export type ConformanceStatus = "fully" | "partially" | "non";
export type EvaluationMethod = "self" | "external" | "hybrid";

type BfsgTranslation = {
  navLabel: string;
  trustBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  sampleButton: string;
  statementCompletionLabel: string;
  requiredHint: string;
  steps: {
    micro: string;
    company: string;
    conformance: string;
    barriers: string;
    authority: string;
  };
  fields: Record<string, string>;
  statuses: Record<ConformanceStatus, string>;
  methods: Record<EvaluationMethod, string>;
  barriers: Record<BfsgBarrierKey, string>;
  authorityTitle: string;
  authorityBody: string;
  actions: {
    html: string;
    text: string;
    pdf: string;
    copiedHtml: string;
    copiedText: string;
  };
  badges: {
    exempt: string;
    mandatory: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  guideTitle: string;
  guideParagraphs: string[];
  faq: { question: string; answer: string }[];
  legalDisclaimer: string;
};

export const BFSG_TRANSLATIONS: Record<Language, BfsgTranslation> = {
  en: {
    navLabel: "EAA Statement Generator",
    trustBadge: "100% Client-Side Execution - Zero Data Leaves Your Browser",
    heroTitle: "European Accessibility Act (EAA) Statement Generator",
    heroSubtitle:
      "Generate practical, publication-ready accessibility statements for online shops and digital services under EAA and national implementations.",
    sampleButton: "Load Sample Online Shop (DE/EU)",
    statementCompletionLabel: "Statement completion",
    requiredHint: "Required fields are marked with *.",
    steps: {
      micro: "Step 1: Micro-Enterprise Exemption Quick-Check",
      company: "Step 2: Company & Website Details",
      conformance: "Step 3: Conformance Status & Evaluation Standard",
      barriers: "Step 4: Known Barriers & Exceptions",
      authority: "Step 5: Market Surveillance Authority Block",
    },
    fields: {
      under10Employees: "< 10 Employees",
      under2MRevenue: "Annual Turnover or Balance Sheet <= EUR 2 Million",
      b2cServices: "Providing B2C Services (not covered hardware products)",
      companyName: "Company / Shop Name",
      websiteUrl: "Website URL",
      legalEntity: "Legal Entity Type",
      postalAddress: "Full Postal Address",
      email: "Feedback Contact Email",
      phone: "Feedback Contact Phone",
      conformanceStatus: "Conformance Status",
      evaluationMethod: "Evaluation Method",
      knownBarriers: "Known Barriers and Temporary Exceptions",
    },
    statuses: {
      fully: "Fully Conformant",
      partially: "Partially Conformant",
      non: "Non-Conformant",
    },
    methods: {
      self: "Self-Assessment",
      external: "External Audit",
      hybrid: "Automated + Manual WCAG 2.2 Testing",
    },
    barriers: {
      pdf_documents:
        "Some legacy PDF invoices and archived documents are not fully tagged yet and may have limited screen reader usability.",
      third_party_widgets:
        "Third-party payment iframes, map widgets, or booking embeds may not currently provide full keyboard and screen reader compatibility.",
      media_captions:
        "Certain videos may still be missing synchronized captions or audio descriptions during ongoing remediation.",
      focus_contrast:
        "Some keyboard focus indicators and color contrast combinations are currently being improved across high-traffic templates.",
      unverhaeltnismaessige_belastung:
        "Certain adjustments are currently documented under a disproportionate burden assessment with an active phased remediation plan.",
    },
    authorityTitle: "Market Surveillance Authority",
    authorityBody:
      "For cross-border EAA services, users should contact the competent market surveillance authority in the member state where the service is offered. For Germany, the relevant authority is the Marktueberwachungsstelle der Laender fuer die Barrierefreiheit von Produkten und Dienstleistungen (MLBF), Magdeburg, Saxony-Anhalt.",
    actions: {
      html: "Copy Clean Accessible HTML Code",
      text: "Copy Plain Text / Markdown",
      pdf: "Download Official PDF Statement",
      copiedHtml: "Accessible HTML copied to clipboard.",
      copiedText: "Plain text statement copied to clipboard.",
    },
    badges: {
      exempt: "Exempt under Micro-Enterprise Rule (Voluntary Statement Recommended)",
      mandatory: "Mandatory Compliance Required under BFSG / EAA",
    },
    seo: {
      title: "European Accessibility Act EAA Statement Generator Free",
      description:
        "Create a no-login accessibility statement for EAA and BFSG requirements with micro-enterprise check, known barrier clauses, and export-ready HTML, text, and PDF.",
      keywords: [
        "european accessibility act eaa statement generator free",
        "bfsg accessibility statement template",
        "wcag 2.2 aa declaration generator",
      ],
    },
    guideTitle: "How EAA Accessibility Statements Work for Digital Sellers",
    guideParagraphs: [
      "Since June 28, 2025, the European Accessibility Act (Directive EU 2019/882) has become operational for covered services and products, with national implementation and enforcement handled by each member state. For online merchants and digital service providers, a practical consequence is the need to communicate accessibility status in clear language that can be understood by users, auditors, and market surveillance authorities. A modern accessibility statement is not a static legal banner; it is an operational disclosure that should reflect current conformance status, known limitations, and remediation commitments.",
      "Many statement tools on the market require user accounts, paid subscriptions, or locked templates that hide essential legal text behind product tiers. A client-side statement generator removes that friction and allows teams to produce first-draft documentation instantly, with no credential gate. This matters for small and medium sellers who must move quickly when entering EU marketplaces and who need to keep documentation aligned across storefront pages, checkout flows, and customer support channels.",
      "The micro-enterprise exemption framework is one of the most misunderstood areas. In general terms, organizations with fewer than ten employees and turnover or annual balance sheet totals not exceeding two million euros may have reduced obligations for certain service contexts. However, this does not mean accessibility should be ignored. A voluntary statement is still recommended because it demonstrates good-faith effort, helps customers report barriers, and provides internal structure for phased improvements.",
      "Conformance declarations should reference EN 301 549 and WCAG checkpoints in practical language. Fully conformant, partially conformant, and non-conformant statuses each require honest scope statements. For most live shops, partial conformance is the realistic status while teams actively fix edge cases such as keyboard focus order, form error messaging, third-party widget limitations, and media alternatives. Accuracy is more valuable than over-claiming compliance.",
      "A strong statement includes a transparent method section. Whether you use self-assessment, external audit, or hybrid testing, the publication should identify how findings were obtained. Hybrid approaches that combine automated scans with manual WCAG 2.2 checks usually provide the most reliable picture for e-commerce websites where interactions involve dynamic carts, checkout elements, modals, and account dashboards.",
      "Known barriers and temporary exceptions should be documented in plain terms with user impact in mind. Typical examples include untagged legacy PDF invoices, inaccessible third-party payment components, or incomplete captioning pipelines for older videos. If disproportionate burden claims are used, document why, what alternatives exist, and how remediation is scheduled. This transparency reduces complaint escalation risk and supports defensible governance.",
      "Finally, accessibility statements should include feedback channels and competent authority references relevant to the target market. German sellers should include the MLBF contact block where applicable. Sellers in France, Spain, and broader EU contexts should reference the competent national authority and ensure users can submit complaints or accessibility requests. The statement should be reviewed regularly, especially after design system updates, CMS migrations, or checkout vendor changes.",
    ],
    faq: [
      {
        question: "Is this BFSG/EAA statement generator free?",
        answer: "Yes. The generator is free to use and runs entirely in the browser without login walls.",
      },
      {
        question: "Does micro-enterprise status always mean no obligations?",
        answer:
          "No. Exemptions depend on legal context and service scope. A voluntary statement remains a best-practice baseline.",
      },
      {
        question: "Can I use the HTML output in Shopify or WordPress?",
        answer:
          "Yes. The generated HTML is semantic and can be pasted into CMS pages, policy pages, or compliance sections.",
      },
      {
        question: "Which standard should I mention in the statement?",
        answer:
          "Use EN 301 549 and WCAG references where relevant, and describe your real testing method transparently.",
      },
      {
        question: "Should third-party checkout issues be disclosed?",
        answer:
          "Yes. If payment iframes or embedded services limit accessibility, disclose this and describe remediation plans.",
      },
      {
        question: "Is this tool legal advice?",
        answer:
          "No. It is a formatting and drafting utility and does not replace legal review by qualified professionals.",
      },
    ],
    legalDisclaimer:
      "Legal Disclaimer: This tool provides formatting support only and does not constitute legal advice or regulatory representation.",
  },
  de: {
    navLabel: "BFSG-Generator",
    trustBadge: "100% clientseitig - Keine Eingabedaten verlassen Ihren Browser",
    heroTitle: "BFSG Barrierefreiheitserklärung Generator (EAA 2019/882)",
    heroSubtitle:
      "Erstellen Sie ohne Login eine veroeffentlichungsreife Erklaerung zur Barrierefreiheit fuer Shop- und Dienstleistungswebsites.",
    sampleButton: "Beispiel-Onlineshop (DE/EU) laden",
    statementCompletionLabel: "Erklärungsfortschritt",
    requiredHint: "Pflichtfelder sind mit * markiert.",
    steps: {
      micro: "Schritt 1: Mikro-Unternehmen Schnellpruefung",
      company: "Schritt 2: Unternehmens- und Websiteangaben",
      conformance: "Schritt 3: Konformitaetsstatus und Pruefstandard",
      barriers: "Schritt 4: Bekannte Barrieren und Ausnahmen",
      authority: "Schritt 5: Marktueberwachungsbehoerde (MLBF)",
    },
    fields: {
      under10Employees: "< 10 Beschaeftigte",
      under2MRevenue: "Jahresumsatz oder Jahresbilanz <= 2 Mio. EUR",
      b2cServices: "B2C-Dienstleistung (keine erfassten Hardware-Produkte)",
      companyName: "Firmen- / Shopname",
      websiteUrl: "Website-URL",
      legalEntity: "Rechtsform (z. B. GmbH, UG, e.K.)",
      postalAddress: "Vollstaendige Postanschrift",
      email: "Kontakt-E-Mail fuer Hinweise",
      phone: "Kontakt-Telefon",
      conformanceStatus: "Konformitaetsstatus",
      evaluationMethod: "Bewertungsmethode",
      knownBarriers: "Bekannte Barrieren und temporaere Ausnahmen",
    },
    statuses: {
      fully: "Vollstaendig konform",
      partially: "Teilweise konform",
      non: "Nicht konform",
    },
    methods: {
      self: "Selbstbewertung",
      external: "Externe Pruefung",
      hybrid: "Automatisierte + manuelle WCAG-2.2-Tests",
    },
    barriers: {
      pdf_documents:
        "Aeltere PDF-Dokumente und Rechnungsarchive sind teilweise noch nicht vollstaendig getaggt und daher eingeschraenkt screenreader-tauglich.",
      third_party_widgets:
        "Eingebundene Drittanbieter-Widgets (z. B. Payment-Iframes oder Kartenmodule) sind moeglicherweise nicht durchgaengig per Tastatur und Screenreader bedienbar.",
      media_captions:
        "Einzelne Video- oder Audioinhalte verfuegen aktuell noch nicht ueber vollstaendige Untertitel bzw. Audiodeskriptionen.",
      focus_contrast:
        "Bei einzelnen Seitentemplates bestehen derzeit noch Defizite bei Fokusfuehrung, Tastaturnavigation oder Kontrast, die schrittweise behoben werden.",
      unverhaeltnismaessige_belastung:
        "Bestimmte Massnahmen sind aktuell als unverhaeltnismaessige Belastung dokumentiert und in einem priorisierten Umsetzungsplan vorgesehen.",
    },
    authorityTitle: "Zustaendige Marktueberwachungsstelle",
    authorityBody:
      "Fuer Deutschland ist die Marktueberwachungsstelle der Laender fuer die Barrierefreiheit von Produkten und Dienstleistungen (MLBF), Magdeburg (Sachsen-Anhalt), zustaendig. Fuer Angebote in anderen EU-Staaten ist die jeweils nationale Marktueberwachungsbehoerde zu kontaktieren.",
    actions: {
      html: "Sauberen barrierearmen HTML-Code kopieren",
      text: "Plain Text / Markdown kopieren",
      pdf: "Offizielle PDF-Erklaerung herunterladen",
      copiedHtml: "Barrierearmer HTML-Code wurde kopiert.",
      copiedText: "Textfassung wurde kopiert.",
    },
    badges: {
      exempt: "Ausnahme als Mikro-Unternehmen moeglich (freiwillige Erklaerung empfohlen)",
      mandatory: "Verpflichtende BFSG-/EAA-Umsetzung erforderlich",
    },
    seo: {
      title: "BFSG Barrierefreiheitserklärung Generator kostenlos",
      description:
        "Kostenloser BFSG-/EAA-Generator fuer Erklaerungen zur Barrierefreiheit mit Mikro-Unternehmen-Check, MLBF-Block und Export in HTML, Text und PDF.",
      keywords: [
        "BFSG Barrierefreiheitserklärung Generator kostenlos",
        "Barrierefreiheitserklaerung Onlineshop Vorlage",
        "BFSG WCAG 2.2 Erklaerung",
      ],
    },
    guideTitle: "BFSG und EAA: So erstellen Shops eine belastbare Erklaerung",
    guideParagraphs: [
      "Mit dem Wirksamwerden der European Accessibility Act Vorgaben ab dem 28.06.2025 ist digitale Barrierefreiheit fuer viele Unternehmen vom Optional-Thema zum operativen Pflichtpunkt geworden. In Deutschland konkretisiert das BFSG diese Anforderungen fuer erfasste Produkte und Dienstleistungen. Gerade Betreiber von Onlineshops, Buchungsplattformen und digitalen Kundenservices brauchen deshalb eine belastbare Erklaerung zur Barrierefreiheit, die nicht nur juristisch klingt, sondern den realen technischen Stand transparent abbildet.",
      "Viele am Markt angebotene Generatoren koppeln wichtige Inhalte an Pro-Tarife oder verlangen vorherige Registrierung. Das erschwert schnelle Umsetzung, insbesondere fuer kleine Teams ohne eigene Rechts- oder Compliance-Abteilung. Ein clientseitiger Generator ohne Login senkt diese Huerde deutlich: Inhalte lassen sich sofort entwerfen, intern abstimmen und direkt als HTML-, Text- oder PDF-Version uebernehmen. Dadurch wird die Erklaerung zu einem praktischen Arbeitsdokument statt zu einem schwer zugaenglichen Pflichtformular.",
      "Ein zentraler Ausgangspunkt ist die Mikro-Unternehmen-Pruefung. Unternehmen mit weniger als zehn Beschaeftigten und einem Jahresumsatz oder einer Bilanzsumme von hoechstens zwei Millionen Euro koennen in bestimmten Konstellationen Erleichterungen haben. Diese Ausnahme ist jedoch kein Freifahrtschein fuer Nichtstun. Eine freiwillige Erklaerung bleibt sinnvoll, weil sie Nutzerfeedback strukturiert, Nachweise gegenueber Plattformen erleichtert und den Einstieg in kontinuierliche Verbesserungen organisiert.",
      "Bei der Konformitaetsangabe ist Ehrlichkeit wichtiger als Marketingformulierung. Vollstaendig konform, teilweise konform oder nicht konform - jede Variante ist zulaessig, solange sie den tatsaechlichen Zustand korrekt beschreibt. In der Praxis landen die meisten Live-Shops bei 'teilweise konform', da typische Baustellen wie Drittanbieter-Widgets, historische PDF-Dokumente oder Fokus-/Kontrastthemen nicht immer zeitgleich vollstaendig geloest sind.",
      "Die Erklaerung sollte ausserdem klar benennen, wie die Bewertung erfolgt ist: Selbstbewertung, externe Pruefung oder ein hybrides Verfahren aus automatisierten und manuellen WCAG-2.2-Tests. Besonders fuer komplexe Checkout-Strecken und dynamische Frontends ist eine Kombination aus Tool-Scans und manueller Tastatur-/Screenreader-Pruefung meist am belastbarsten. Diese Transparenz schafft Vertrauen bei Nutzern und reduziert Konflikte in Beschwerdefaellen.",
      "Bekannte Barrieren muessen verstaendlich beschrieben werden, inklusive zeitlicher Einordnung und geplanter Abhilfe. Wird eine unverhaeltnismaessige Belastung geltend gemacht, sollte diese begruendet und mit einem realistischen Umsetzungsplan verbunden sein. Fuer Deutschland gehoert zudem der Hinweis auf die MLBF in den Behoerdenblock. Insgesamt gilt: Eine gute BFSG-Erklaerung ist kein statischer Textbaustein, sondern ein regelmaessig gepflegter Bestandteil des Qualitäts- und Compliance-Prozesses.",
    ],
    faq: [
      {
        question: "Ist der BFSG-Generator wirklich kostenlos nutzbar?",
        answer: "Ja. Es gibt keine Registrierungspflicht und keine Bezahlschranke fuer den Export.",
      },
      {
        question: "Sind Mikro-Unternehmen komplett vom BFSG ausgenommen?",
        answer:
          "Nicht pauschal. Die Ausnahme haengt vom konkreten Anwendungsfall ab; eine freiwillige Erklaerung ist dennoch empfehlenswert.",
      },
      {
        question: "Kann ich den HTML-Export direkt im CMS verwenden?",
        answer:
          "Ja. Der Export ist semantisch aufgebaut und kann in Shopify, WordPress, WooCommerce oder individuelle Systeme eingefuegt werden.",
      },
      {
        question: "Welche Standards sollte ich nennen?",
        answer: "In der Regel EN 301 549 und WCAG (2.1/2.2, AA), bezogen auf die tatsaechliche Pruefbasis.",
      },
      {
        question: "Muss die MLBF in der Erklaerung auftauchen?",
        answer:
          "Fuer deutsche Statements ist ein klarer Hinweis auf die zustaendige Marktueberwachungsstelle sinnvoll und in der Praxis empfehlenswert.",
      },
      {
        question: "Ersetzt das Tool eine Rechtsberatung?",
        answer:
          "Nein. Es handelt sich um ein Formatierungswerkzeug und nicht um individuelle Rechtsberatung.",
      },
    ],
    legalDisclaimer:
      "Rechtlicher Hinweis: Dieses Tool bietet nur Formatierungshilfe und stellt keine Rechtsberatung dar.",
  },
  fr: {
    navLabel: "Générateur EAA",
    trustBadge: "Execution 100% locale - aucune donnee n'est envoyee au serveur",
    heroTitle: "Générateur de déclaration d'accessibilité EAA",
    heroSubtitle:
      "Redigez rapidement une declaration d'accessibilite claire pour votre boutique en ligne ou service numerique.",
    sampleButton: "Charger une boutique exemple (DE/UE)",
    statementCompletionLabel: "Progression de la déclaration",
    requiredHint: "Les champs obligatoires sont marqués d'un *.",
    steps: {
      micro: "Etape 1: Verifier l'exemption micro-entreprise",
      company: "Etape 2: Informations entreprise et site",
      conformance: "Etape 3: Statut de conformite et methode",
      barriers: "Etape 4: Obstacles connus et exceptions",
      authority: "Etape 5: Autorite de surveillance du marche",
    },
    fields: {
      under10Employees: "< 10 employes",
      under2MRevenue: "Chiffre d'affaires ou bilan <= 2 millions EUR",
      b2cServices: "Services B2C fournis (hors materiel specifique couvert)",
      companyName: "Nom de l'entreprise / boutique",
      websiteUrl: "URL du site",
      legalEntity: "Forme juridique",
      postalAddress: "Adresse postale complete",
      email: "E-mail de contact accessibilite",
      phone: "Telephone de contact",
      conformanceStatus: "Statut de conformite",
      evaluationMethod: "Methode d'evaluation",
      knownBarriers: "Obstacles connus et exceptions temporaires",
    },
    statuses: {
      fully: "Entierement conforme",
      partially: "Partiellement conforme",
      non: "Non conforme",
    },
    methods: {
      self: "Auto-evaluation",
      external: "Audit externe",
      hybrid: "Tests WCAG 2.2 automatiques + manuels",
    },
    barriers: {
      pdf_documents:
        "Certains PDF historiques (factures et archives) ne sont pas encore entierement balises pour les lecteurs d'ecran.",
      third_party_widgets:
        "Des widgets tiers (paiement, carte, iframe) peuvent presenter des limites de navigation clavier ou de compatibilite lecteur d'ecran.",
      media_captions:
        "Certaines videos ne disposent pas encore de sous-titres synchronises ou d'audiodescriptions completes.",
      focus_contrast:
        "Des ecarts de focus clavier ou de contraste sont encore en cours de correction sur certains parcours.",
      unverhaeltnismaessige_belastung:
        "Certaines adaptations sont temporairement documentees au titre d'une charge disproportionnee avec plan de remediation.",
    },
    authorityTitle: "Autorite de surveillance competente",
    authorityBody:
      "Pour la France, les utilisateurs peuvent se rapprocher de l'autorite nationale competente (notamment DGCCRF selon le perimetre du service). Pour l'Allemagne, la reference est la MLBF a Magdebourg.",
    actions: {
      html: "Copier le code HTML accessible",
      text: "Copier le texte brut / Markdown",
      pdf: "Telecharger la declaration PDF",
      copiedHtml: "HTML accessible copie dans le presse-papiers.",
      copiedText: "Texte de declaration copie.",
    },
    badges: {
      exempt: "Exemption micro-entreprise possible (declaration volontaire conseillee)",
      mandatory: "Conformite obligatoire BFSG / EAA",
    },
    seo: {
      title: "Déclaration d'accessibilité EAA générateur gratuit",
      description:
        "Generez une declaration d'accessibilite EAA/BFSG sans login avec controle micro-entreprise, clauses d'obstacles et export HTML, texte et PDF.",
      keywords: [
        "Déclaration d'accessibilité EAA générateur gratuit",
        "modele accessibilite boutique en ligne",
        "generateur WCAG 2.2 declaration",
      ],
    },
    guideTitle: "EAA 2019/882: publier une declaration d'accessibilite utile",
    guideParagraphs: [
      "Depuis l'entree en vigueur de l'EAA, les services numeriques couverts dans l'Union doivent mieux formaliser leur niveau d'accessibilite. Pour un e-commercant, la declaration d'accessibilite est un document de transparence essentiel: elle indique l'etat de conformite, les limites connues et les moyens de contact pour les utilisateurs en situation de handicap.",
      "Dans la pratique, de nombreuses solutions du marche imposent inscription et abonnement avant d'acceder aux modeles complets. Un generateur 100% local permet d'eviter cette friction et d'obtenir un texte de travail immediat, reutilisable dans les CMS courants. Cette approche est particulierement utile pour les PME qui doivent avancer vite tout en conservant un niveau documentaire coherent.",
      "Le sujet de la micro-entreprise est souvent mal interprete. Certaines structures tres petites peuvent beneficier de flexibilites selon le contexte. Toutefois, publier une declaration reste recommande, car cela montre une demarche active et facilite la gestion des retours utilisateurs. Une declaration volontaire peut aussi accelerer les processus internes de priorisation des corrections.",
      "Le statut de conformite doit rester factuel. 'Partiellement conforme' est frequemment le choix le plus realiste, surtout lorsque des composants tiers (paiement, carte, modules externes) ou des contenus historiques ne sont pas encore totalement accessibles. Une formulation honnete est toujours preferable a une declaration trop ambitieuse.",
      "Indiquez clairement la methode d'evaluation: auto-evaluation, audit externe ou combinaison de tests automatiques et manuels. Pour les parcours transactionnels, les tests manuels clavier/lecteur d'ecran restent indispensables. Ce niveau de precision ameliore la credibilite de la declaration et facilite les echanges avec les autorites ou les utilisateurs.",
      "Enfin, n'oubliez pas les informations de recours et les references d'autorite competente selon le pays cible. Une declaration d'accessibilite performante doit etre revue periodiquement, notamment apres refonte UX, changement de theme, migration CMS ou remplacement de prestataires checkout.",
    ],
    faq: [
      {
        question: "Le generateur est-il gratuit ?",
        answer: "Oui, il est accessible sans compte et sans abonnement.",
      },
      {
        question: "Puis-je publier directement le HTML genere ?",
        answer: "Oui, le code est semantique et pret a etre colle dans votre CMS.",
      },
      {
        question: "Dois-je citer WCAG et EN 301 549 ?",
        answer: "Oui, lorsque pertinent, en lien avec votre methode d'evaluation reelle.",
      },
      {
        question: "Que faire des widgets tiers non accessibles ?",
        answer: "Les declarer clairement et decrire le plan d'amelioration.",
      },
      {
        question: "L'exemption micro-entreprise est-elle automatique ?",
        answer: "Non, elle depend du contexte juridique et fonctionnel.",
      },
      {
        question: "Ce service remplace-t-il un conseil juridique ?",
        answer: "Non, il s'agit d'un outil de redaction et de formatage.",
      },
    ],
    legalDisclaimer:
      "Avertissement juridique : cet outil facilite la redaction mais ne constitue pas un conseil juridique.",
  },
  es: {
    navLabel: "Generador EAA",
    trustBadge: "Ejecucion 100% local - ningun dato sale de tu navegador",
    heroTitle: "Generador de declaración de accesibilidad EAA / BFSG",
    heroSubtitle:
      "Crea una declaracion de accesibilidad lista para publicar en ecommerce y servicios digitales en la UE.",
    sampleButton: "Cargar tienda online de ejemplo (DE/UE)",
    statementCompletionLabel: "Progreso de la declaración",
    requiredHint: "Los campos obligatorios están marcados con *.",
    steps: {
      micro: "Paso 1: Comprobacion rapida de microempresa",
      company: "Paso 2: Datos de empresa y sitio web",
      conformance: "Paso 3: Estado de conformidad y metodo",
      barriers: "Paso 4: Barreras conocidas y excepciones",
      authority: "Paso 5: Autoridad de vigilancia del mercado",
    },
    fields: {
      under10Employees: "< 10 empleados",
      under2MRevenue: "Facturacion anual o balance <= 2 millones EUR",
      b2cServices: "Prestacion de servicios B2C (no hardware cubierto)",
      companyName: "Nombre de empresa / tienda",
      websiteUrl: "URL del sitio web",
      legalEntity: "Tipo de entidad legal",
      postalAddress: "Direccion postal completa",
      email: "Correo de contacto para accesibilidad",
      phone: "Telefono de contacto",
      conformanceStatus: "Estado de conformidad",
      evaluationMethod: "Metodo de evaluacion",
      knownBarriers: "Barreras conocidas y excepciones temporales",
    },
    statuses: {
      fully: "Totalmente conforme",
      partially: "Parcialmente conforme",
      non: "No conforme",
    },
    methods: {
      self: "Autoevaluacion",
      external: "Auditoria externa",
      hybrid: "Pruebas WCAG 2.2 automaticas + manuales",
    },
    barriers: {
      pdf_documents:
        "Algunos PDF heredados (facturas y archivos) aun no estan completamente etiquetados para lectores de pantalla.",
      third_party_widgets:
        "Widgets de terceros (pasarela de pago, iframes, mapas) pueden presentar limitaciones de teclado o lector de pantalla.",
      media_captions:
        "Parte del contenido multimedia todavia no incluye subtitulos sincronizados o audiodescripcion completa.",
      focus_contrast:
        "Se estan corrigiendo ciertas carencias de foco de teclado y contraste en plantillas con alto trafico.",
      unverhaeltnismaessige_belastung:
        "Determinadas medidas se documentan temporalmente como carga desproporcionada con plan de mejora progresivo.",
    },
    authorityTitle: "Autoridad de vigilancia competente",
    authorityBody:
      "En Espana, la autoridad competente depende del tipo de servicio y marco nacional aplicable. Para servicios en Alemania, la referencia principal es la MLBF en Magdeburgo.",
    actions: {
      html: "Copiar codigo HTML accesible",
      text: "Copiar texto plano / Markdown",
      pdf: "Descargar declaracion oficial en PDF",
      copiedHtml: "HTML accesible copiado al portapapeles.",
      copiedText: "Declaracion en texto copiada.",
    },
    badges: {
      exempt: "Posible exencion por microempresa (se recomienda declaracion voluntaria)",
      mandatory: "Cumplimiento obligatorio segun BFSG / EAA",
    },
    seo: {
      title: "Generador declaración de accesibilidad EAA gratis",
      description:
        "Genera una declaracion de accesibilidad EAA/BFSG sin registro con control de microempresa, clausulas de barreras y exportacion HTML, texto y PDF.",
      keywords: [
        "generador declaración de accesibilidad EAA gratis",
        "plantilla accesibilidad ecommerce",
        "declaracion WCAG 2.2",
      ],
    },
    guideTitle: "EAA y BFSG: como publicar una declaracion de accesibilidad solida",
    guideParagraphs: [
      "La aplicacion del marco EAA en la UE ha convertido la accesibilidad digital en una obligacion operativa para muchos servicios en linea. Una declaracion bien estructurada ayuda a clientes, revisores y autoridades a entender el estado real de cumplimiento de una web de comercio electronico.",
      "Muchas herramientas del mercado limitan plantillas a usuarios registrados o planes de pago. Un generador local y sin cuenta permite crear borradores utiles de inmediato y acelera la publicacion en Shopify, WooCommerce o WordPress, algo clave para pymes que venden en varios paises.",
      "La exencion por microempresa debe analizarse con cuidado. Aunque puede aplicar en determinados casos, no implica ignorar la accesibilidad. Publicar una declaracion voluntaria mejora la transparencia, habilita canales de feedback y facilita un plan gradual de mejora tecnica.",
      "En la practica, el estado de 'parcialmente conforme' suele ser el mas realista para tiendas activas con componentes de terceros. El objetivo no es maquillar resultados, sino comunicar claramente que partes cumplen y que puntos siguen en remediacion.",
      "Tambien es importante indicar como se evaluo el sitio: autoevaluacion, auditoria externa o enfoque mixto. En flujos de compra complejos, combinar test automaticos con revision manual de teclado y lector de pantalla produce evidencia mas confiable.",
      "Una buena declaracion incluye barreras conocidas, contacto para incidencias y referencia a la autoridad competente del pais objetivo. Debe revisarse periodicamente despues de cambios de tema, CMS o checkout para mantener coherencia legal y tecnica.",
    ],
    faq: [
      {
        question: "Es gratis el generador?",
        answer: "Si, se puede usar sin registro ni suscripcion.",
      },
      {
        question: "Puedo pegar el HTML directamente en mi CMS?",
        answer: "Si, el HTML es semantico y listo para publicar.",
      },
      {
        question: "Debo mencionar WCAG y EN 301 549?",
        answer: "Si, cuando corresponda y segun tu metodo de evaluacion real.",
      },
      {
        question: "Que pasa con widgets de terceros no accesibles?",
        answer: "Conviene declararlos y documentar el plan de correccion.",
      },
      {
        question: "La exencion de microempresa es automatica?",
        answer: "No, depende del caso concreto y del alcance del servicio.",
      },
      {
        question: "Sustituye asesoria legal?",
        answer: "No. Es una herramienta de redaccion y formato.",
      },
    ],
    legalDisclaimer:
      "Aviso legal: esta herramienta ayuda con formato y redaccion, pero no sustituye asesoria juridica.",
  },
};

export const BFSG_SAMPLE_DATA = {
  companyName: "Alpenwaren Online GmbH",
  websiteUrl: "https://www.alpenwaren-shop.eu",
  legalEntity: "GmbH",
  postalAddress: "Marienplatz 11, 80331 Muenchen, Germany",
  email: "accessibility@alpenwaren-shop.eu",
  phone: "+49 89 1234 5678",
  under10Employees: false,
  under2MRevenue: false,
  b2cServices: true,
  conformanceStatus: "partially" as ConformanceStatus,
  evaluationMethod: "hybrid" as EvaluationMethod,
  selectedBarriers: ["pdf_documents", "third_party_widgets", "focus_contrast"] as BfsgBarrierKey[],
};
