export const SUPPORTED_LANGUAGES = ["en", "de", "fr", "es"] as const;
export type Language = (typeof SUPPORTED_LANGUAGES)[number];

export function isLanguage(value: string): value is Language {
  return SUPPORTED_LANGUAGES.includes(value as Language);
}

export const DESTINATION_COUNTRIES = [
  "AT",
  "BE",
  "BG",
  "CY",
  "CZ",
  "DE",
  "DK",
  "EE",
  "ES",
  "FI",
  "FR",
  "GR",
  "HR",
  "HU",
  "IE",
  "IT",
  "LT",
  "LU",
  "LV",
  "MT",
  "NL",
  "PL",
  "PT",
  "RO",
  "SE",
  "SI",
  "SK",
] as const;
export type DestinationCountry = (typeof DESTINATION_COUNTRIES)[number];

export const WARNING_KEYS = [
  "choking_hazard",
  "fire_hazard",
  "plastic_bag",
  "cosmetic_external",
  "read_manual",
] as const;
export type WarningKey = (typeof WARNING_KEYS)[number];

export type LabelFormat = "4x6_thermal" | "100x50_thermal" | "50x30_compact" | "amazon_image";

type UiTranslation = {
  languageLabel: string;
  nav: {
    appName: string;
    sisterTool: string;
  };
  trustBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  sampleButton: string;
  progress: {
    formCompletion: string;
    requiredHint: string;
  };
  readiness: {
    title: string;
    allPassed: string;
    missingPrefix: string;
    checks: {
      mfg: string;
      mfgContact: string;
      rp: string;
      product: string;
      url: string;
      warnings: string;
    };
  };
  sections: {
    manufacturer: string;
    euRp: string;
    product: string;
    destinations: string;
    symbolsAndSize: string;
  };
  fields: Record<string, string>;
  warnings: Record<WarningKey, string>;
  countries: Record<DestinationCountry, string>;
  symbols: {
    ce: string;
    weee: string;
    age03: string;
    fire: string;
    fragile: string;
    recyclable: string;
  };
  formats: Record<LabelFormat, string>;
  preview: {
    title: string;
    manufacturer: string;
    euRp: string;
    product: string;
    warnings: string;
    qrCaption: string;
  };
  actions: {
    pdf: string;
    png: string;
    copy: string;
    copied: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  faq: { question: string; answer: string }[];
  guideTitle: string;
  guideParagraphs: string[];
  legalDisclaimer: string;
};

export const LOCALIZED_SLUGS: Record<Language, string> = {
  en: "gpsr-label-generator",
  de: "gpsr-etiketten-generator",
  fr: "generateur-etiquettes-gpsr",
  es: "generador-etiquetas-gpsr",
};

export const FORMAT_DIMENSIONS: Record<
  LabelFormat,
  { mm: { width: number; height: number }; canvas: { width: number; height: number } }
> = {
  "4x6_thermal": { mm: { width: 100, height: 150 }, canvas: { width: 520, height: 780 } },
  "100x50_thermal": { mm: { width: 100, height: 50 }, canvas: { width: 680, height: 340 } },
  "50x30_compact": { mm: { width: 50, height: 30 }, canvas: { width: 560, height: 336 } },
  amazon_image: { mm: { width: 120, height: 120 }, canvas: { width: 640, height: 640 } },
};

export const COUNTRY_TO_WARNING_LANGUAGE: Record<DestinationCountry, EUWarningLanguageCode> = {
  AT: "DE",
  BE: "FR",
  BG: "BG",
  CY: "EL",
  CZ: "CS",
  DE: "DE",
  DK: "DA",
  EE: "ET",
  FI: "FI",
  FR: "FR",
  GR: "EL",
  HR: "HR",
  HU: "HU",
  ES: "ES",
  IE: "EN",
  IT: "IT",
  LT: "LT",
  LU: "FR",
  LV: "LV",
  MT: "MT",
  NL: "NL",
  PL: "PL",
  PT: "PT",
  RO: "RO",
  SE: "SV",
  SI: "SL",
  SK: "SK",
};

export type EUWarningLanguageCode =
  | "BG"
  | "CS"
  | "DA"
  | "DE"
  | "EL"
  | "EN"
  | "ES"
  | "ET"
  | "FI"
  | "FR"
  | "GA"
  | "HR"
  | "HU"
  | "IT"
  | "LT"
  | "LV"
  | "MT"
  | "NL"
  | "PL"
  | "PT"
  | "RO"
  | "SK"
  | "SL"
  | "SV";

type WarningPhraseSet = Record<WarningKey, string>;

export const EU_WARNING_PHRASES: Record<EUWarningLanguageCode, WarningPhraseSet> = {
  BG: {
    choking_hazard:
      "Внимание! Не е подходящо за деца под 36 месеца. Малки части. Опасност от задушаване.",
    fire_hazard: "Внимание! Дръжте далеч от огън и открити пламъци.",
    plastic_bag:
      "Внимание! Пазете пластмасовата опаковка далеч от бебета и деца, за да избегнете задушаване.",
    cosmetic_external: "Само за външна употреба. Избягвайте контакт с очите.",
    read_manual: "Прочетете внимателно инструкциите преди употреба и ги запазете за бъдеща справка.",
  },
  CS: {
    choking_hazard:
      "Upozornění! Nevhodné pro děti do 36 měsíců. Malé části. Nebezpečí udušení.",
    fire_hazard: "Upozornění! Uchovávejte mimo dosah ohně a otevřeného plamene.",
    plastic_bag:
      "Upozornění! Uchovávejte plastový obal mimo dosah kojenců a dětí, aby nedošlo k udušení.",
    cosmetic_external: "Pouze k vnějšímu použití. Zabraňte kontaktu s očima.",
    read_manual:
      "Před použitím si pečlivě přečtěte návod a uschovejte jej pro budoucí použití.",
  },
  DA: {
    choking_hazard:
      "Advarsel! Ikke egnet til børn under 36 måneder. Små dele. Kvælningsfare.",
    fire_hazard: "Advarsel! Holdes væk fra ild og åben flamme.",
    plastic_bag:
      "Advarsel! Hold plastemballage væk fra spædbørn og børn for at undgå kvælning.",
    cosmetic_external: "Kun til udvortes brug. Undgå kontakt med øjnene.",
    read_manual: "Læs instruktionerne omhyggeligt før brug, og gem dem til senere brug.",
  },
  DE: {
    choking_hazard:
      "Achtung! Nicht geeignet für Kinder unter 36 Monaten. Kleine Teile. Erstickungsgefahr.",
    fire_hazard: "Achtung! Von Feuer und offenen Flammen fernhalten.",
    plastic_bag:
      "Achtung! Kunststoffverpackung von Babys und Kindern fernhalten, um Erstickung zu vermeiden.",
    cosmetic_external: "Nur zur äußerlichen Anwendung. Kontakt mit den Augen vermeiden.",
    read_manual:
      "Lesen Sie die Anweisungen vor Gebrauch sorgfältig durch und bewahren Sie sie auf.",
  },
  EL: {
    choking_hazard:
      "Προειδοποίηση! Ακατάλληλο για παιδιά κάτω των 36 μηνών. Μικρά μέρη. Κίνδυνος πνιγμού.",
    fire_hazard: "Προειδοποίηση! Κρατήστε το μακριά από φωτιά και γυμνές φλόγες.",
    plastic_bag:
      "Προειδοποίηση! Κρατήστε την πλαστική συσκευασία μακριά από βρέφη και παιδιά για αποφυγή ασφυξίας.",
    cosmetic_external: "Μόνο για εξωτερική χρήση. Αποφύγετε την επαφή με τα μάτια.",
    read_manual:
      "Διαβάστε προσεκτικά τις οδηγίες πριν από τη χρήση και φυλάξτε τις για μελλοντική αναφορά.",
  },
  EN: {
    choking_hazard:
      "Warning! Not suitable for children under 36 months. Small parts. Choking hazard.",
    fire_hazard: "Warning! Keep away from fire and naked flames.",
    plastic_bag:
      "Warning! Keep plastic packaging away from babies and children to avoid suffocation.",
    cosmetic_external: "For external use only. Avoid contact with eyes.",
    read_manual: "Read instructions carefully before use and retain for future reference.",
  },
  ES: {
    choking_hazard:
      "Advertencia: No apto para niños menores de 36 meses. Piezas pequeñas. Peligro de asfixia.",
    fire_hazard: "Advertencia: Mantener alejado del fuego y de llamas abiertas.",
    plastic_bag:
      "Advertencia: Mantenga el embalaje de plástico alejado de bebés y niños para evitar asfixia.",
    cosmetic_external: "Solo para uso externo. Evitar el contacto con los ojos.",
    read_manual:
      "Lea atentamente las instrucciones antes de usar y consérvelas para futuras consultas.",
  },
  ET: {
    choking_hazard:
      "Hoiatus! Ei sobi alla 36 kuu vanustele lastele. Väikesed osad. Lämbumisoht.",
    fire_hazard: "Hoiatus! Hoida eemal tulest ja lahtisest leegist.",
    plastic_bag:
      "Hoiatus! Hoidke plastpakendit imikute ja laste eest eemal, et vältida lämbumist.",
    cosmetic_external: "Ainult välispidiseks kasutamiseks. Vältida silma sattumist.",
    read_manual: "Lugege juhised enne kasutamist hoolikalt läbi ja hoidke alles.",
  },
  FI: {
    choking_hazard:
      "Varoitus! Ei sovellu alle 36 kuukauden ikäisille lapsille. Pieniä osia. Tukehtumisvaara.",
    fire_hazard: "Varoitus! Pidä poissa tulen ja avoliekin läheltä.",
    plastic_bag:
      "Varoitus! Pidä muovipakkaus poissa vauvojen ja lasten ulottuvilta tukehtumisvaaran välttämiseksi.",
    cosmetic_external: "Vain ulkoiseen käyttöön. Vältä kosketusta silmiin.",
    read_manual: "Lue ohjeet huolellisesti ennen käyttöä ja säilytä myöhempää tarvetta varten.",
  },
  FR: {
    choking_hazard:
      "Attention ! Ne convient pas aux enfants de moins de 36 mois. Petites pièces. Risque d'étouffement.",
    fire_hazard: "Attention ! Tenir éloigné du feu et des flammes nues.",
    plastic_bag:
      "Attention ! Gardez l'emballage plastique hors de portée des bébés et des enfants pour éviter la suffocation.",
    cosmetic_external: "Usage externe uniquement. Éviter le contact avec les yeux.",
    read_manual: "Lire attentivement les instructions avant utilisation et les conserver.",
  },
  GA: {
    choking_hazard:
      "Rabhadh! Níl sé oiriúnach do leanaí faoi 36 mí. Páirteanna beaga. Guais tachtaithe.",
    fire_hazard: "Rabhadh! Coinnigh ar shiúl ó thine agus ó lasracha nocht.",
    plastic_bag:
      "Rabhadh! Coinnigh pacáistiú plaisteach ar shiúl ó naíonáin agus ó leanaí chun múchadh a sheachaint.",
    cosmetic_external: "Le húsáid sheachtrach amháin. Seachain teagmháil leis na súile.",
    read_manual:
      "Léigh na treoracha go cúramach roimh úsáid agus coinnigh iad le haghaidh tagartha amach anseo.",
  },
  HR: {
    choking_hazard:
      "Upozorenje! Nije prikladno za djecu mlađu od 36 mjeseci. Mali dijelovi. Opasnost od gušenja.",
    fire_hazard: "Upozorenje! Držati podalje od vatre i otvorenog plamena.",
    plastic_bag:
      "Upozorenje! Plastičnu ambalažu držati podalje od beba i djece kako bi se izbjeglo gušenje.",
    cosmetic_external: "Samo za vanjsku uporabu. Izbjegavati kontakt s očima.",
    read_manual:
      "Pažljivo pročitajte upute prije uporabe i sačuvajte ih za buduću upotrebu.",
  },
  HU: {
    choking_hazard:
      "Figyelem! 36 hónaposnál fiatalabb gyermekek számára nem alkalmas. Apró alkatrészek. Fulladásveszély.",
    fire_hazard: "Figyelem! Tartsa távol tűztől és nyílt lángtól.",
    plastic_bag:
      "Figyelem! A fulladás elkerülése érdekében a műanyag csomagolást tartsa távol csecsemőktől és gyermekektől.",
    cosmetic_external: "Csak külső használatra. Kerülje a szemmel való érintkezést.",
    read_manual:
      "Használat előtt figyelmesen olvassa el az utasításokat, és őrizze meg későbbi használatra.",
  },
  IT: {
    choking_hazard:
      "Avvertenza! Non adatto a bambini di età inferiore a 36 mesi. Piccole parti. Pericolo di soffocamento.",
    fire_hazard: "Avvertenza! Tenere lontano da fuoco e fiamme libere.",
    plastic_bag:
      "Avvertenza! Tenere l'imballaggio in plastica lontano da neonati e bambini per evitare il soffocamento.",
    cosmetic_external: "Solo per uso esterno. Evitare il contatto con gli occhi.",
    read_manual:
      "Leggere attentamente le istruzioni prima dell'uso e conservarle per riferimento futuro.",
  },
  LT: {
    choking_hazard:
      "Įspėjimas! Netinka vaikams iki 36 mėnesių. Smulkios dalys. Uždusimo pavojus.",
    fire_hazard: "Įspėjimas! Laikyti atokiai nuo ugnies ir atviros liepsnos.",
    plastic_bag:
      "Įspėjimas! Plastikines pakuotes laikykite atokiai nuo kūdikių ir vaikų, kad išvengtumėte uždusimo.",
    cosmetic_external: "Tik išoriniam naudojimui. Vengti kontakto su akimis.",
    read_manual:
      "Prieš naudodami atidžiai perskaitykite instrukcijas ir išsaugokite ateičiai.",
  },
  LV: {
    choking_hazard:
      "Brīdinājums! Nav piemērots bērniem līdz 36 mēnešu vecumam. Mazas detaļas. Aizrīšanās risks.",
    fire_hazard: "Brīdinājums! Sargāt no uguns un atklātas liesmas.",
    plastic_bag:
      "Brīdinājums! Turiet plastmasas iepakojumu prom no zīdaiņiem un bērniem, lai izvairītos no nosmakšanas.",
    cosmetic_external: "Tikai ārīgai lietošanai. Izvairīties no saskares ar acīm.",
    read_manual:
      "Pirms lietošanas rūpīgi izlasiet instrukcijas un saglabājiet turpmākai uzziņai.",
  },
  MT: {
    choking_hazard:
      "Twissija! Mhux adattat għal tfal taħt is-36 xahar. Partijiet żgħar. Periklu ta' fgar.",
    fire_hazard: "Twissija! Żomm 'il bogħod min-nar u minn fjamma miftuħa.",
    plastic_bag:
      "Twissija! Żomm l-ippakkjar tal-plastik 'il bogħod minn trabi u tfal biex tevita fgar.",
    cosmetic_external: "Għall-użu estern biss. Evita kuntatt mal-għajnejn.",
    read_manual:
      "Aqra l-istruzzjonijiet bir-reqqa qabel l-użu u żommhom għal referenza futura.",
  },
  NL: {
    choking_hazard:
      "Waarschuwing! Niet geschikt voor kinderen jonger dan 36 maanden. Kleine onderdelen. Verstikkingsgevaar.",
    fire_hazard: "Waarschuwing! Uit de buurt houden van vuur en open vlammen.",
    plastic_bag:
      "Waarschuwing! Houd plastic verpakking uit de buurt van baby's en kinderen om verstikking te voorkomen.",
    cosmetic_external: "Alleen voor uitwendig gebruik. Vermijd contact met de ogen.",
    read_manual:
      "Lees de instructies zorgvuldig voor gebruik en bewaar deze voor toekomstige referentie.",
  },
  PL: {
    choking_hazard:
      "Ostrzeżenie! Nieodpowiednie dla dzieci poniżej 36 miesięcy. Małe części. Ryzyko zadławienia.",
    fire_hazard: "Ostrzeżenie! Trzymać z dala od ognia i otwartego płomienia.",
    plastic_bag:
      "Ostrzeżenie! Trzymaj plastikowe opakowanie z dala od niemowląt i dzieci, aby uniknąć uduszenia.",
    cosmetic_external: "Tylko do użytku zewnętrznego. Unikać kontaktu z oczami.",
    read_manual:
      "Przed użyciem dokładnie przeczytaj instrukcję i zachowaj ją do wykorzystania w przyszłości.",
  },
  PT: {
    choking_hazard:
      "Aviso! Não adequado para crianças com menos de 36 meses. Peças pequenas. Risco de asfixia.",
    fire_hazard: "Aviso! Mantenha afastado do fogo e de chamas abertas.",
    plastic_bag:
      "Aviso! Mantenha a embalagem plástica longe de bebés e crianças para evitar asfixia.",
    cosmetic_external: "Apenas para uso externo. Evite contacto com os olhos.",
    read_manual:
      "Leia atentamente as instruções antes de usar e guarde-as para referência futura.",
  },
  RO: {
    choking_hazard:
      "Avertisment! Nerecomandat copiilor sub 36 de luni. Piese mici. Pericol de sufocare.",
    fire_hazard: "Avertisment! Țineți departe de foc și flăcări deschise.",
    plastic_bag:
      "Avertisment! Păstrați ambalajul din plastic departe de bebeluși și copii pentru a evita sufocarea.",
    cosmetic_external: "Doar pentru uz extern. Evitați contactul cu ochii.",
    read_manual:
      "Citiți cu atenție instrucțiunile înainte de utilizare și păstrați-le pentru consultări viitoare.",
  },
  SK: {
    choking_hazard:
      "Upozornenie! Nevhodné pre deti do 36 mesiacov. Malé časti. Nebezpečenstvo zadusenia.",
    fire_hazard: "Upozornenie! Uchovávajte mimo dosahu ohňa a otvoreného plameňa.",
    plastic_bag:
      "Upozornenie! Plastový obal uchovávajte mimo dosahu dojčiat a detí, aby ste predišli uduseniu.",
    cosmetic_external: "Len na vonkajšie použitie. Zabráňte kontaktu s očami.",
    read_manual:
      "Pred použitím si pozorne prečítajte pokyny a uschovajte ich na budúce použitie.",
  },
  SL: {
    choking_hazard:
      "Opozorilo! Ni primerno za otroke, mlajše od 36 mesecev. Majhni deli. Nevarnost zadušitve.",
    fire_hazard: "Opozorilo! Hraniti stran od ognja in odprtega plamena.",
    plastic_bag:
      "Opozorilo! Plastično embalažo hranite stran od dojenčkov in otrok, da preprečite zadušitev.",
    cosmetic_external: "Samo za zunanjo uporabo. Izogibajte se stiku z očmi.",
    read_manual:
      "Pred uporabo natančno preberite navodila in jih shranite za prihodnjo uporabo.",
  },
  SV: {
    choking_hazard:
      "Varning! Inte lämplig för barn under 36 månader. Små delar. Kvävningsrisk.",
    fire_hazard: "Varning! Håll borta från eld och öppna lågor.",
    plastic_bag:
      "Varning! Håll plastförpackning borta från spädbarn och barn för att undvika kvävning.",
    cosmetic_external: "Endast för utvärtes bruk. Undvik kontakt med ögonen.",
    read_manual:
      "Läs instruktionerna noggrant före användning och spara dem för framtida referens.",
  },
};

export const TRANSLATIONS: Record<Language, UiTranslation> = {
  en: {
    languageLabel: "English",
    nav: { appName: "GPSR LabelCraft", sisterTool: "BFSG Statement Generator" },
    trustBadge: "100% Client-Side Execution - Zero Data Leaves Your Browser",
    heroTitle: "EU GPSR Label, Marketplace Image & Compliance Text Generator",
    heroSubtitle:
      "Build print-ready safety labels, compliance images, and disclosure text for EU marketplaces in seconds.",
    sampleButton: "Load Sample Etsy/Amazon Product",
    progress: {
      formCompletion: "Form completion",
      requiredHint: "Required fields are marked with *.",
    },
    readiness: {
      title: "Marketplace Compliance Readiness",
      allPassed: "Fully meets EU GPSR Art. 16, Amazon EU & Etsy safety disclosure requirements.",
      missingPrefix: "Missing required elements:",
      checks: {
        mfg: "Manufacturer Identity & Postal Address",
        mfgContact: "Manufacturer Electronic Contact (Email / URL)",
        rp: "EU Responsible Person (Art. 16 Market Surveillance)",
        product: "Product Name & Batch / Serial Identification",
        url: "Online Technical / Safety File URL",
        warnings: "Destination Country Warnings (Art. 16(3))",
      },
    },
    sections: {
      manufacturer: "A. Manufacturer Details",
      euRp: "B. EU Responsible Person (Art. 16)",
      product: "C. Product Identification",
      destinations: "D. Destination Countries & Auto-Translated Warnings",
      symbolsAndSize: "E. Compliance Symbols & Label Size",
    },
    fields: {
      manufacturerName: "Manufacturer Name",
      manufacturerAddress: "Manufacturer Postal Address",
      manufacturerContact: "Manufacturer Email or Contact URL",
      euRpName: "EU Responsible Person Name",
      euRpAddress: "EU Responsible Person Postal Address",
      euRpContact: "EU Responsible Person Email or URL",
      productName: "Product Name",
      model: "Model / Type / Batch / Serial",
      technicalUrl: "Technical File / Safety Info URL",
      destinations: "Destination Countries",
      warnings: "Standard Safety Warnings",
      labelFormat: "Label Format",
    },
    warnings: {
      choking_hazard:
        "Warning! Not suitable for children under 36 months. Small parts. Choking hazard.",
      fire_hazard: "Warning! Keep away from fire and naked flames.",
      plastic_bag:
        "Warning! Keep plastic packaging away from babies and children to avoid suffocation.",
      cosmetic_external: "For external use only. Avoid contact with eyes.",
      read_manual: "Read instructions carefully before use and retain for future reference.",
    },
    countries: {
      AT: "Austria (AT)",
      BE: "Belgium (BE)",
      BG: "Bulgaria (BG)",
      CY: "Cyprus (CY)",
      CZ: "Czechia (CZ)",
      DE: "Germany (DE)",
      DK: "Denmark (DK)",
      EE: "Estonia (EE)",
      ES: "Spain (ES)",
      FI: "Finland (FI)",
      FR: "France (FR)",
      GR: "Greece (GR)",
      HR: "Croatia (HR)",
      HU: "Hungary (HU)",
      IE: "Ireland / English (IE)",
      IT: "Italy (IT)",
      LT: "Lithuania (LT)",
      LU: "Luxembourg (LU)",
      LV: "Latvia (LV)",
      MT: "Malta (MT)",
      NL: "Netherlands (NL)",
      PL: "Poland (PL)",
      PT: "Portugal (PT)",
      RO: "Romania (RO)",
      SE: "Sweden (SE)",
      SI: "Slovenia (SI)",
      SK: "Slovakia (SK)",
    },
    symbols: {
      ce: "CE Mark",
      weee: "WEEE Bin",
      age03: "Not for 0-3 years",
      fire: "Keep Away from Fire",
      fragile: "Fragile",
      recyclable: "Recyclable",
    },
    formats: {
      "4x6_thermal": "4x6 thermal (100x150 mm)",
      "100x50_thermal": "100x50 thermal (Dymo/Zebra)",
      "50x30_compact": "50x30 compact tag",
      amazon_image: "Amazon/Etsy square image (1200x1200 px)",
    },
    preview: {
      title: "Live Print Preview",
      manufacturer: "Manufacturer",
      euRp: "EU RP",
      product: "Product Identification",
      warnings: "Safety Warnings",
      qrCaption: "Scan for technical file / safety information",
    },
    actions: {
      pdf: "Download Print-Ready Thermal PDF",
      png: "Download Amazon/Etsy Listing Image (PNG)",
      copy: "Copy Marketplace Text Block",
      copied: "Copied compliance block to clipboard.",
    },
    seo: {
      title: "EU GPSR Label Generator Free Print PDF & Marketplace Safety Image Tool",
      description:
        "Create multilingual EU GPSR Regulation 2023/988 product labels, Amazon/Etsy safety images, QR codes, and compliance text blocks with 100% client-side privacy.",
      keywords: [
        "eu gpsr label generator free print pdf",
        "gpsr label maker amazon",
        "etsy gpsr compliance image",
      ],
    },
    faq: [
      {
        question: "Does this tool send data to a server?",
        answer:
          "No. The generator runs entirely in your browser. Label rendering, QR generation, and PDF/PNG export happen in local memory.",
      },
      {
        question: "What GPSR details should I include on a label?",
        answer:
          "Include manufacturer identification, contact details, product traceability data, and EU Responsible Person details when required.",
      },
      {
        question: "Can I use these outputs for Amazon and Etsy?",
        answer:
          "Yes, the PNG export is tuned for marketplace product safety image slots and disclosure content blocks.",
      },
      {
        question: "How are warning translations generated?",
        answer:
          "Warnings are mapped from a built-in multilingual phrase dictionary by selected destination country code.",
      },
      {
        question: "Does this replace legal advice?",
        answer:
          "No. The tool formats your supplied information but does not replace legal review or regulatory counsel.",
      },
      {
        question: "Can I print directly to thermal label printers?",
        answer:
          "Yes. PDF exports use exact millimeter dimensions for common thermal label stock formats.",
      },
    ],
    guideTitle: "How EU GPSR 2023/988 Labeling Works for Marketplaces",
    guideParagraphs: [
      "The EU General Product Safety Regulation (EU) 2023/988 requires online and offline sellers to present clear, traceable safety and identification information for consumer products. Marketplaces such as Amazon Seller Central and Etsy increasingly request visual proof that this information is available to buyers and inspectors. A robust GPSR workflow starts with consistent product identity data, then layers in operator details, warnings, and technical documentation access.",
      "Under GPSR, manufacturer details are no longer optional presentation metadata. You should provide a legal business name, complete postal address, and a stable communication channel. These fields allow authorities and consumers to identify the source of a product quickly when incidents or recalls occur. In practical terms, your product label and your marketplace listing should expose the same facts to avoid mismatch risk during compliance audits.",
      "Article 16 emphasizes responsibilities for an EU-based economic operator for relevant products entering the Union market. If your manufacturer is outside the EU, a designated Responsible Person is often required. Their contact details should be visible and searchable, and they should be able to provide compliance documentation on request. A dedicated EU RP section on your label helps separate this role from the manufacturer and lowers ambiguity in border and platform reviews.",
      "Product identification is another high-priority GPSR requirement. Use a stable product name and include model, type, batch, or serial references that can be tied to your quality records. If your documentation exists online, a QR code can bridge physical packaging and digital safety files. That QR destination should stay active and versioned, so post-sale checks still resolve correctly months after listing publication.",
      "Marketplace operations teams usually check two things: whether safety communication exists and whether it is understandable in the destination market. That is why multilingual warnings matter. Translating warning statements for destination countries improves readability for customers and demonstrates operational diligence. For higher-risk categories, pair warning text with recognized pictograms such as warning triangles, age restrictions, fire cautions, and recycling symbols.",
      "For Amazon listings, a high-resolution square safety image can be uploaded as supporting evidence when categories require product compliance documentation. Etsy sellers can apply the same image strategy and then paste a structured compliance text block into listing descriptions or policy sections. Keeping the same wording between your image and text reduces friction when a reviewer requests clarification.",
      "Thermal labels remain practical for warehouse and packaging lines. Using precise millimeter exports ensures predictable print output across Zebra and Dymo-compatible media. Always verify printer scaling settings are set to 100%, and run one test print before batch production. Compact labels may require concise content prioritization, while larger labels can include fuller multilingual warning stacks.",
      "The safest process is to treat this generator as a formatting and consistency layer in your compliance pipeline. Validate legal requirements per category, keep your technical file updated, and re-run your labels whenever supplier data changes. Consistency, traceability, and language clarity are the core principles that keep EU GPSR labels review-ready across channels.",
    ],
    legalDisclaimer:
      "Legal Disclaimer: This tool formats user-supplied data and does not constitute legal advice, legal representation, or appointment of an EU Responsible Person.",
  },
  de: {
    languageLabel: "Deutsch",
    nav: { appName: "GPSR LabelCraft", sisterTool: "BFSG-Erklärungsgenerator" },
    trustBadge: "100% clientseitige Ausführung - Keine Daten verlassen Ihren Browser",
    heroTitle: "GPSR-Etiketten-, Marktplatzbild- und Compliance-Text-Generator",
    heroSubtitle:
      "Erstellen Sie druckfertige Sicherheitsetiketten, Compliance-Bilder und Offenlegungstexte für EU-Marktplätze.",
    sampleButton: "Beispielprodukt für Etsy/Amazon laden",
    progress: {
      formCompletion: "Formularfortschritt",
      requiredHint: "Pflichtfelder sind mit * markiert.",
    },
    readiness: {
      title: "Marktplatz-Compliance-Bereitschaft",
      allPassed:
        "Erfüllt vollständig die Anforderungen nach EU GPSR Art. 16 sowie Amazon EU und Etsy Sicherheitsangaben.",
      missingPrefix: "Fehlende Pflichtangaben:",
      checks: {
        mfg: "Herstelleridentität und Postanschrift",
        mfgContact: "Elektronischer Herstellerkontakt (E-Mail / URL)",
        rp: "EU-verantwortliche Person (Art. 16 Marktüberwachung)",
        product: "Produktname und Chargen-/Serienkennzeichnung",
        url: "Online-URL zur technischen / Sicherheitsdatei",
        warnings: "Warnhinweise für Zielländer (Art. 16(3))",
      },
    },
    sections: {
      manufacturer: "A. Herstellerangaben",
      euRp: "B. EU-Verantwortliche Person (Art. 16)",
      product: "C. Produktidentifikation",
      destinations: "D. Zielländer & automatisch übersetzte Warnhinweise",
      symbolsAndSize: "E. Konformitätssymbole & Etikettengröße",
    },
    fields: {
      manufacturerName: "Name des Herstellers",
      manufacturerAddress: "Postanschrift des Herstellers",
      manufacturerContact: "E-Mail oder Kontakt-URL des Herstellers",
      euRpName: "Name der EU-verantwortlichen Person",
      euRpAddress: "EU-Postanschrift",
      euRpContact: "E-Mail oder URL",
      productName: "Produktname",
      model: "Modell / Typ / Charge / Seriennummer",
      technicalUrl: "URL zur technischen Datei / Sicherheitsinfo",
      destinations: "Zielländer",
      warnings: "Standardwarnhinweise",
      labelFormat: "Etikettenformat",
    },
    warnings: {
      choking_hazard:
        "Achtung! Nicht geeignet für Kinder unter 36 Monaten. Kleine Teile. Erstickungsgefahr.",
      fire_hazard: "Achtung! Von Feuer und offenen Flammen fernhalten.",
      plastic_bag:
        "Achtung! Kunststoffverpackung von Babys und Kindern fernhalten, um Erstickung zu vermeiden.",
      cosmetic_external: "Nur zur äußerlichen Anwendung. Kontakt mit den Augen vermeiden.",
      read_manual:
        "Lesen Sie die Anweisungen vor Gebrauch sorgfältig durch und bewahren Sie sie auf.",
    },
    countries: {
      AT: "Oesterreich (AT)",
      BE: "Belgien (BE)",
      BG: "Bulgarien (BG)",
      CY: "Zypern (CY)",
      CZ: "Tschechien (CZ)",
      DE: "Deutschland (DE)",
      DK: "Daenemark (DK)",
      EE: "Estland (EE)",
      ES: "Spanien (ES)",
      FI: "Finnland (FI)",
      FR: "Frankreich (FR)",
      GR: "Griechenland (GR)",
      HR: "Kroatien (HR)",
      HU: "Ungarn (HU)",
      IE: "Irland / Englisch (IE)",
      IT: "Italien (IT)",
      LT: "Litauen (LT)",
      LU: "Luxemburg (LU)",
      LV: "Lettland (LV)",
      MT: "Malta (MT)",
      NL: "Niederlande (NL)",
      PL: "Polen (PL)",
      PT: "Portugal (PT)",
      RO: "Rumaenien (RO)",
      SE: "Schweden (SE)",
      SI: "Slowenien (SI)",
      SK: "Slowakei (SK)",
    },
    symbols: {
      ce: "CE-Kennzeichnung",
      weee: "WEEE-Tonne",
      age03: "Nicht für 0-3 Jahre",
      fire: "Von Feuer fernhalten",
      fragile: "Zerbrechlich",
      recyclable: "Recycelbar",
    },
    formats: {
      "4x6_thermal": "4x6 Thermo (100x150 mm)",
      "100x50_thermal": "100x50 Thermo (Dymo/Zebra)",
      "50x30_compact": "50x30 Kompaktetikett",
      amazon_image: "Amazon/Etsy Quadratbild (1200x1200 px)",
    },
    preview: {
      title: "Live-Druckvorschau",
      manufacturer: "Hersteller",
      euRp: "EU RP",
      product: "Produktidentifikation",
      warnings: "Sicherheitswarnungen",
      qrCaption: "Für technische Datei / Sicherheitsinformationen scannen",
    },
    actions: {
      pdf: "Druckfertiges Thermo-PDF herunterladen",
      png: "Amazon/Etsy-Listingbild (PNG) herunterladen",
      copy: "Marktplatz-Textblock kopieren",
      copied: "Compliance-Textblock in die Zwischenablage kopiert.",
    },
    seo: {
      title: "GPSR Etiketten Generator kostenlos - PDF, QR und Marktplatzbild",
      description:
        "Erstellen Sie mehrsprachige GPSR-Etiketten nach EU 2023/988 inklusive QR-Code, Thermo-PDF und Marktplatz-Compliance-Bild komplett clientseitig.",
      keywords: [
        "GPSR Etiketten Generator kostenlos",
        "GPSR Amazon Etikett",
        "Etsy Produktsicherheit Bild",
      ],
    },
    faq: [
      {
        question: "Werden Daten an einen Server gesendet?",
        answer: "Nein. Alle Eingaben und Exporte werden lokal im Browser verarbeitet.",
      },
      {
        question: "Welche Angaben sind für GPSR wichtig?",
        answer:
          "Herstellerdaten, Rückverfolgbarkeit, ggf. EU-Verantwortliche Person und geeignete Warnhinweise.",
      },
      {
        question: "Eignet sich das Tool für Amazon und Etsy?",
        answer:
          "Ja, PNG-Export und Textblock sind für Marktplatz-Compliance-Workflows optimiert.",
      },
      {
        question: "Wie funktionieren die Übersetzungen?",
        answer:
          "Warnhinweise werden aus einem integrierten mehrsprachigen Wörterbuch anhand der Zielländer automatisch ausgegeben.",
      },
      {
        question: "Ersetzt das Tool Rechtsberatung?",
        answer: "Nein. Es strukturiert Ihre Daten, ersetzt aber keine juristische Prüfung.",
      },
      {
        question: "Kann ich direkt auf Thermodruckern drucken?",
        answer:
          "Ja, die PDF-Ausgabe nutzt exakte Millimetermaße für gängige Thermoformate.",
      },
    ],
    guideTitle: "GPSR 2023/988 für Amazon, Etsy und EU-Labels verständlich erklärt",
    guideParagraphs: [
      "Die EU-Produktsicherheitsverordnung 2023/988 verlangt klare Sicherheits- und Identitätsangaben für Verbraucherprodukte. Für Händler bedeutet das: Informationen müssen nicht nur intern vorliegen, sondern sichtbar und konsistent auf Label und Marktplatzseite erscheinen.",
      "Herstellerdaten sind der Kern jeder GPSR-konformen Darstellung. Name, vollständige Postanschrift und Kontaktmöglichkeit müssen eindeutig sein. Stimmen Etikett und Listing nicht überein, steigt das Risiko von Rückfragen im Prüfprozess.",
      "Wenn Produkte aus Drittländern in die EU gelangen, ist häufig eine EU-verantwortliche Person erforderlich. Diese Stelle muss erreichbar sein und Unterlagen bereitstellen können. Ein eigener Block auf dem Label reduziert Missverständnisse.",
      "Zur Rückverfolgbarkeit gehören Produktname sowie Modell-, Typ-, Chargen- oder Seriennummern. Ergänzend hilft ein QR-Code auf Sicherheits- oder Technikunterlagen, damit Prüfer und Kunden Informationen schnell finden.",
      "Marktplätze prüfen zunehmend, ob Warnhinweise in der Zielsprache vorliegen. Mehrsprachige Warntexte erhöhen die Verständlichkeit und zeigen, dass Sie Sicherheitskommunikation aktiv umsetzen.",
      "Für Amazon kann ein quadratisches Sicherheitsbild als Compliance-Nachweis im Listing dienen. Etsy-Verkäufer profitieren ebenfalls von klaren Produktbildern plus strukturierter Sicherheitsbeschreibung im Textfeld.",
      "Thermoetiketten mit exakten Maßen erleichtern die operative Umsetzung im Versand. Testen Sie dennoch immer einen Probedruck mit 100%-Skalierung, bevor Sie größere Mengen produzieren.",
      "Nutzen Sie den Generator als Formatierungs- und Qualitätswerkzeug. Die rechtliche Einordnung bleibt produkt- und kategorienabhängig und sollte bei Bedarf fachlich geprüft werden.",
    ],
    legalDisclaimer:
      "Rechtlicher Hinweis: Dieses Tool formatiert nutzerbereitgestellte Daten und stellt weder Rechtsberatung noch die Stellung einer EU-verantwortlichen Person dar.",
  },
  fr: {
    languageLabel: "Français",
    nav: { appName: "GPSR LabelCraft", sisterTool: "Générateur de déclaration BFSG" },
    trustBadge: "Exécution 100% côté client - Aucune donnée ne quitte votre navigateur",
    heroTitle: "Générateur d'étiquettes GPSR, image marketplace et texte conformité",
    heroSubtitle:
      "Créez des étiquettes de sécurité prêtes à imprimer et du contenu conformité pour Amazon et Etsy.",
    sampleButton: "Charger un produit exemple Etsy/Amazon",
    progress: {
      formCompletion: "Progression du formulaire",
      requiredHint: "Les champs obligatoires sont marqués d'un *.",
    },
    readiness: {
      title: "Niveau de préparation conformité marketplace",
      allPassed:
        "Répond entièrement aux exigences de l'Art. 16 du GPSR UE ainsi qu'aux exigences Amazon UE et Etsy.",
      missingPrefix: "Éléments obligatoires manquants :",
      checks: {
        mfg: "Identité du fabricant et adresse postale",
        mfgContact: "Contact électronique du fabricant (e-mail / URL)",
        rp: "Personne responsable UE (Art. 16 surveillance du marché)",
        product: "Nom du produit et identifiant lot / série",
        url: "URL du dossier technique / sécurité",
        warnings: "Avertissements par pays de destination (Art. 16(3))",
      },
    },
    sections: {
      manufacturer: "A. Détails du fabricant",
      euRp: "B. Personne responsable UE (Art. 16)",
      product: "C. Identification du produit",
      destinations: "D. Pays de destination et avertissements traduits automatiquement",
      symbolsAndSize: "E. Symboles de conformité et format d'étiquette",
    },
    fields: {
      manufacturerName: "Nom du fabricant",
      manufacturerAddress: "Adresse postale du fabricant",
      manufacturerContact: "E-mail ou URL de contact du fabricant",
      euRpName: "Nom de la personne responsable UE",
      euRpAddress: "Adresse postale UE",
      euRpContact: "E-mail ou URL",
      productName: "Nom du produit",
      model: "Modèle / Type / Lot / Série",
      technicalUrl: "URL du dossier technique / sécurité",
      destinations: "Pays de destination",
      warnings: "Avertissements de sécurité standard",
      labelFormat: "Format d'étiquette",
    },
    warnings: {
      choking_hazard:
        "Attention ! Ne convient pas aux enfants de moins de 36 mois. Petites pièces. Risque d'étouffement.",
      fire_hazard: "Attention ! Tenir éloigné du feu et des flammes nues.",
      plastic_bag:
        "Attention ! Gardez l'emballage plastique hors de portée des bébés et des enfants pour éviter la suffocation.",
      cosmetic_external: "Usage externe uniquement. Éviter le contact avec les yeux.",
      read_manual: "Lire attentivement les instructions avant utilisation et les conserver.",
    },
    countries: {
      AT: "Autriche (AT)",
      BE: "Belgique (BE)",
      BG: "Bulgarie (BG)",
      CY: "Chypre (CY)",
      CZ: "Tchequie (CZ)",
      DE: "Allemagne (DE)",
      DK: "Danemark (DK)",
      EE: "Estonie (EE)",
      ES: "Espagne (ES)",
      FI: "Finlande (FI)",
      FR: "France (FR)",
      GR: "Grece (GR)",
      HR: "Croatie (HR)",
      HU: "Hongrie (HU)",
      IE: "Irlande / Anglais (IE)",
      IT: "Italie (IT)",
      LT: "Lituanie (LT)",
      LU: "Luxembourg (LU)",
      LV: "Lettonie (LV)",
      MT: "Malte (MT)",
      NL: "Pays-Bas (NL)",
      PL: "Pologne (PL)",
      PT: "Portugal (PT)",
      RO: "Roumanie (RO)",
      SE: "Suede (SE)",
      SI: "Slovenie (SI)",
      SK: "Slovaquie (SK)",
    },
    symbols: {
      ce: "Marquage CE",
      weee: "Poubelle barrée DEEE",
      age03: "Interdit 0-3 ans",
      fire: "Tenir éloigné du feu",
      fragile: "Fragile",
      recyclable: "Recyclable",
    },
    formats: {
      "4x6_thermal": "4x6 thermique (100x150 mm)",
      "100x50_thermal": "100x50 thermique (Dymo/Zebra)",
      "50x30_compact": "50x30 compact",
      amazon_image: "Image carrée Amazon/Etsy (1200x1200 px)",
    },
    preview: {
      title: "Aperçu d'impression en direct",
      manufacturer: "Fabricant",
      euRp: "RP UE",
      product: "Identification du produit",
      warnings: "Avertissements de sécurité",
      qrCaption: "Scanner pour le dossier technique / informations de sécurité",
    },
    actions: {
      pdf: "Télécharger le PDF thermique prêt à imprimer",
      png: "Télécharger l'image listing Amazon/Etsy (PNG)",
      copy: "Copier le bloc texte marketplace",
      copied: "Bloc conformité copié dans le presse-papiers.",
    },
    seo: {
      title: "Générateur d'étiquettes GPSR gratuit - PDF, QR et image conformité",
      description:
        "Créez des étiquettes GPSR multilingues, QR codes et images conformité pour marketplaces selon le règlement UE 2023/988, 100% côté client.",
      keywords: [
        "Générateur d'étiquettes GPSR gratuit",
        "étiquette GPSR Amazon",
        "image sécurité Etsy",
      ],
    },
    faq: [
      {
        question: "Les données sont-elles envoyées vers un serveur ?",
        answer:
          "Non. Le traitement des saisies, des QR codes et des exports se fait localement dans le navigateur.",
      },
      {
        question: "Quelles informations GPSR doivent apparaître ?",
        answer:
          "Identité du fabricant, traçabilité produit, personne responsable UE si nécessaire, et avertissements adaptés.",
      },
      {
        question: "Puis-je l'utiliser pour Amazon et Etsy ?",
        answer:
          "Oui. Le PNG et le bloc texte sont conçus pour les workflows de conformité marketplace.",
      },
      {
        question: "Comment sont gérées les traductions ?",
        answer:
          "Les avertissements proviennent d'un dictionnaire multilingue intégré et suivent les pays sélectionnés.",
      },
      {
        question: "Cet outil remplace-t-il un conseil juridique ?",
        answer:
          "Non. Il met en forme vos données, mais ne remplace pas une validation réglementaire.",
      },
      {
        question: "Puis-je imprimer sur des étiquettes thermiques ?",
        answer: "Oui. Le PDF respecte des dimensions millimétriques précises.",
      },
    ],
    guideTitle: "Comprendre le GPSR 2023/988 pour vendre sur Amazon et Etsy",
    guideParagraphs: [
      "Le règlement européen GPSR 2023/988 impose une communication claire sur la sécurité des produits. Pour les vendeurs en ligne, cela implique de relier packaging, fiche produit et preuves de conformité dans une logique cohérente.",
      "L'identification du fabricant doit être explicite: nom, adresse postale complète et moyen de contact fiable. Une incohérence entre étiquette physique et page marketplace peut entraîner des demandes complémentaires.",
      "Lorsque le fabricant est hors UE, la présence d'une personne responsable dans l'Union est souvent essentielle. Afficher distinctement ce rôle facilite les contrôles et la gestion documentaire.",
      "La traçabilité repose sur des identifiants stables: nom produit, modèle, type, lot ou numéro de série. Un QR code pointant vers votre dossier technique renforce l'accès rapide à l'information.",
      "Les plateformes exigent de plus en plus des avertissements compréhensibles pour le pays de vente. Les textes multilingues améliorent l'expérience client et réduisent les risques d'interprétation.",
      "Un visuel carré haute résolution peut servir de pièce de conformité dans Amazon Seller Central. Etsy bénéficie également d'une stratégie similaire combinant image sécurité et texte structuré.",
      "Les exports thermiques aux dimensions exactes facilitent l'impression logistique. Vérifiez la mise à l'échelle à 100% et réalisez un tirage test avant production.",
      "Ce générateur doit être utilisé comme outil d'organisation et de standardisation. L'analyse légale finale reste dépendante de votre catégorie produit et de vos obligations spécifiques.",
    ],
    legalDisclaimer:
      "Avertissement juridique : cet outil met en forme des données fournies par l'utilisateur et ne constitue ni un conseil juridique ni la désignation d'une personne responsable UE.",
  },
  es: {
    languageLabel: "Español",
    nav: { appName: "GPSR LabelCraft", sisterTool: "Generador de declaración BFSG" },
    trustBadge: "Ejecución 100% del lado del cliente - Ningún dato sale de tu navegador",
    heroTitle: "Generador GPSR de etiquetas, imagen para marketplace y texto de cumplimiento",
    heroSubtitle:
      "Crea etiquetas de seguridad imprimibles, imágenes para Amazon/Etsy y bloques de texto de cumplimiento en minutos.",
    sampleButton: "Cargar producto de ejemplo Etsy/Amazon",
    progress: {
      formCompletion: "Progreso del formulario",
      requiredHint: "Los campos obligatorios están marcados con *.",
    },
    readiness: {
      title: "Preparación de cumplimiento para marketplaces",
      allPassed:
        "Cumple totalmente con el Art. 16 del GPSR UE y con los requisitos de seguridad de Amazon UE y Etsy.",
      missingPrefix: "Elementos obligatorios faltantes:",
      checks: {
        mfg: "Identidad del fabricante y dirección postal",
        mfgContact: "Contacto electrónico del fabricante (correo / URL)",
        rp: "Persona responsable en la UE (Art. 16 vigilancia de mercado)",
        product: "Nombre del producto e identificación de lote / serie",
        url: "URL del expediente técnico / seguridad",
        warnings: "Advertencias por país de destino (Art. 16(3))",
      },
    },
    sections: {
      manufacturer: "A. Datos del fabricante",
      euRp: "B. Persona responsable en la UE (Art. 16)",
      product: "C. Identificación del producto",
      destinations: "D. Países de destino y advertencias traducidas automáticamente",
      symbolsAndSize: "E. Símbolos de conformidad y tamaño de etiqueta",
    },
    fields: {
      manufacturerName: "Nombre del fabricante",
      manufacturerAddress: "Dirección postal del fabricante",
      manufacturerContact: "Correo o URL de contacto del fabricante",
      euRpName: "Nombre de la persona responsable en la UE",
      euRpAddress: "Dirección postal en la UE",
      euRpContact: "Correo o URL",
      productName: "Nombre del producto",
      model: "Modelo / Tipo / Lote / Serie",
      technicalUrl: "URL del expediente técnico / seguridad",
      destinations: "Países de destino",
      warnings: "Advertencias de seguridad estándar",
      labelFormat: "Formato de etiqueta",
    },
    warnings: {
      choking_hazard:
        "Advertencia: No apto para niños menores de 36 meses. Piezas pequeñas. Peligro de asfixia.",
      fire_hazard: "Advertencia: Mantener alejado del fuego y de llamas abiertas.",
      plastic_bag:
        "Advertencia: Mantenga el embalaje de plástico alejado de bebés y niños para evitar asfixia.",
      cosmetic_external: "Solo para uso externo. Evitar el contacto con los ojos.",
      read_manual:
        "Lea atentamente las instrucciones antes de usar y consérvelas para futuras consultas.",
    },
    countries: {
      AT: "Austria (AT)",
      BE: "Belgica (BE)",
      BG: "Bulgaria (BG)",
      CY: "Chipre (CY)",
      CZ: "Chequia (CZ)",
      DE: "Alemania (DE)",
      DK: "Dinamarca (DK)",
      EE: "Estonia (EE)",
      ES: "España (ES)",
      FI: "Finlandia (FI)",
      FR: "Francia (FR)",
      GR: "Grecia (GR)",
      HR: "Croacia (HR)",
      HU: "Hungria (HU)",
      IE: "Irlanda / Inglés (IE)",
      IT: "Italia (IT)",
      LT: "Lituania (LT)",
      LU: "Luxemburgo (LU)",
      LV: "Letonia (LV)",
      MT: "Malta (MT)",
      NL: "Paises Bajos (NL)",
      PL: "Polonia (PL)",
      PT: "Portugal (PT)",
      RO: "Rumania (RO)",
      SE: "Suecia (SE)",
      SI: "Eslovenia (SI)",
      SK: "Eslovaquia (SK)",
    },
    symbols: {
      ce: "Marcado CE",
      weee: "Contenedor WEEE",
      age03: "No apto 0-3 años",
      fire: "Mantener alejado del fuego",
      fragile: "Frágil",
      recyclable: "Reciclable",
    },
    formats: {
      "4x6_thermal": "4x6 térmico (100x150 mm)",
      "100x50_thermal": "100x50 térmico (Dymo/Zebra)",
      "50x30_compact": "50x30 compacto",
      amazon_image: "Imagen cuadrada Amazon/Etsy (1200x1200 px)",
    },
    preview: {
      title: "Vista previa de impresión en vivo",
      manufacturer: "Fabricante",
      euRp: "RP UE",
      product: "Identificación del producto",
      warnings: "Advertencias de seguridad",
      qrCaption: "Escanear para expediente técnico / información de seguridad",
    },
    actions: {
      pdf: "Descargar PDF térmico listo para imprimir",
      png: "Descargar imagen de listing Amazon/Etsy (PNG)",
      copy: "Copiar bloque de texto para marketplace",
      copied: "Bloque de cumplimiento copiado al portapapeles.",
    },
    seo: {
      title: "Generador de etiquetas GPSR gratuito - PDF, QR e imagen para marketplace",
      description:
        "Genera etiquetas GPSR multilingües, QR, PDF térmico e imagen de cumplimiento para Amazon y Etsy según el Reglamento UE 2023/988.",
      keywords: [
        "Generador de etiquetas GPSR gratuito",
        "etiqueta GPSR Amazon",
        "imagen seguridad Etsy",
      ],
    },
    faq: [
      {
        question: "¿Los datos se envían a un servidor?",
        answer:
          "No. Todo se procesa localmente en tu navegador: formularios, QR y exportaciones.",
      },
      {
        question: "¿Qué debe incluir una etiqueta GPSR?",
        answer:
          "Datos del fabricante, trazabilidad del producto, persona responsable UE cuando aplique y advertencias adecuadas.",
      },
      {
        question: "¿Sirve para Amazon y Etsy?",
        answer:
          "Sí. El PNG y el texto están preparados para flujos de cumplimiento en marketplaces.",
      },
      {
        question: "¿Cómo se traducen las advertencias?",
        answer:
          "Se usan frases predefinidas multilingües vinculadas a los países de destino seleccionados.",
      },
      {
        question: "¿Sustituye asesoría legal?",
        answer:
          "No. Es una herramienta de formato y consistencia; la revisión legal sigue siendo necesaria.",
      },
      {
        question: "¿Puedo imprimir en etiquetas térmicas?",
        answer:
          "Sí. El PDF se genera con dimensiones exactas para formatos térmicos habituales.",
      },
    ],
    guideTitle: "Cómo aplicar GPSR 2023/988 en Amazon, Etsy y etiquetado de producto",
    guideParagraphs: [
      "El Reglamento General de Seguridad de los Productos (UE 2023/988) exige información clara, trazable y accesible para consumidores y autoridades. En comercio electrónico, esto implica coordinar etiqueta física, ficha de producto y documentación técnica.",
      "Los datos del fabricante deben ser completos y coherentes: nombre legal, dirección postal y canal de contacto estable. Si la información cambia entre etiqueta y marketplace, aumentan las revisiones y bloqueos.",
      "Cuando el fabricante está fuera de la UE, suele intervenir una persona responsable en territorio europeo. Mostrar ese rol de forma separada ayuda a evitar dudas durante auditorías o controles aduaneros.",
      "La identificación del producto debe permitir rastreo real: nombre, modelo, tipo, lote o serie. Incorporar un QR hacia la documentación técnica mejora la verificabilidad y reduce tiempos de respuesta.",
      "Las plataformas priorizan advertencias comprensibles para el país de venta. Incluir idiomas de destino demuestra diligencia y mejora la comunicación de riesgos con el consumidor final.",
      "En Amazon, una imagen cuadrada de seguridad puede cubrir requisitos de evidencias en categorías sensibles. En Etsy, esa misma lógica funciona combinando imagen y bloque de texto de cumplimiento.",
      "Los formatos térmicos con medidas exactas simplifican impresión en operaciones logísticas. Antes de producción masiva, haz una prueba con escala al 100% para validar márgenes y legibilidad.",
      "Usa este generador como capa de estandarización en tu proceso de cumplimiento. La validación normativa final depende del tipo de producto y de tus obligaciones específicas en cada mercado.",
    ],
    legalDisclaimer:
      "Aviso legal: esta herramienta da formato a datos proporcionados por el usuario y no constituye asesoría legal ni actúa como persona responsable en la UE.",
  },
};

export const DEFAULT_FORM_DATA = {
  manufacturerName: "",
  manufacturerAddress: "",
  manufacturerContact: "",
  euRpName: "",
  euRpAddress: "",
  euRpContact: "",
  productName: "",
  model: "",
  technicalUrl: "",
  destinations: ["DE", "FR"] as DestinationCountry[],
  selectedWarnings: ["choking_hazard", "read_manual"] as WarningKey[],
  symbols: {
    ce: true,
    weee: false,
    age03: false,
    fire: false,
    fragile: false,
    recyclable: true,
  },
  labelFormat: "4x6_thermal" as LabelFormat,
};

export type GpsrFormData = typeof DEFAULT_FORM_DATA;

export const SAMPLE_FORM_DATA = {
  manufacturerName: "Nordic Play Studio AB",
  manufacturerAddress: "Sodra Hamngatan 7, 41114 Gothenburg, Sweden",
  manufacturerContact: "support@nordicplaystudio.com",
  euRpName: "EU Compliance Desk GmbH",
  euRpAddress: "Friedrichstrasse 171, 10117 Berlin, Germany",
  euRpContact: "gpsr@eu-compliance-desk.eu",
  productName: "Montessori Felt Quiet Book - Woodland Edition",
  model: "Model: QBOOK-WL24 | Batch: B2409 | Serial: ETSY-ALPHA-4582",
  technicalUrl: "https://example.com/safety/quiet-book-woodland",
  destinations: ["DE", "FR", "ES", "IT", "NL", "PL", "IE"] as DestinationCountry[],
  selectedWarnings: ["choking_hazard", "plastic_bag", "read_manual"] as WarningKey[],
  symbols: {
    ce: true,
    weee: false,
    age03: true,
    fire: true,
    fragile: true,
    recyclable: true,
  },
  labelFormat: "4x6_thermal" as LabelFormat,
};
