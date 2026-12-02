import salamtak from "./img-salamtak.jpg";
import nabd from "./img-nabd.jpg";
import products from "./img-products.jpg";
import zedflow from "./img-zedflow.svg";
import grocery from "./img-grocery.svg";
import game from "./img-game.svg";
import cv from "./Ezz-ElDin-ElSadat-CV.pdf";

// Add new projects here (or from the browser console with addProject({...}), saved on that device only).
// status: "live" | "build" (under construction) | "dev" (in development)
export const contact = {
  phone: "+20 104 496 0460",
  whatsapp: "https://wa.me/201044960460",
  email: "ezz78356@gmail.com",
  github: "https://github.com/ezz221mo",
  githubProjects: "https://github.com/ezz221mo?tab=repositories",
  facebook: "https://www.facebook.com/share/194q93Vmvn/",
  linkedin: "https://www.linkedin.com/in/%D8%B9%D8%B2%D8%A7%D9%84%D8%AF%D9%8A%D9%86-%D9%85%D8%AD%D9%85%D8%AF-816759353/",
  cv,
};

export type Lang = "ar" | "en";
export type Localized = Record<Lang, string>;
export interface Project {
  id: string;
  image: string;
  status: "live" | "build" | "dev";
  title: Localized;
  desc: Localized;
  link?: string;
  cta?: Localized;
  isNew?: boolean;
}
declare global {
  interface Window { addProject: (p: Project) => void }
}

export const projects: Project[] = [
  {
    id: "salamtak", image: salamtak, status: "live",
    title: { ar: "تطبيق سلامتك", en: "Salamtak App" },
    desc: {
      ar: "تطبيق لإدارة الأمراض المزمنة: مساعد ذكي، مواعيد وتنبيهات الأدوية، حفظ المستندات الطبية، ومجتمع للمستخدمين.",
      en: "A chronic-disease care app: an AI assistant, medication schedules and reminders, medical document storage and a user community.",
    },
    link: "https://github.com/ezz221mo/ezz-elsadat-portfolio/releases/download/apps/Salamtak.apk",
    cta: { ar: "تحميل التطبيق (APK)", en: "Download APK" },
  },
  {
    id: "clinics", image: nabd, status: "live",
    title: { ar: "نظام إدارة العيادات", en: "Clinic Management System" },
    desc: {
      ar: "نظام «نبض الحياة»: حجز المواعيد، إدارة العيادة، متابعة الدور لحظيًا وتقدير وقت الانتظار.",
      en: "\"Nabd Al-Hayat\": appointment booking, clinic management, real-time queue tracking and waiting-time estimates.",
    },
    link: "https://nabd-amber.vercel.app/",
    cta: { ar: "فتح الموقع", en: "Open site" },
  },
  {
    id: "store", image: products, status: "live",
    title: { ar: "المتجر الإلكتروني «منتجات عز الدين»", en: "Online Store: \"Ezzedine Products\"" },
    desc: {
      ar: "متجر لعرض وبيع المنتجات الرقمية: أنظمة، لوحات تحكم، قوالب، صفحات هبوط، تطبيقات وألعاب.",
      en: "A store for digital products: systems, dashboards, templates, landing pages, apps and games.",
    },
    link: "https://ezzedine-products.vercel.app/",
    cta: { ar: "زيارة المتجر", en: "Visit store" },
  },
  {
    id: "zedflow", image: zedflow, status: "build",
    title: { ar: "ZedFlow", en: "ZedFlow" },
    desc: {
      ar: "منصة عربية لاكتشاف أدوات الذكاء الاصطناعي والمواقع المفيدة، مع شروحات عملية خطوة بخطوة.",
      en: "An Arabic platform to discover useful AI tools and websites, with practical step-by-step guides.",
    },
    link: null,
  },
  {
    id: "grocery", image: grocery, status: "live", isNew: true,
    title: { ar: "برنامج البقالة", en: "Grocery Management App" },
    desc: {
      ar: "تطبيق أندرويد يعمل بدون إنترنت لإدارة البقالة: نقطة بيع، مخزون، مشتريات، مصروفات، ديون العملاء وتقارير PDF.",
      en: "An offline-first Android app for running a grocery shop: point of sale, inventory, purchases, expenses, customer debts and PDF reports.",
    },
    link: "https://github.com/ezz221mo/ezz-elsadat-portfolio/releases/download/apps/Grocery-App.apk",
    cta: { ar: "تحميل التطبيق (APK)", en: "Download APK" },
  },
  {
    id: "race", image: game, status: "dev",
    title: { ar: "لعبة سباق الأبطال", en: "Heroes Race Game" },
    desc: {
      ar: "لعبة سباق سيارات بزوايا كاميرا متعددة وتحديات متدرجة. قيد التطوير.",
      en: "A car racing game with multiple camera angles and progressive challenges. In development.",
    },
    link: null,
  },
];

