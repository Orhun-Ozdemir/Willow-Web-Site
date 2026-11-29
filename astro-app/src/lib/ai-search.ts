import { localizedValue, type Locale } from "@/lib/cms";

export interface AiFaqItem {
  question: string;
  answer: string;
}

export interface AiAnswerMeta {
  updatedAt?: string;
  reviewedBy?: string;
  sourceLabel?: string;
}

const REVIEWED_BY: Record<Locale, string> = {
  en: "Willow Software Engineering Team",
  tr: "Willow Software Mühendislik Ekibi",
  de: "Willow Software Engineering Team",
  fr: "Équipe d'ingénierie Willow Software",
  es: "Equipo de ingeniería de Willow Software",
  it: "Team di ingegneria Willow Software",
  ar: "فريق هندسة Willow Software",
  ja: "Willow Software エンジニアリングチーム",
};

const SOURCE_LABEL: Record<Locale, string> = {
  en: "About us, product and service data",
  tr: "Hakkımızda, ürün ve hizmet verileri",
  de: "Über uns, Produkt- und Servicedaten",
  fr: "À propos, données produits et services",
  es: "Sobre nosotros, datos de productos y servicios",
  it: "Chi siamo, dati di prodotto e servizio",
  ar: "من نحن، بيانات المنتجات والخدمات",
  ja: "会社概要・製品・サービスデータ",
};

