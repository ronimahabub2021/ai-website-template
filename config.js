/* ============================================================
   CLIENT SITE TEMPLATE — EDIT THIS FILE ONLY
   Change the business name, contact details, services and text
   here. No need to touch index.html / main.js / style.css.
   Admin panel (admin.html) edits are saved in the browser
   (localStorage) and override these values on that device.
   For permanent changes for every visitor, edit this file and
   re-deploy. NEVER put passwords or API keys in this file.
   ============================================================ */
window.SITE_CONFIG = {
  business: {
    name: "BrightPath Studio",
    tagline: "Websites, AI Automation & Training",
    logoText: "BP.",
    email: "hello@example.com",
    whatsapp: "8801000000000", // international format, digits only — REPLACE
    phoneDisplay: "+880 1000-000000",
    address: "Your City, Your Country",
    hours: "Sat–Thu, 10am–8pm",
    demoNotice: "DEMO TEMPLATE — replace all sample text, prices and contact details before launch.",
  },
  hero: {
    eyebrow: "WEB · AI AUTOMATION · TRAINING",
    title: "Grow your business with a fast website and smart automation",
    subtitle:
      "We build mobile-friendly websites, WhatsApp lead systems and AI automation that save time and turn visitors into customers.",
    primaryCta: "Start a Project",
    secondaryCta: "See Services",
    trustLine: "Fast loading · Mobile friendly · WhatsApp lead form · Easy admin",
  },
  services: [
    {
      icon: "◈",
      title: "Business Website",
      text: "A fast, mobile-friendly website with services, feedback, FAQ and a lead form — ready to share on Facebook, WhatsApp and Google.",
      points: ["Mobile + fast loading", "WhatsApp & email lead form", "SEO basics included"],
    },
    {
      icon: "⬡",
      title: "AI Automation",
      text: "Chatbots, n8n workflows and smart replies that answer common questions and collect leads while you sleep.",
      points: ["WhatsApp / website chat", "Lead capture to sheet or CRM", "Human handover anytime"],
    },
    {
      icon: "◎",
      title: "Training & Support",
      text: "Hands-on training for you and your team, plus a simple admin panel so you can update text and prices yourself.",
      points: ["Admin panel included", "Bangla + English guide", "Support period included"],
    },
  ],
  packages: [
    {
      name: "Basic",
      price: "Contact for pricing",
      bestFor: "New business that needs an online presence",
      features: ["5-section website", "WhatsApp lead form", "Mobile friendly + fast", "Basic SEO", "7 days free fix support"],
      featured: false,
    },
    {
      name: "Standard",
      price: "Contact for pricing",
      bestFor: "Growing business that wants leads every day",
      features: ["Everything in Basic", "Admin panel", "Feedback + FAQ sections", "Google Maps + social links", "30 days free fix support"],
      featured: true,
    },
    {
      name: "Premium",
      price: "Contact for pricing",
      bestFor: "Business that wants AI + automation",
      features: ["Everything in Standard", "AI chat / voice assistant", "n8n automation workflows", "Team training session", "90 days priority support"],
      featured: false,
    },
  ],
  feedback: [
    {
      quote: "Sample feedback — replace this with a real customer quote after delivery. Never publish invented reviews.",
      name: "Sample Customer",
      role: "Demo only",
    },
    {
      quote: "Sample feedback — ask happy customers on WhatsApp and paste their real words here with permission.",
      name: "Sample Customer",
      role: "Demo only",
    },
    {
      quote: "Sample feedback — real screenshots or quotes build trust. Delete this card if you have none yet.",
      name: "Sample Customer",
      role: "Demo only",
    },
  ],
  process: [
    { step: "01", title: "Short brief", text: "Tell us your business, services and goal in a short WhatsApp or form message." },
    { step: "02", title: "Scope & quote", text: "You get a written scope, price and timeline before any build starts." },
    { step: "03", title: "Build in stages", text: "You see progress, request changes within the agreed revision limit." },
    { step: "04", title: "Handover", text: "Domain, hosting, admin login and guide are handed over with a checklist." },
  ],
  faqs: [
    { q: "How long does it take?", a: "A basic website usually takes 3–7 working days after content is ready. Automation projects are scoped separately." },
    { q: "Can I update text and prices myself?", a: "Yes. The admin panel lets you edit the main text and contact details. For permanent changes for all visitors, the config file is updated and re-deployed." },
    { q: "Do I own my website and domain?", a: "Yes — domain and hosting should always be in your name. You receive the logins at handover." },
    { q: "What do you need from me?", a: "Business name, logo (if any), services, prices, photos, phone/WhatsApp number and any real customer feedback." },
    { q: "Is support included?", a: "Yes, a free fix-support period is included in every package. Monthly maintenance is optional — see docs/SUPPORT-TERMS.md." },
    { q: "How do I pay?", a: "Advance to start, balance at handover. Exact terms are written in the quote before work begins." },
  ],
  socials: [
    { label: "Facebook", href: "https://facebook.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
    { label: "YouTube", href: "https://youtube.com/" },
  ],
  analytics: {
    gaMeasurementId: "", // e.g. "G-XXXXXXXXXX" — empty = nothing loads
    plausibleDomain: "", // e.g. "example.com" — empty = nothing loads
  },
};