export const services = [
  { icon: "web", title: { ar: "تصميم وتطوير المواقع", en: "Website Design & Development" },
    desc: { ar: "مواقع سريعة وجذابة تعمل على الموبايل والتابلت والكمبيوتر: معارض أعمال، صفحات هبوط، ومواقع شركات.", en: "Fast, polished websites that work on phone, tablet and desktop: portfolios, landing pages and company sites." } },
  { icon: "store", title: { ar: "تصميم وتطوير المتاجر الإلكترونية", en: "Online Store Design & Development" },
    desc: { ar: "متاجر كاملة بعرض المنتجات والبحث والسلة وإدارة الطلبات ولوحة تحكم للتاجر.", en: "Complete stores with product browsing, search, cart, order handling and a merchant dashboard." } },
  { icon: "app", title: { ar: "تطبيقات وأنظمة وألعاب", en: "Apps, Systems & Games" },
    desc: { ar: "تطبيقات أندرويد، أنظمة إدارة العيادات والمحلات، ولوحات تحكم مخصصة حسب احتياجك.", en: "Android apps, clinic and shop management systems and custom dashboards built around your needs." } },
  { icon: "ai", title: { ar: "بناء حلول بالذكاء الاصطناعي", en: "Building Solutions with AI" },
    desc: { ar: "تحويل الفكرة إلى منتج بسرعة باستخدام أدوات الذكاء الاصطناعي وهندسة الأوامر، مع مراجعة بشرية للجودة.", en: "Turning an idea into a product fast with AI tools and prompt engineering, with human review for quality." } },
  { icon: "mgmt", title: { ar: "المساعدة في إدارة المشاريع", en: "Project Management Help" },
    desc: { ar: "تخطيط المنتج وتقسيم المهام وتنسيق الفريق من الفكرة حتى الإطلاق.", en: "Product planning, task breakdown and team coordination from idea to launch." } },
  { icon: "mkt", title: { ar: "المساعدة في التسويق الرقمي", en: "Digital Marketing Help" },
    desc: { ar: "تجهيز الهوية والمحتوى وصفحات الهبوط وحسابات التواصل لتوصيل منتجك للناس.", en: "Preparing branding, content, landing pages and social presence to get your product in front of people." } },
];

export const skills = ["React.js", "TypeScript", "JavaScript", "HTML5 / CSS3", "Tailwind CSS", "Framer Motion", "GSAP", "Three.js", "Node.js", "Git & GitHub", "Figma", "WordPress", "AI Workflows"];

export function allProjects() {
  let extra: Project[] = [];
  try { extra = JSON.parse(localStorage.getItem("extraProjects") || "[]"); } catch (e) { extra = []; }
  return projects.concat(extra.map((p) => ({ isNew: true, ...p })));
}
if (typeof window !== "undefined") {
  window.addProject = (p: Project) => {
    const extra = JSON.parse(localStorage.getItem("extraProjects") || "[]");
    extra.push(p);
    localStorage.setItem("extraProjects", JSON.stringify(extra));
    location.reload();
  };
}