const AI_SHORT_FALLBACKS: Record<string, Partial<Record<Locale, string>>> = {
  home: {
    en: "Willow Software designs connected products from embedded hardware and firmware to backend APIs, PostgreSQL databases, dashboards, mobile apps and VR simulation layers.",
    tr: "Willow Software; gömülü donanım ve firmware'den backend API, PostgreSQL, panel, mobil uygulama ve VR simülasyon katmanlarına kadar IoT ürünleri geliştirir.",
    de: "Willow Software entwickelt vernetzte Produkte von Embedded-Hardware und Firmware bis zu Backend-APIs, PostgreSQL, Dashboards, mobilen Apps und VR-Simulationen.",
    fr: "Willow Software conçoit des produits connectés, du matériel embarqué et firmware aux API backend, PostgreSQL, tableaux de bord, applications mobiles et simulations VR.",
    es: "Willow Software diseña productos conectados desde hardware embebido y firmware hasta APIs backend, PostgreSQL, dashboards, apps móviles y simulación VR.",
    it: "Willow Software progetta prodotti connessi, dall'hardware embedded e firmware ad API backend, PostgreSQL, dashboard, app mobili e simulazioni VR.",
    ar: "تطوّر Willow Software منتجات متصلة من العتاد المدمج والبرمجيات الثابتة إلى واجهات API الخلفية وPostgreSQL ولوحات التحكم وتطبيقات الجوال ومحاكاة الواقع الافتراضي.",
    ja: "Willow Software は、組み込みハードウェアとファームウェアから、バックエンド API、PostgreSQL、ダッシュボード、モバイルアプリ、VR シミュレーションまで、コネクテッド製品を一貫して設計します。",
  },
  products: {
    en: "Willow Software's product catalog focuses on LoRaWAN modules, environmental sensors, tracking devices and industrial interfaces that can be delivered as standalone hardware or as part of a complete IoT platform.",
    tr: "Willow Software ürün kataloğu; LoRaWAN modülleri, çevresel sensörler, takip cihazları ve endüstriyel arayüzleri tekil donanım veya eksiksiz IoT platformu parçası olarak sunar.",
    de: "Der Willow Software-Produktkatalog umfasst LoRaWAN-Module, Umweltsensoren, Tracking-Geräte und Industrieschnittstellen für Einzelgeräte oder vollständige IoT-Plattformen.",
    fr: "Le catalogue Willow Software regroupe modules LoRaWAN, capteurs environnementaux, dispositifs de suivi et interfaces industrielles pour matériel autonome ou plateforme IoT complète.",
    es: "El catálogo de Willow Software reúne módulos LoRaWAN, sensores ambientales, dispositivos de seguimiento e interfaces industriales para hardware independiente o plataformas IoT completas.",
    it: "Il catalogo Willow Software include moduli LoRaWAN, sensori ambientali, dispositivi di tracciamento e interfacce industriali per hardware standalone o piattaforme IoT complete.",
    ar: "يركز كتالوج Willow Software على وحدات LoRaWAN والمستشعرات البيئية وأجهزة التتبع والواجهات الصناعية كعتاد مستقل أو ضمن منصة إنترنت أشياء متكاملة.",
    ja: "Willow Software の製品カタログは、LoRaWAN モジュール、環境センサー、追跡デバイス、産業用インターフェースを、単体ハードウェアまたは統合 IoT プラットフォームの一部として提供します。",
  },
  services: {
    en: "Willow Software delivers connected-product engineering across hardware, firmware, RF/LoRaWAN, backend APIs, PostgreSQL, web dashboards, mobile apps and VR simulation.",
    tr: "Willow Software; donanım, firmware, RF/LoRaWAN, backend API, PostgreSQL, web paneli, mobil uygulama ve VR simülasyon katmanlarında IoT mühendisliği sunar.",
    de: "Willow Software liefert Engineering für vernetzte Produkte: Hardware, Firmware, RF/LoRaWAN, Backend-APIs, PostgreSQL, Web-Dashboards, Mobile Apps und VR-Simulation.",
    fr: "Willow Software fournit de l'ingénierie pour produits connectés : hardware, firmware, RF/LoRaWAN, API backend, PostgreSQL, dashboards web, apps mobiles et simulation VR.",
    es: "Willow Software ofrece ingeniería para productos conectados: hardware, firmware, RF/LoRaWAN, API backend, PostgreSQL, dashboards web, apps móviles y simulación VR.",
    it: "Willow Software offre ingegneria per prodotti connessi: hardware, firmware, RF/LoRaWAN, API backend, PostgreSQL, dashboard web, app mobile e simulazione VR.",
    ar: "تقدّم Willow Software هندسة المنتجات المتصلة عبر العتاد والـ firmware وRF/LoRaWAN وواجهات API الخلفية وPostgreSQL ولوحات الويب وتطبيقات الجوال ومحاكاة VR.",
    ja: "Willow Software は、ハードウェア、ファームウェア、RF/LoRaWAN、バックエンド API、PostgreSQL、Web ダッシュボード、モバイルアプリ、VR シミュレーションまで、コネクテッド製品のエンジニアリングを提供します。",
  },
  solutions: {
    en: "Willow Software builds industry IoT solutions for industrial monitoring, smart infrastructure, energy, logistics, healthcare and field telemetry by combining devices, connectivity and software.",
    tr: "Willow Software; cihaz, bağlantı ve yazılımı birleştirerek endüstriyel izleme, akıllı altyapı, enerji, lojistik, sağlık ve saha telemetrisi için IoT çözümleri kurar.",
    de: "Willow Software baut IoT-Lösungen für Industrieüberwachung, smarte Infrastruktur, Energie, Logistik, Healthcare und Feldtelemetrie durch Geräte, Konnektivität und Software.",
    fr: "Willow Software construit des solutions IoT industrielles en combinant appareils, connectivité et logiciel pour monitoring, infrastructures intelligentes, énergie, logistique, santé et télémétrie terrain.",
    es: "Willow Software construye soluciones IoT industriales combinando dispositivos, conectividad y software para monitorización, infraestructura inteligente, energía, logística, salud y telemetría de campo.",
    it: "Willow Software costruisce soluzioni IoT industriali combinando dispositivi, connettività e software per monitoraggio, infrastrutture intelligenti, energia, logistica, sanità e telemetria sul campo.",
    ar: "تبني Willow Software حلول IoT صناعية عبر دمج الأجهزة والاتصال والبرمجيات للمراقبة الصناعية والبنية الذكية والطاقة واللوجستيات والرعاية الصحية وقياسات الميدان.",
    ja: "Willow Software は、デバイス、通信、ソフトウェアを組み合わせ、産業モニタリング、スマートインフラ、エネルギー、物流、ヘルスケア、現場テレメトリ向けの産業 IoT ソリューションを構築します。",
  },
  contact: {
    en: "Use the Willow Software contact page for engineering inquiries, office information, supplier communication, NDAs and discovery calls for connected product projects.",
    tr: "Willow Software iletişim sayfası; mühendislik talepleri, ofis bilgileri, tedarikçi iletişimi, gizlilik sözleşmeleri ve IoT proje keşif görüşmeleri için kullanılır.",
    de: "Nutzen Sie die Willow Software-Kontaktseite für Engineering-Anfragen, Büroinformationen, Lieferantenkommunikation, NDAs und Discovery-Gespräche.",
    fr: "Utilisez la page contact Willow Software pour les demandes d'ingénierie, les bureaux, les fournisseurs, les NDA et les appels de découverte.",
    es: "Use la página de contacto de Willow Software para consultas de ingeniería, oficinas, proveedores, NDAs y llamadas de descubrimiento.",
    it: "Usa la pagina contatti Willow Software per richieste tecniche, uffici, fornitori, NDA e call di discovery.",
    ar: "استخدم صفحة تواصل Willow Software للاستفسارات الهندسية ومعلومات المكاتب والموردين واتفاقيات السرية وجلسات الاستكشاف.",
    ja: "Willow Software のお問い合わせページは、技術相談、オフィス情報、サプライヤー連絡、NDA、ディスカバリーコールにご利用ください。",
  },
  startProject: {
    en: "The Start Project form collects product idea, required layers, timeline, budget and contact details so Willow Software can prepare a practical engineering discovery plan.",
    tr: "Projeye Başla formu; ürün fikri, gerekli katmanlar, takvim, bütçe ve iletişim bilgilerini toplayarak Willow Software'un gerçekçi mühendislik keşif planı hazırlamasını sağlar.",
    de: "Das Formular Projekt starten erfasst Produktidee, benötigte Layer, Zeitplan, Budget und Kontaktdaten für einen praktischen Discovery-Plan.",
    fr: "Le formulaire Démarrer un projet recueille l'idée produit, les couches requises, le calendrier, le budget et les coordonnées pour un plan de discovery.",
    es: "El formulario Iniciar proyecto recopila la idea de producto, capas necesarias, calendario, presupuesto y datos de contacto para un plan de discovery.",
    it: "Il modulo Avvia progetto raccoglie idea prodotto, layer richiesti, tempistiche, budget e contatti per un piano di discovery.",
    ar: "يجمع نموذج ابدأ مشروعًا فكرة المنتج والطبقات المطلوبة والجدول الزمني والميزانية وبيانات الاتصال لخطة استكشاف هندسية.",
    ja: "プロジェクト開始フォームは、製品アイデア、必要レイヤー、スケジュール、予算、連絡先を収集し、実用的なディスカバリープランを作成します。",
  },
};

