import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { T, META } from "./i18n";
import { contact } from "./data";
import { Home, Services, About, Contact } from "./pages";

const PAGES = { home: Home, services: Services, about: About, contact: Contact };
const ICONS = {
  github: "M12 .5A11.5 11.5 0 0 0 .5 12c0 5.100 3.300 9.400 7.900 10.900.600.100.800-.300.800-.600v-2c-3.200.700-3.900-1.500-3.900-1.500-.500-1.300-1.300-1.700-1.300-1.700-1-.700.100-.700.100-.700 1.200.100 1.800 1.200 1.800 1.200 1 1.800 2.800 1.300 3.500 1 .100-.800.400-1.300.800-1.600-2.600-.300-5.300-1.300-5.300-5.700 0-1.300.500-2.300 1.200-3.100-.100-.300-.500-1.500.100-3.100 0 0 1-.300 3.200 1.200a11 11 0 0 1 5.800 0C17 5.700 18 6 18 6c.600 1.600.200 2.800.100 3.100.800.800 1.200 1.800 1.200 3.100 0 4.400-2.700 5.400-5.300 5.700.400.400.800 1.100.800 2.200v3.200c0 .300.200.700.800.600A11.500 11.500 0 0 0 12 .5z",
  facebook: "M13.500 22v-8.200h2.800l.4-3.300h-3.200V8.400c0-.9.300-1.600 1.600-1.600h1.700V3.900c-.3 0-1.300-.1-2.500-.1-2.500 0-4.200 1.500-4.200 4.300v2.400H7.300v3.300h2.800V22h3.400z",
  linkedin: "M4.900 3.500a2.400 2.400 0 1 1 0 4.800 2.400 2.400 0 0 1 0-4.800zM3 9.500h3.900V21H3V9.500zm6.300 0H13v1.600c.6-1 1.900-1.900 3.800-1.900 4 0 4.700 2.600 4.700 6V21h-3.900v-5c0-1.200 0-2.800-1.700-2.800s-2 1.300-2 2.700V21H9.300V9.500z",
  whatsapp: "M12 2a10 10 0 0 0-8.600 15L2 22l5.200-1.400A10 10 0 1 0 12 2zm5.800 14.100c-.2.700-1.400 1.300-1.900 1.300-.5.100-1.100.100-3.600-.9-3-1.300-4.900-4.300-5-4.500-.1-.2-1.200-1.600-1.200-3s.8-2.100 1-2.400c.3-.3.600-.3.800-.3h.6c.2 0 .5-.1.7.5l1 2.400c.1.200.1.400 0 .6l-.4.600c-.2.200-.3.400-.1.700.2.300.8 1.300 1.700 2.100 1.200 1 2.200 1.300 2.500 1.500.3.100.5.100.7-.1l1-1.200c.2-.3.400-.2.700-.1l2.200 1c.3.200.5.200.6.300.1.200.1.800-.1 1.500z",
  mail: "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7L4 7.500V9l8 4.500L20 9V7.500L12 12z",
};
const SOCIALS = [["github", contact.github, "GitHub"], ["facebook", contact.facebook, "Facebook"], ["linkedin", contact.linkedin, "LinkedIn"], ["whatsapp", contact.whatsapp, "WhatsApp"], ["mail", "mailto:" + contact.email, "Email"]];

