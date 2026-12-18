/* ================== EDIT YOUR CONTENT HERE ==================
   Everything on the page is rendered from this file.
   To add a project: drop a folder into assets/img/projects/ with
   cover.webp, 01.webp, 01-t.webp, 02.webp, 02-t.webp … and add one object below.
============================================================== */

const PROFILE = {
  name: "Sameer Maravi",
  role: "Graphic Designer",
  location: "Bhopal, India",
  email: "sameermaravi241@gmail.com",
  phone: "+91 93022 12818",
  phoneRaw: "+919302212818",
  whatsapp: "919302212818",
  cv: "assets/resume/Sameer-Maravi-Resume.pdf",
  // Add your profile links here. Empty links are hidden automatically.
  socials: { linkedin: "", behance: "", instagram: "", dribbble: "" }
};

const STATS = [
  { n: "2+", label: "Years in practice" },
  { n: "100+", label: "Visual assets delivered" },
  { n: "", label: "Selected projects", projects: true }
];

/* SERVICES: [title, description, scope] */
const SERVICES = [
  ["Brand Identity", "A consistent look for your brand.", "Brand visuals, brand guides, visual systems"],
  ["Pitch Deck Design", "Clear decks for investors and clients.", "Investor decks, company profiles, presentations"],
  ["Social Media Creatives", "Posts for campaigns and events.", "Campaign posts, event creatives, carousels"],
  ["UI/UX Design", "App and product screens that are easy to use.", "Mobile app UI, onboarding flows, dashboards"],
  ["Web & Landing Pages", "Clean, responsive website layouts.", "Landing pages, website UI, responsive layouts"],
  ["Logo Design", "Logos that work at any size.", "Logos, wordmarks, icon marks"],
  ["Typography & Layout", "Layouts that are easy to read.", "Type hierarchy, grids, editorial layout"],
  ["Marketing Visuals", "Ads and banners for digital campaigns.", "Ad creatives, banners, digital campaigns"],
  ["AI-assisted Web & Creative", "Websites, software and creatives built with AI tools.", "Websites, software, creatives"]
];

const TOOLS = [
  { name: "Figma", icon: "figma", group: "Design" },
  { name: "Framer", icon: "framer", group: "Design" },
  { name: "Canva", icon: "canva", group: "Design" },
  { name: "WordPress", icon: "wordpress", group: "Design" },
  { name: "Claude", icon: "claude", group: "Generative AI" },
  { name: "ChatGPT", icon: "chatgpt", group: "Generative AI" },
  { name: "Gemini", icon: "gemini", group: "Generative AI" },
  { name: "Poe AI", icon: "poe", group: "Generative AI" }
];

const MARQUEE = ["Brand Identity", "Pitch Decks", "Website Design", "App UI", "Social Media", "Logo Design"];

const EXPERIENCE = [{
  role: "Graphic Designer",
  company: "TTBTE Venture Partners LLP",
  period: "Mar 2024 – Aug 2026",
  place: "Remote",
  points: [
    "Designed and delivered 100+ visual assets including pitch decks, web layouts, social media creatives, logos, app UI screens, and packaging designs.",
    "Created responsive web and UI designs focused on usability, clean layouts, and modern design standards.",
    "Collaborated with cross-functional teams to translate business and marketing requirements into visual designs.",
    "Supported branding and communication efforts through design-driven content."
  ]
}];

const EDUCATION = [
  { title: "M.Sc. Computer Science", place: "The Bhopal School of Social Sciences", period: "2026 – Present" },
  { title: "Bachelor of Computer Applications", place: "The Bhopal School of Social Sciences", period: "2022 – 2025" },
  { title: "Certificate in Digital Marketing", place: "The Bhopal School of Social Sciences", period: "2022 – 2023" }
];

const PROCESS = [
  ["Understand", "Research the brief, audience, goals, and requirements."],
  ["Concept", "Develop visual directions and design concepts."],
  ["Design", "Create polished visual solutions with attention to detail."],
  ["Refine", "Review, iterate, and improve the design."],
  ["Deliver", "Prepare and deliver final design assets."]
];

/* PROJECTS
   type: "web" (browser frame), "app" (phones), "deck" (slide),
         "social" (post grid), "logo" (tile), "ai" (image grid)
   dir: folder with cover.webp + 01.webp, 01-t.webp …; count: number of images
   live: live URL → adds a "Live" label and a Visit link. Use a homepage
   screenshot as cover.webp so the browser frame shows the real site. */