const FAQ_FALLBACKS: Record<string, Partial<Record<Locale, AiFaqItem[]>>> = {
  home: {
    en: [
      { question: "What does Willow Software do?", answer: "Willow Software delivers ready-made industrial IoT solutions, builds custom hardware and software from scratch, and implements cloud platforms that process field data." },
      { question: "Which product development stages can Willow Software handle?", answer: "From schematic design to PCB production, embedded firmware, cloud APIs and user interfaces — Willow Software completes every layer under one roof." },
      { question: "Who is Willow Software the right solution partner for?", answer: "Businesses that want a complete, fast, market-ready system from a single partner instead of splitting hardware and software across multiple vendors." },
    ],
    tr: [
      { question: "Willow Software ne yapar?", answer: "Endüstriyel ihtiyaçlara yönelik hazır IoT çözümleri sunar, sıfırdan özel donanım/yazılım geliştirir ve sahadaki veriyi işleyen bulut platformları kurar." },
      { question: "Ürün geliştirme sürecinin hangi aşamaları yapılabilir?", answer: "Şematik tasarımdan PCB üretimine, gömülü yazılımdan bulut API'lerine ve kullanıcı arayüzlerine kadar tüm katmanları tek çatı altında tamamlıyoruz." },
      { question: "Willow Software kimler için doğru çözüm ortağıdır?", answer: "Donanım ve yazılım süreçlerini farklı yüklenicilere bölmek yerine tüm sistemi tek bir çözüm ortağından eksiksiz, hızlı ve pazara hazır şekilde teslim almak isteyen işletmeler için uygundur." },
    ],
  },
  products: {
    en: [
      { question: "Which Willow Software product should I choose?", answer: "Choose modules for custom device builds, environmental sensors for telemetry, tracking devices for event and asset state, and industrial interfaces for Modbus or machine data integration." },
      { question: "Can Willow Software products be integrated with dashboards and APIs?", answer: "Yes. Willow Software products can be paired with firmware, LoRaWAN payload design, backend ingestion, PostgreSQL schemas, dashboards, alerts and mobile workflows." },
      { question: "Are Willow Software products only hardware?", answer: "No. They can be evaluated as hardware products or as part of a complete connected-product stack that includes software, cloud, database and operator interfaces." },
    ],
    tr: [
      { question: "Hangi Willow Software ürünü seçilmeli?", answer: "Özel cihaz geliştirme için modüller, telemetri için çevresel sensörler, olay ve varlık durumu için takip cihazları, Modbus veya makine verisi entegrasyonu için endüstriyel arayüzler seçilir." },
      { question: "Willow Software ürünleri dashboard ve API ile entegre edilebilir mi?", answer: "Evet. Willow Software ürünleri firmware, LoRaWAN payload tasarımı, backend veri alımı, PostgreSQL şeması, dashboard, alarm ve mobil iş akışlarıyla birlikte çalışabilir." },
      { question: "Willow Software ürünleri sadece donanım mı?", answer: "Hayır. Ürünler yalnızca donanım olarak veya yazılım, bulut, veritabanı ve operatör arayüzlerini kapsayan eksiksiz bir IoT yığını içinde değerlendirilebilir." },
    ],
  },
  "lorawan-sensors": {
    en: [
      { question: "What is a LoRaWAN sensor?", answer: "A LoRaWAN sensor is a low-power wireless device that measures a physical value — level, pressure, temperature, location or a digital event — and transmits it over long range using the LoRaWAN protocol, typically through a gateway and then a network server." },
      { question: "How do I choose the right LoRaWAN sensor for my application?", answer: "Start with the measurement task and expected range, then check the installation environment, enclosure rating, supported frequency plan and reporting interval before comparing battery life and price." },
      { question: "What determines LoRaWAN range in the field?", answer: "Range depends on the frequency plan, gateway placement, antenna height, obstacles and local radio conditions — not the sensor alone. Consult the current product specification for typical figures." },
      { question: "How long does a LoRaWAN sensor's battery last?", answer: "Battery life is configuration-dependent: it varies with reporting interval, radio conditions, sensor type and power settings. Check each product's current specification for its tested range." },
      { question: "Can Willow Software LoRaWAN sensors be integrated with a dashboard or existing platform?", answer: "Yes. They can be paired with LoRaWAN payload decoding, backend ingestion, PostgreSQL schemas, dashboards, alerts and mobile workflows, or evaluated as standalone hardware." },
    ],
    tr: [
      { question: "LoRaWAN sensörü nedir?", answer: "LoRaWAN sensörü; seviye, basınç, sıcaklık, konum veya dijital bir olay gibi fiziksel bir değeri ölçüp LoRaWAN protokolüyle uzun mesafeye, genellikle bir gateway ve ardından ağ sunucusuna ileten düşük güçlü kablosuz bir cihazdır." },
      { question: "Uygulamam için doğru LoRaWAN sensörünü nasıl seçerim?", answer: "Önce ölçüm görevini ve beklenen aralığı belirleyin, ardından kurulum ortamını, gövde koruma sınıfını, desteklenen frekans planını ve veri gönderim aralığını kontrol edip pil ömrü ve fiyatı karşılaştırın." },
      { question: "Sahada LoRaWAN menzilini ne belirler?", answer: "Menzil; frekans planı, gateway konumu, anten yüksekliği, engeller ve yerel radyo koşullarına bağlıdır — sadece sensöre değil. Tipik değerler için güncel ürün teknik özelliğine bakın." },
      { question: "Bir LoRaWAN sensörünün pil ömrü ne kadardır?", answer: "Pil ömrü yapılandırmaya bağlıdır: veri gönderim aralığı, radyo koşulları, sensör türü ve güç ayarlarına göre değişir. Test edilmiş değerler için her ürünün güncel teknik özelliğini inceleyin." },
      { question: "Willow Software LoRaWAN sensörleri bir dashboard veya mevcut platformla entegre edilebilir mi?", answer: "Evet. LoRaWAN payload çözümleme, backend veri alımı, PostgreSQL şeması, dashboard, alarm ve mobil iş akışlarıyla birlikte çalışabilir veya tek başına donanım olarak değerlendirilebilir." },
    ],
  },
};

