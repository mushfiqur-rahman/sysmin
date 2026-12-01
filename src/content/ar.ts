import type { Dictionary } from "./types";

/**
 * Arabic (Saudi Arabia) content. Product and company names stay in Latin
 * script, which is the norm in Saudi IT writing. Have a native speaker
 * review before launch.
 */
const ar: Dictionary = {
  meta: {
    title: "مشفق الرحمن | قائد فريق العمليات ومسؤول أنظمة تقنية المعلومات",
    description:
      "مشفق الرحمن قائد فريق العمليات في Global Compliance Platform (GCPtraining) ومتخصص في تقنية المعلومات بخبرة 9 سنوات و7 أشهر في عمليات تقنية المعلومات والبنية التحتية للشبكات وتطوير الويب وتطبيقات Android وDevOps وإدارة البريد الإلكتروني للأعمال وأمنه.",
    ogAlt: "مشفق الرحمن، قائد فريق العمليات ومسؤول أنظمة تقنية المعلومات",
  },
  a11y: {
    skipToContent: "انتقل إلى المحتوى الرئيسي",
    mainNav: "القائمة الرئيسية",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    switchLanguage: "Read this page in English",
    opensInNewTab: "(يفتح في علامة تبويب جديدة)",
    backToTop: "العودة إلى الأعلى",
  },
  nav: {
    about: "نبذة عني",
    experience: "الخبرات",
    skills: "المهارات",
    certifications: "الشهادات",
    faq: "الأسئلة الشائعة",
    contact: "تواصل معي",
  },
  hero: {
    greeting: "مرحبًا، أنا",
    role: "قائد فريق العمليات",
    employer: "في Global Compliance Platform (GCPtraining)",
    summary:
      "متخصص في تقنية المعلومات والعمليات بخبرة 9 سنوات و7 أشهر، من خدمة العملاء والبنية التحتية للشبكات إلى تطوير الويب وDevOps وأمن البريد الإلكتروني للأعمال. هدفي بسيط: أن تعمل التقنية بموثوقية للشركات حتى تركز فرقها على النمو.",
    ctaContact: "تواصل معي",
    ctaLinkedIn: "عرض الملف على LinkedIn",
    badges: ["مستقل بتصنيف Top Rated", "نسبة نجاح 100% في المشاريع", "51 مشروعًا مكتملًا"],
  },
  stats: [
    { value: "+9", label: "سنوات من الخبرة المهنية" },
    { value: "+100", label: "شركة تمت مساعدتها" },
    { value: "+62", label: "جهازًا تمت ترقيته إلى Windows 11" },
    { value: "4", label: "دول العملاء: الولايات المتحدة، المملكة المتحدة، أستراليا، ألمانيا" },
  ],
  about: {
    heading: "نبذة عني",
    paragraphs: [
      "أمتلك خبرة مهنية تمتد 9 سنوات و7 أشهر في مجالات واسعة من تقنية المعلومات وعمليات الأعمال، تشمل إدخال البيانات وتطوير تطبيقات Android وخدمة العملاء والبنية التحتية للشبكات وتطوير تطبيقات الويب وDevOps وإدارة البنية التحتية للبريد الإلكتروني للأعمال وإعدادها وتأمينها. أعمل حاليًا قائدًا لفريق العمليات في Global Compliance Platform (GCPtraining)، حيث أشرف على أربعة أقسام.",
      "طوال مسيرتي المهنية، واكبتُ التقنيات المتطورة باستمرار. أمضيتُ سنتين و5 أشهر في بناء خبرتي المهنية قبل الانتشار الواسع للذكاء الاصطناعي، تلتها سنوات من استكشافه ودمجه بفاعلية في تعلّمي وعملي اليومي.",
      "تكمن قوتي في الجمع بين المعرفة العملية بتقنية المعلومات والقدرة على التكيّف وحل المشكلات والإحساس القوي بالمسؤولية. أفهم كيف تترابط الأنظمة التقنية المختلفة وتسهم في عمليات الأعمال، لذا أتعامل مع التحديات من منظورين تقني وتشغيلي.",
      "أعتز بكوني موثوقًا وواسع الحيلة وملتزمًا بتقديم حلول تجعل عمليات الأعمال أكثر كفاءة وأمانًا وسهولة في الإدارة. هدفي بسيط: أن تعمل التقنية بموثوقية للشركات حتى تتمكن فرقها من التركيز على النمو.",
      "من أبرز مشاريعي: ترقية أكثر من 62 جهاز حاسوب من Windows 10 إلى Windows 11 لمؤسسة مصرفية، مع إعداد الأجهزة الطرفية للشبكة والاتصال بخادم Windows Server وبرنامج VNC وضوابط أمان منافذ USB.",
      "دعمتُ عملاء في الولايات المتحدة والمملكة المتحدة وأستراليا وألمانيا، في قطاعات تشمل مكاتب المحاماة والرعاية الصحية ومقاولي الدهانات ووكالات التسويق ووكالات تحسين محركات البحث.",
    ],
  },
  experience: {
    heading: "الخبرات",
    present: "حتى الآن",
    current: "الوظيفة الحالية",
    items: [
      {
        id: "gcp",
        role: "قائد فريق العمليات",
        company: "Global Compliance Platform (GCPtraining)",
        location: "",
        bullets: [
          "قيادة الأقسام الأربعة: توزيع المهام على كل فريق واستلام تقاريره.",
          "تطوير برمجيات داخلية، منها نظام لإدارة الموظفين (EMS) وأداة لتتبع الوقت ومحرر لملفات SCORM.",
          "إصلاح أخطاء مواقع الشركة الإلكترونية ونشر المواقع على خوادم VPS.",
          "دعم فريق التسويق.",
          "إدارة نظام البريد الإلكتروني للشركة.",
          "نشر التطبيقات على Google Play وإدارة التحكم في الإصدارات.",
        ],
      },
      {
        id: "itsb",
        role: "مسؤول أنظمة",
        company: "IT Support Bee",
        location: "عن بُعد",
        bullets: [
          "إدارة بيئات Microsoft 365 وGoogle Workspace.",
          "دعم Exchange Online وOutlook وGmail.",
          "حل مشكلات تسليم البريد الإلكتروني وإعدادات النطاقات.",
          "تنفيذ عمليات ترحيل البريد الإلكتروني وتحديث سجلات DNS والدعم بعد الترحيل.",
          "إدارة الهويات في Microsoft Entra ID وحل مشكلات الوصول.",
          "دعم إدارة الأجهزة عبر Intune وإعداد نقاط النهاية.",
          "إعداد حسابات الموظفين الجدد وإنهاء حسابات المغادرين وحل مشكلات المصادقة متعددة العوامل (MFA).",
          "العمل بأساسيات Hyper-V وVMware والنسخ الاحتياطي للبيانات واستعادتها.",
        ],
      },
      {
        id: "innovative",
        role: "مهندس دعم تقنية المعلومات",
        company: "Innovative Software",
        location: "عن بُعد، ألمانيا",
        bullets: [
          "نشر التطبيقات عبر Google Play Console.",
          "إدارة قواعد بيانات SQLite.",
          "تطوير المواقع الإلكترونية وصيانتها.",
          "إعداد أنظمة البريد الإلكتروني وإدارتها.",
        ],
      },
      {
        id: "dowell",
        role: "مطوّر Python وDjango",
        company: "DoWell Research",
        location: "المملكة المتحدة",
        bullets: [
          "تطوير واجهات برمجة التطبيقات (API) وتنفيذها.",
          "التعاون مع الفريق في اختبار البرمجيات وتصحيح أخطائها وتحسين الشيفرة وكفاءتها.",
        ],
      },
      {
        id: "microdream",
        role: "متدرّب هندسة برمجيات",
        company: "Microdream IT",
        location: "جيسور، بنغلاديش",
        bullets: ["العمل على تطوير البرمجيات كخدمة (SaaS)."],
      },
      {
        id: "aamra",
        role: "مهندس بنية تحتية للشبكات",
        company: "Aamra Networks",
        location: "دكا، بنغلاديش",
        bullets: [
          "دعم البنية التحتية للشبكات.",
          "إدارة خدمة DHCP وحل مشكلاتها.",
          "مراقبة عرض النطاق والأداء باستخدام MRTG.",
          "حل مشكلات الاتصال في شبكات LAN وWAN.",
        ],
      },
      {
        id: "chaldal",
        role: "مسؤول خدمة العملاء",
        company: "Chaldal",
        location: "جيسور، بنغلاديش",
        bullets: [],
      },
    ],
  },
  skills: {
    heading: "الكفاءات الأساسية",
    groups: [
      {
        title: "الإنتاجية السحابية والهوية",
        items: [
          "Microsoft 365",
          "Google Workspace",
          "Exchange Online",
          "Microsoft Teams",
          "SharePoint",
          "Entra ID",
          "Intune",
          "الوصول المشروط (Conditional Access)",
          "انعدام الثقة (Zero Trust)",
          "إدارة المستخدمين والتراخيص",
        ],
      },
      {
        title: "البريد الإلكتروني وDNS",
        items: [
          "ترحيل البريد الإلكتروني",
          "فك ارتباط GoDaddy (Defederation)",
          "DNS (SPF وDKIM وDMARC)",
          "دعم Outlook وGmail",
          "Amazon Route 53",
        ],
      },
      {
        title: "الأنظمة والشبكات",
        items: [
          "تثبيت Windows",
          "تثبيت Linux",
          "أساسيات Azure",
          "AWS EC2",
          "LAN",
          "WAN",
          "VLAN",
          "BGP",
          "مراقبة عرض النطاق عبر MRTG",
        ],
      },
      {
        title: "الأتمتة والتطوير",
        items: ["Zapier", "تكامل أنظمة CRM", "GitHub", "مسارات CI/CD"],
      },
    ],
  },
  certifications: {
    heading: "الشهادات المهنية",
    items: [
      { issuer: "Microsoft", name: "Microsoft 365 Administrator" },
      { issuer: "Google Cloud", name: "Google Workspace Administrator" },
      { issuer: "MikroTik", name: "MTCNA" },
      { issuer: "Red Hat", name: "Fundamentals of Red Hat Enterprise Linux" },
      { issuer: "Microsoft", name: "Introduction to Microsoft Azure Cloud Services" },
      { issuer: "Google Cloud", name: "Foundations of Cybersecurity" },
      { issuer: "Google", name: "AI Fundamentals" },
      { issuer: "Skillup", name: "HIPAA Fundamentals" },
    ],
  },
  education: {
    heading: "التعليم",
    degree: "بكالوريوس العلوم (مع مرتبة الشرف) في علوم وهندسة الحاسوب",
    institution: "الجامعة الوطنية في بنغلاديش",
  },
  languages: {
    heading: "اللغات",
    items: [
      { name: "الإنجليزية", level: "بطلاقة (IELTS الأكاديمي بدرجة 5.5)" },
      { name: "العربية", level: "مستوى أساسي" },
    ],
  },
  faq: {
    heading: "الأسئلة الشائعة",
    intro: "إجابات سريعة عن خلفيتي ومهاراتي وطريقة العمل معي.",
    items: [
      {
        q: "من هو مشفق الرحمن؟",
        a: "مشفق الرحمن مسؤول أنظمة تقنية معلومات وقائد فريق العمليات في Global Compliance Platform (GCPtraining). يمتلك خبرة مهنية تمتد 9 سنوات و7 أشهر في عمليات تقنية المعلومات وخدمة العملاء والبنية التحتية للشبكات وتطوير الويب وتطبيقات Android وDevOps وإدارة البريد الإلكتروني للأعمال وأمنه.",
      },
      {
        q: "ما الوظيفة الحالية لمشفق الرحمن؟",
        a: "يعمل حاليًا قائدًا لفريق العمليات في Global Compliance Platform (GCPtraining)، حيث يقود أربعة أقسام ويوزّع مهامها ويراجع تقاريرها، ويطوّر أدوات داخلية مثل نظام لإدارة الموظفين وأداة لتتبع الوقت ومحرر لملفات SCORM، ويتولى نشر المواقع ونظام البريد الإلكتروني وإصدارات Google Play. كما يعمل مسؤول أنظمة عن بُعد في IT Support Bee منذ يناير 2024.",
      },
      {
        q: "ما خدمات تقنية المعلومات التي يقدمها مشفق؟",
        a: "إدارة Microsoft 365 وGoogle Workspace، ودعم Exchange Online وGmail، وترحيل البريد الإلكتروني، وإعداد سجلات DNS مثل SPF وDKIM وDMARC، وحل مشكلات الهوية والوصول في Entra ID، وإدارة الأجهزة عبر Intune، وحل مشكلات المصادقة متعددة العوامل، وإعداد حسابات الموظفين الجدد وإنهاء حسابات المغادرين.",
      },
      {
        q: "ما الشهادات المهنية التي يحملها مشفق الرحمن؟",
        a: "Microsoft 365 Administrator من Microsoft، وGoogle Workspace Administrator من Google Cloud، وMTCNA من MikroTik، وFundamentals of Red Hat Enterprise Linux، وIntroduction to Microsoft Azure Cloud Services، وFoundations of Cybersecurity من Google Cloud، وAI Fundamentals من Google، وHIPAA Fundamentals من Skillup.",
      },
      {
        q: "مع أي دول وقطاعات عمل؟",
        a: "دعم أكثر من 100 شركة في الولايات المتحدة والمملكة المتحدة وأستراليا وألمانيا، منها مكاتب محاماة ومقدمو رعاية صحية ومقاولو دهانات ووكالات تسويق ووكالات تحسين محركات البحث.",
      },
      {
        q: "ما اللغات التي يتحدثها مشفق؟",
        a: "الإنجليزية بطلاقة (IELTS الأكاديمي بدرجة 5.5) والعربية بمستوى أساسي.",
      },
      {
        q: "كيف يمكنني التواصل مع مشفق الرحمن؟",
        a: "عبر البريد الإلكتروني itmushfiq@outlook.com، أو واتساب على الرقم ‎+880 1737 760068، أو LinkedIn على linkedin.com/in/itmushfiq.",
      },
    ],
  },
  contact: {
    heading: "لنعمل معًا",
    body: "هل تحتاج إلى مساعدة في Microsoft 365 أو Google Workspace أو ترحيل البريد الإلكتروني أو عمليات تقنية المعلومات؟ أرسل لي رسالة وسأرد عليك في أقرب وقت.",
    email: "البريد الإلكتروني",
    whatsapp: "واتساب",
    linkedin: "LinkedIn",
    website: "IT Support Bee (العلامة الشخصية)",
  },
  footer: {
    rights: "جميع الحقوق محفوظة.",
    machineReadable: "ملف تعريفي مقروء آليًا لمساعدي الذكاء الاصطناعي",
  },
  notFound: {
    title: "الصفحة غير موجودة",
    body: "الصفحة التي تبحث عنها غير موجودة.",
    home: "الانتقال إلى الصفحة الرئيسية",
  },
};

export default ar;
