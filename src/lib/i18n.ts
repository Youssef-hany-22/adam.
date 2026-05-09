export type Lang = "en" | "ar";

export const dict = {
  en: {
    nav: { work: "Work", about: "About", services: "Services", testimonials: "Praise", contact: "Contact" },
    cta: { hire: "Start a project", view: "View work" },
    hero: {
      eyebrow: "Independent designer · est. 2018",
      title: "Crafting digital identities with quiet confidence.",
      sub: "I'm Adam Carter — a design director helping ambitious founders build brands and products that feel inevitable.",
    },
    about: {
      tag: "About",
      title: "Six years. Forty brands. One obsession with detail.",
      body:
        "I lead end-to-end product and brand engagements for early-stage startups and category leaders. From positioning and identity to interface and motion, I work as a single point of taste — so the result feels coherent, considered, and unmistakably yours.",
      stats: [
        { v: 42, suf: "+", l: "Brands shipped" },
        { v: 18, suf: "", l: "Awards" },
        { v: 96, suf: "%", l: "Client retention" },
        { v: 6, suf: "yr", l: "Independent" },
      ],
    },
    services: {
      tag: "Services",
      title: "What I build.",
      items: [
        { t: "Brand Identity", d: "Naming, logo systems, typography, guidelines that scale." },
        { t: "Product Design", d: "End-to-end UX/UI for web and native, from 0 to 1." },
        { t: "Art Direction", d: "Editorial, campaign, and launch direction with a clear point of view." },
        { t: "Web Development", d: "Refined marketing sites built on a modern, performant stack." },
      ],
    },
    work: {
      tag: "Selected Work",
      title: "A small portfolio of large outcomes.",
      items: [
        { t: "Lumen OS", c: "SaaS · Identity & Site" },
        { t: "Petal & Co.", c: "Editorial · Brand System" },
        { t: "Halo Wallet", c: "Fintech · Product Design" },
        { t: "Atrium", c: "Architecture · Art Direction" },
      ],
    },
    testimonials: {
      tag: "Praise",
      title: "Trusted by founders and teams who care.",
      items: [
        { q: "Adam doesn't just design — he sets the tone for the entire company. Our launch felt like a movement.", a: "Sara Lin", r: "CEO, Lumen OS" },
        { q: "The most considered designer I've worked with in a decade. Every decision is intentional.", a: "Marco Vitale", r: "Creative Director" },
        { q: "He took our messy ideas and returned a brand we're proud to grow into.", a: "Yara Hassan", r: "Founder, Petal & Co." },
      ],
    },
    contact: {
      tag: "Contact",
      title: "Let's create",
      titleItalic: "something great",
      sub: "Have a project in mind? I'd love to hear about it. Send a note and I'll get back to you within 24 hours.",
      info: { email: "hello@adamcarter.studio", phone: "+1 (234) 567-890", location: "New York · Dubai · London" },
      form: {
        name: "Full name",
        namePh: "John Doe",
        email: "Email address",
        emailPh: "hello@example.com",
        service: "Service interested in",
        servicePh: "Select a service",
        message: "Tell me about your project",
        messagePh: "Share your vision, goals, and any relevant details...",
        send: "Send message",
        success: "Thanks — I'll be in touch shortly.",
        error: "Please check the form and try again.",
      },
    },
    footer: { rights: "All rights reserved.", role: "Independent Design Studio" },
  },
  ar: {
    nav: { work: "أعمال", about: "نبذة", services: "خدمات", testimonials: "آراء", contact: "تواصل" },
    cta: { hire: "ابدأ مشروعاً", view: "استعرض الأعمال" },
    hero: {
      eyebrow: "مصمّم مستقل · منذ ٢٠١٨",
      title: "نصمّم هويّات رقميّة بثقةٍ هادئة.",
      sub: "أنا آدم كارتر — مدير تصميم يساعد المؤسّسين الطموحين على بناء علامات ومنتجاتٍ تبدو حتميّة.",
    },
    about: {
      tag: "نبذة",
      title: "ستّ سنوات. أربعون علامة. هاجسٌ واحدٌ بالتفاصيل.",
      body:
        "أقود مشاريع المنتجات والعلامات التجاريّة من البداية للنهاية للشركات الناشئة وروّاد القطاعات. من التموضع إلى الهويّة والواجهات والحركة، أعمل كنقطة ذوقٍ واحدة لتأتي النتيجة متماسكةً ومدروسةً وذات بصمةٍ واضحة.",
      stats: [
        { v: 42, suf: "+", l: "علامة منجزة" },
        { v: 18, suf: "", l: "جائزة" },
        { v: 96, suf: "%", l: "ولاء العملاء" },
        { v: 6, suf: "سنة", l: "استقلاليّة" },
      ],
    },
    services: {
      tag: "خدمات",
      title: "ما أبنيه.",
      items: [
        { t: "هويّة العلامة", d: "تسمية، أنظمة شعارات، طباعة، ودلائل قابلة للتوسّع." },
        { t: "تصميم المنتجات", d: "تجربة وواجهة كاملة للويب والتطبيقات من الصفر." },
        { t: "الإدارة الفنيّة", d: "حملات وإطلاقات بصريّة برؤية واضحة." },
        { t: "تطوير الويب", d: "مواقع تسويقيّة راقية على تقنيات حديثة وسريعة." },
      ],
    },
    work: {
      tag: "مختارات",
      title: "محفظة صغيرة بنتائج كبيرة.",
      items: [
        { t: "لومن أو إس", c: "ساس · هوية وموقع" },
        { t: "بيتل آند كو", c: "تحريري · نظام علامة" },
        { t: "هالو واليت", c: "فِنتك · تصميم منتج" },
        { t: "أتريوم", c: "عمارة · إدارة فنّية" },
      ],
    },
    testimonials: {
      tag: "آراء",
      title: "موثوقٌ من مؤسّسين وفِرَق تهتم.",
      items: [
        { q: "آدم لا يصمّم فقط — بل يضع نبرة الشركة بأكملها. إطلاقنا بدا حركةً حقيقيّة.", a: "سارة لين", r: "الرئيسة التنفيذيّة، لومن" },
        { q: "أكثر مصمّم متأنٍ عملت معه خلال عقد. كل قرارٍ مقصود.", a: "ماركو فيتاله", r: "مدير إبداعي" },
        { q: "أخذ أفكارنا المبعثرة وأعاد إلينا علامةً نفخر بالنموّ فيها.", a: "يارا حسن", r: "مؤسّسة، بيتل آند كو" },
      ],
    },
    contact: {
      tag: "تواصل",
      title: "لِنصنع",
      titleItalic: "شيئًا عظيمًا",
      sub: "هل لديك مشروع في الأفق؟ يسعدني أن أسمع عنه. أرسل رسالة وسأعود إليك خلال ٢٤ ساعة.",
      info: { email: "hello@adamcarter.studio", phone: "+١ (٢٣٤) ٥٦٧-٨٩٠", location: "نيويورك · دبي · لندن" },
      form: {
        name: "الاسم الكامل",
        namePh: "محمد أحمد",
        email: "البريد الإلكتروني",
        emailPh: "hello@example.com",
        service: "الخدمة المطلوبة",
        servicePh: "اختر خدمة",
        message: "أخبرني عن مشروعك",
        messagePh: "شاركنا رؤيتك وأهدافك وأي تفاصيل ذات صلة...",
        send: "أرسل الرسالة",
        success: "شكراً — سأعود إليك قريباً.",
        error: "يرجى التحقق من النموذج وإعادة المحاولة.",
      },
    },
    footer: { rights: "جميع الحقوق محفوظة.", role: "استوديو تصميم مستقل" },
  },
} as const;