const P = "assets/img/projects/";
const PROJECTS = [
  { type: "web", title: "Indic Epic Studio", live: "https://indicepicstudio.com/", meta: "Design & build · E-commerce", dir: P + "indicepicstudio-live", count: 1,
    description: "Online store for illustrated Indian storybooks and comics for children." },
  { type: "web", title: "OncoSaarathi", live: "https://oncosaarathi.com/", meta: "Design & build · Healthcare", dir: P + "oncosaarathi-live", count: 1,
    description: "Cancer-care guidance platform. Built with AI tools." },
  { type: "web", title: "PrimeTalent", live: "https://primetalent.in/", meta: "Design & build · Recruitment", dir: P + "primetalent-live", count: 1,
    description: "Recruitment website for growing companies. Built with AI tools." },
  { type: "web", title: "SuprVC", meta: "Website design & build · 6 pages", dir: P + "suprvc-website", count: 19, description: "Founder and investor platform website, designed and built, with dark and light modes." },
  { type: "web", title: "OncoSakhi", meta: "Website design & build · 7 pages", dir: P + "oncosakhi-website", count: 22, description: "Integrative cancer-care website, designed and built." },
  { type: "app", title: "Success Routine", meta: "Mobile app UI · 25 screens", dir: P + "habit-app", count: 25, description: "Habit and routine tracking app." },
  { type: "app", title: "Profound", meta: "Mobile app UI · 9 screens", dir: P + "networking-app", count: 9, description: "Knowledge and networking app." },
  { type: "deck", title: "SuprVC Brand Guide", meta: "Brand guide", dir: P + "suprvc-brand-guide", count: 1, description: "Brand guide cover for SuprVC, uniting investors and founders." },
  { type: "deck", title: "OncoSaarathi", meta: "Pitch deck", dir: P + "oncosaarathi-deck", count: 1, description: "Deck cover for a cancer-care navigation platform." },
  { type: "deck", title: "PrimeTalent", meta: "Company deck", dir: P + "primetalent-deck", count: 1, description: "Deck cover for a recruitment consultancy." },
  { type: "deck", title: "Indic Epic Studio", meta: "Pitch deck", dir: P + "indic-epic-deck", count: 1, description: "Deck cover for illustrated Indian storybooks for children." },
  { type: "deck", title: "Asli Ayurveda", meta: "Pitch deck", dir: P + "asli-ayurveda-pitch-deck", count: 1, description: "Deck cover for a luxury Ayurveda and longevity brand." },
  { type: "deck", title: "Admott", meta: "Pitch deck", dir: P + "admott-presentation-design", count: 1, description: "Deck cover for an AI-driven in-content advertising platform." },
  { type: "deck", title: "Publiq", meta: "Company profile", dir: P + "publiq-company-profile", count: 1, description: "Company profile cover for an upscale dining brand." },
  { type: "deck", title: "Meenaxi Research Inc.", meta: "Pitch deck", dir: P + "meenaxi-research-inc", count: 1, description: "Deck cover for herbal science in atopic skin care." },
  { type: "deck", title: "PitchStories", meta: "Deck cover", dir: P + "pitch-deck-cover", count: 1, description: "Pitch deck cover design." },
  { type: "social", title: "Social Media Posts", meta: "15 posts · Courses, events and campaigns", dir: P + "social-media", count: 15, description: "Course, event and campaign posts." },
  { type: "logo", title: "Jeevaniye", meta: "Logo", dir: P + "logo-jeevaniye", count: 1, description: "Wordmark for Jeevaniye." },
  { type: "logo", title: "SuprVC", meta: "Logo", dir: P + "logo-suprvc-logo", count: 1, description: "Logo design for SuprVC." },
  { type: "logo", title: "Success Routine", meta: "Logo", dir: P + "logo-success-routine-logo", count: 1, description: "Logo design for the Success Routine app." },
  { type: "logo", title: "PitchStories", meta: "Logo", dir: P + "logo-pitchstories-logo", count: 1, description: "Logo design for PitchStories." },
  { type: "ai", title: "Mood Cards", meta: "AI visuals · 10 cards", dir: P + "mood-cards", count: 10, description: "Mood characters for the Success Routine app." },
  { type: "ai", title: "Focus Cards", meta: "AI visuals · 3 cards", dir: P + "focus-cards", count: 3, description: "Focus card visuals made with generative AI." }
];

/* Portfolio groups, in order: [type, filter label, heading] */
const GROUPS = [
  ["web", "Websites", "Websites"],
  ["app", "Apps", "Mobile Apps"],
  ["deck", "Decks", "Pitch Decks & Presentations"],
  ["social", "Social", "Social Media"],
  ["logo", "Logos", "Logos"],
  ["ai", "AI Visuals", "AI Visuals"]
];