export function stripHtml(value: string): string {
  return String(value || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function aiAnswerForPage(content: any, pageKey: string, locale: Locale, fallback = ""): string {
  const seo = content.pageSeo?.[pageKey]?.[locale] || {};
  const englishSeo = content.pageSeo?.[pageKey]?.en || {};
  const cmsAnswer = seo.aiShortAnswer
    ? stripHtml(seo.aiShortAnswer)
    : "";
  if (cmsAnswer) return cmsAnswer;

  const staticFallback = stripHtml(localizedValue(AI_SHORT_FALLBACKS[pageKey], locale));
  if (staticFallback) return staticFallback;

  if (locale === "en") {
    return stripHtml(englishSeo.aiShortAnswer || fallback);
  }
  return "";
}

export function aiMetaForPage(content: any, pageKey: string, locale: Locale): AiAnswerMeta {
  const seo = content.pageSeo?.[pageKey]?.[locale] || {};
  const englishSeo = content.pageSeo?.[pageKey]?.en || {};
  return {
    updatedAt: seo.lastUpdated || englishSeo.lastUpdated || content.meta?.updatedAt?.slice?.(0, 10),
    reviewedBy: seo.expertReviewedBy || englishSeo.expertReviewedBy || REVIEWED_BY[locale],
    sourceLabel: SOURCE_LABEL[locale],
  };
}

export function fallbackFaqsForPage(pageKey: string, locale: Locale): AiFaqItem[] {
  // Only use a fallback that is genuinely in the requested locale. Never drop a
  // non-English locale to the English list: rendering (and publishing FAQPage
  // schema for) English Q&A on e.g. a German page is wrong-language content.
  const localized = FAQ_FALLBACKS[pageKey]?.[locale];
  if (localized && localized.length) return localized;
  if (locale === "en") return FAQ_FALLBACKS[pageKey]?.en || [];
  return [];
}

function localizedFaqField(faq: any, locale: Locale, field: "question" | "answer"): string {
  const localized = faq.localized?.[locale]?.[field];
  if (localized) return stripHtml(localized);
  if (locale === "en") return stripHtml(faq[field] || "");
  return "";
}

export function faqItemsForPage(
  faqs: any[],
  pageKey: string,
  locale: Locale,
  fallbackItems: AiFaqItem[] = [],
  limit = 6,
): AiFaqItem[] {
  const cmsFaqs = (faqs || [])
    .filter((faq: any) => faq.page === pageKey)
    .sort((a: any, b: any) => (a.sortOrder || 0) - (b.sortOrder || 0))
    .map((faq: any) => ({
      question: localizedFaqField(faq, locale, "question"),
      answer: localizedFaqField(faq, locale, "answer"),
    }))
    .filter((faq) => faq.question && faq.answer);

  // Same rule as FaqAccordion: fallbacks are shown only when no CMS FAQ renders
  // in this locale, so they may enter the FAQPage schema only then too. Merging
  // both put Q&As in the JSON-LD that were never visible on the page (and
  // near-duplicates of CMS questions, e.g. the home "right solution partner" pair).
  const items = cmsFaqs.length ? cmsFaqs : fallbackItems;
  return items
    .filter((faq, index, list) => list.findIndex((item) => item.question === faq.question) === index)
    .slice(0, limit);
}

export function faqSchemaNode(canonical: string, faqItems: AiFaqItem[]) {
  if (!faqItems.length) return null;
  return {
    "@type": "FAQPage",
    "@id": `${canonical}#faq`,
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function appendSchemaNodes(schema: any, nodes: any[]) {
  const validNodes = nodes.filter(Boolean);
  if (!validNodes.length) return schema;

  if (schema?.["@graph"]) {
    return { ...schema, "@graph": [...schema["@graph"], ...validNodes] };
  }

  if (schema?.["@context"]) {
    return { "@context": schema["@context"], "@graph": [schema, ...validNodes] };
  }

  return schema;
}