function useRoute() {
  const get = () => { const r = location.hash.replace("#/", ""); return PAGES[r] ? r : "home"; };
  const [r, setR] = useState(get);
  useEffect(() => { const h = () => { setR(get()); window.scrollTo(0, 0); }; window.addEventListener("hashchange", h); return () => window.removeEventListener("hashchange", h); }, []);
  return r;
}

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("lang") || "ar");
  const [open, setOpen] = useState(false);
  const route = useRoute();
  const t = T[lang];
  const Page = PAGES[route];
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("lang", lang);
  }, [lang]);
  useEffect(() => {
    const [title, desc] = META[lang][route];
    document.title = title;
    const set = (sel: string, attr: string, val: string) => { const el = document.querySelector(sel); if (el) el.setAttribute(attr, val); };
    set('meta[name="description"]', "content", desc);
    set('meta[property="og:title"]', "content", title);
    set('meta[property="og:description"]', "content", desc);
    set('meta[property="og:locale"]', "content", lang === "ar" ? "ar_EG" : "en_US");
  }, [lang, route]);
  useEffect(() => setOpen(false), [route]);

  const NavLink = ({ k, cls = "" }) => (
    <a href={"#/" + k} className={`rounded-full px-4 py-2.5 font-semibold transition ${route === k ? "bg-gradient-to-br from-green-600/35 to-orange-600/30 text-cream-100 ring-1 ring-orange-300/35" : "text-cream-200 hover:bg-cream-100/10"} ${cls}`}>{t["nav_" + k]}</a>
  );
  const Brand = () => (
    <a href="#/home" className="flex items-center gap-2.5 font-extrabold">
      <span className="grid h-10 w-10 place-items-center rounded-xl grad-bg text-xl font-black">Z</span><span className="text-[15px] sm:text-base">{t.brand}</span>
    </a>
  );

  return (
    <div className="min-h-screen" style={{ background: "radial-gradient(900px 500px at 85% -10%,rgba(47,107,74,.35),transparent 60%),radial-gradient(800px 500px at 0% 40%,rgba(200,116,42,.16),transparent 60%),#11130d" }}>
      <header className="sticky top-0 z-50 flex items-center justify-between gap-4 border-b border-cream-100/10 bg-ink-900/80 px-4 py-3 backdrop-blur-xl sm:px-10">
        <Brand />
        <nav className="hidden gap-1.5 md:flex">{Object.keys(PAGES).map((k) => <NavLink key={k} k={k} />)}</nav>
        <div className="flex items-center gap-2.5">
          <button onClick={() => setLang(lang === "ar" ? "en" : "ar")} className="min-h-[44px] min-w-[52px] rounded-full border border-cream-100/20 px-4 font-bold transition hover:border-orange-500 hover:text-orange-300" aria-label="Language">{lang === "ar" ? "EN" : "عربي"}</button>
          <button onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-xl border border-cream-100/20 md:hidden" aria-label="Menu">{open ? "✕" : "☰"}</button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              className="absolute inset-x-3 top-[68px] flex flex-col gap-1 rounded-2xl border border-cream-100/10 bg-ink-800/97 p-3 md:hidden">
              {Object.keys(PAGES).map((k) => <NavLink key={k} k={k} cls="!py-3.5 text-lg" />)}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence mode="wait">
        <motion.main key={route + lang} initial={{ opacity: 0, y: 24, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -16, filter: "blur(6px)" }} transition={{ duration: 0.35, ease: "easeInOut" }}>
          <Page lang={lang} />
        </motion.main>
      </AnimatePresence>

      <footer className="mt-10 border-t border-cream-100/10 bg-ink-800 px-4 pb-6 pt-12 sm:px-10">
        <div className="mx-auto grid max-w-[1180px] gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div><Brand /><p className="mt-3 text-[15px] text-cream-400">{t.foot_blurb}</p></div>
          <div className="flex flex-col"><h4 className="mb-2 font-bold text-orange-300">{t.foot_links}</h4>{Object.keys(PAGES).map((k) => <a key={k} href={"#/" + k} className="py-1 text-cream-200 hover:text-green-300">{t["nav_" + k]}</a>)}</div>
          <div className="flex flex-col"><h4 className="mb-2 font-bold text-orange-300">{t.foot_contact}</h4>
            <a dir="ltr" href="tel:+201044960460" style={{unicodeBidi:"isolate"}} className="block w-full py-1 text-right text-cream-200 hover:text-green-300">{contact.phone}</a>
            <a href={"mailto:" + contact.email} className="py-1 text-cream-200 hover:text-green-300">{contact.email}</a>
            <span className="py-1 text-cream-400">{t.address_short}</span></div>
          <div><h4 className="mb-2 font-bold text-orange-300">{t.foot_social}</h4>
            <div className="flex flex-wrap gap-2.5">{SOCIALS.map(([k, u, n]) => (
              <a key={k} href={u} target="_blank" rel="noopener" aria-label={n} className="grid h-11 w-11 place-items-center rounded-xl bg-cream-100/10 transition hover:-translate-y-1 hover:bg-gradient-to-br hover:from-green-600 hover:to-orange-600">
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current"><path d={ICONS[k]} /></svg></a>))}</div></div>
        </div>
        <div className="mx-auto mt-8 flex max-w-[1180px] flex-wrap justify-between gap-3 border-t border-cream-100/10 pt-5 text-[15px]">
          <span className="font-bold text-green-300">{t.salawat}</span>
          <span className="text-cream-400">© 2026 {t.brand}</span>
        </div>
      </footer>
    </div>
  );
}
