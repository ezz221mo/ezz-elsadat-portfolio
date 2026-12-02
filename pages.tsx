import React from "react";
import { motion } from "motion/react";
import { T } from "./i18n";
import { contact, services, skills, allProjects } from "./data";
import { BlurText, ShinyText, SpotlightCard, Marquee, Typewriter } from "./bits";
import Icon from "./icons";
import Hero3D from "./Hero3D";
import heroImg from "./ezz-photo.jpg";

const btnBase = "inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-full font-bold text-[17px] transition active:scale-95 text-center";
export const BtnPrimary = (p) => <a {...p} className={`${btnBase} grad-bg text-cream-100 shadow-[0_10px_30px_-10px_rgba(200,116,42,.6)] hover:-translate-y-1 hover:shadow-[0_16px_36px_-10px_rgba(200,116,42,.8)] ${p.className || ""}`} />;
export const BtnGhost = (p) => <a {...p} className={`${btnBase} text-cream-100 ring-[1.5px] ring-green-300/50 hover:bg-green-500/20 hover:-translate-y-1 ${p.className || ""}`} />;
const Kicker = ({ children }) => <span className="inline-block mb-3 px-4 py-1.5 rounded-full bg-gradient-to-br from-green-600/35 to-orange-600/30 text-orange-300 font-bold text-sm ring-1 ring-orange-300/25">{children}</span>;
const fade = { initial: { opacity: 0, y: 36 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.6, ease: "easeOut" as const } };
const Section = ({ children, className = "" }) => <section className={`mx-auto max-w-[1180px] px-4 sm:px-8 py-14 md:py-24 ${className}`}>{children}</section>;

function ProjectCard({ p, lang }) {
  const t = T[lang];
  const badge = p.status === "build" ? ["bg-orange-600/95 text-[#1b1208]", t.st_build] : p.status === "dev" ? ["bg-green-300/95 text-[#0f2418]", t.st_dev] : null;
  return (
    <motion.article {...fade} whileHover={{ y: -8 }} className="h-full">
      <SpotlightCard className="card-surface rounded-[22px] h-full flex flex-col hover:border-orange-300/40 transition-colors">
        <div className="relative aspect-[3/2] overflow-hidden bg-ink-700">
          <img src={p.image} alt={p.title[lang]} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
          {badge && <span className={`absolute top-3.5 start-3.5 px-3.5 py-1.5 rounded-full text-[13px] font-extrabold ${badge[0]}`}>{badge[1]}</span>}
        </div>
        <div className="relative flex flex-1 flex-col gap-2.5 p-5 sm:p-6">
          <h3 className="text-xl font-bold leading-snug">{p.title[lang]}{p.isNew && <span className="ms-2 whitespace-nowrap text-base font-extrabold text-orange-300">{t.new_tag}</span>}</h3>
          <p className="flex-1 text-[15.5px] text-cream-400">{p.desc[lang]}</p>
          {p.link
            ? <BtnPrimary href={p.link} target="_blank" rel="noopener" className="!min-h-[46px] !px-5 !text-[15px] self-start mt-2">{p.cta ? p.cta[lang] : t.btn_projects}</BtnPrimary>
            : <span className="self-start mt-2 inline-flex min-h-[46px] items-center rounded-full bg-cream-100/10 px-5 text-[15px] font-bold text-cream-400">{p.cta ? p.cta[lang] : badge ? badge[1] : ""}</span>}
        </div>
      </SpotlightCard>
    </motion.article>
  );
}

export function Home({ lang }) {
  const t = T[lang];
  const projects = allProjects();
  return (
    <>
      <section className="relative overflow-hidden">
        <Hero3D />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink-900/30 via-ink-900/55 to-ink-900/80 md:bg-gradient-to-l md:from-ink-900/75 md:via-ink-900/30 md:to-transparent" />
        <div className="relative z-10 mx-auto grid max-w-[1180px] items-center gap-8 px-4 sm:px-8 pt-8 pb-16 md:min-h-[calc(100vh-76px)] md:grid-cols-[1.15fr_.85fr] md:gap-14">
          <div className="order-2 md:order-1">
            <Kicker>{t.hero_kicker}</Kicker>
            <h1 className="text-[clamp(34px,6vw,66px)] font-black leading-[1.2]"><BlurText key={lang} text={t.hero_name} wordClass="grad-text" /></h1>
            <div className="my-3 min-h-[1.7em] text-[clamp(24px,3.6vw,38px)] font-bold text-orange-300"><Typewriter key={lang} words={t.type} /></div>
            <p className="max-w-[60ch] text-cream-200"><ShinyText>{t.hero_text}</ShinyText></p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <BtnPrimary href="#featured" onClick={(e) => { e.preventDefault(); document.getElementById("featured").scrollIntoView({ behavior: "smooth" }); }} className="max-sm:w-full">{t.btn_projects}</BtnPrimary>
              <BtnGhost href={contact.cv} download="Ezz-ElDin-ElSadat-CV.pdf" className="max-sm:w-full">{t.btn_cv} ⬇</BtnGhost>
              <BtnGhost href={contact.whatsapp} target="_blank" rel="noopener" className="max-sm:w-full">{t.btn_wa}</BtnGhost>
            </div>
            <div className="mt-9 flex flex-wrap gap-8">
              {[["2+", t.stat1], [String(projects.length), t.stat2], ["Zodex", t.stat3]].map(([b, s]) => (
                <div key={s}><b className="block text-3xl font-black">{b}</b><span className="text-sm text-cream-400">{s}</span></div>
              ))}
            </div>
          </div>
          <motion.div className="order-1 md:order-2 relative justify-self-center w-[240px]"
            initial={{ opacity: 0, scale: 0.9, rotate: -3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.9, ease: "easeOut" }}>
            <div className="absolute -inset-4 rounded-[44px] grad-bg opacity-25 blur-3xl" />
            <div className="group relative rounded-[36px] bg-gradient-to-br from-green-300/70 via-green-600/40 to-orange-500/80 p-[3px] shadow-[0_30px_80px_-30px_rgba(0,0,0,.85)] transition duration-500 hover:-translate-y-2 hover:rotate-[-1.5deg] hover:shadow-[0_40px_90px_-30px_rgba(200,116,42,.6)]">
              <div className="overflow-hidden rounded-[33px] bg-ink-800">
                <img src={heroImg} alt={t.hero_name} width="800" height="800" className="aspect-[3/4] w-full object-cover object-center transition duration-700 ease-out group-hover:scale-[1.05]" style={{ filter: "contrast(1.04) saturate(1.05)" }} />
              </div>
            </div>
            <motion.span animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute top-[8%] -end-[4%] rounded-2xl bg-ink-800/90 px-4 py-2 text-sm font-bold text-green-300 ring-1 ring-cream-100/15 backdrop-blur">React · TypeScript</motion.span>
            <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 4.5 }} className="absolute bottom-[10%] -start-[4%] rounded-2xl bg-ink-800/90 px-4 py-2 text-sm font-bold text-orange-300 ring-1 ring-cream-100/15 backdrop-blur">AI · Product</motion.span>
          </motion.div>
        </div>
      </section>

      <div className="py-4"><Marquee items={skills} /></div>

      <Section className="scroll-mt-20" >
        <div id="featured" className="scroll-mt-24">
          <motion.div {...fade}>
            <Kicker>{t.featured}</Kicker>
            <h2 className="text-[clamp(28px,4vw,42px)] font-extrabold leading-tight">{t.featured}</h2>
            <p className="mt-2 text-cream-400">{t.featured_sub}</p>
          </motion.div>
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => <ProjectCard key={p.id} p={p} lang={lang} />)}
          </div>
          <div className="mt-11 flex justify-center">
            <BtnPrimary href={contact.githubProjects} target="_blank" rel="noopener" className="max-sm:w-full">{t.more} ↗</BtnPrimary>
          </div>
        </div>
      </Section>
    </>
  );
}

export function Services({ lang }) {
  const t = T[lang];
  return (
    <Section>
      <motion.div {...fade}><Kicker>{t.services_k}</Kicker>
        <h2 className="text-[clamp(28px,4vw,42px)] font-extrabold">{t.services_t}</h2>
        <p className="mt-2 max-w-[60ch] text-cream-400">{t.services_sub}</p></motion.div>
      <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <motion.div key={i} {...fade} transition={{ duration: 0.6, delay: i * 0.06 }} whileHover={{ y: -8 }}>
            <SpotlightCard className="card-surface h-full rounded-[22px] p-7 hover:border-orange-300/40 transition-colors">
              <div className="relative">
                <div className="mb-3 grid h-14 w-14 place-items-center rounded-2xl grad-bg text-cream-100"><Icon name={s.icon} size={28} /></div>
                <h3 className="text-xl font-bold">{s.title[lang]}</h3>
                <p className="mt-2 text-cream-400">{s.desc[lang]}</p>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
      <div className="mt-11 flex justify-center"><BtnPrimary href="#/contact" className="max-sm:w-full">{t.nav_contact}</BtnPrimary></div>
    </Section>
  );
}

export function About({ lang }) {
  const t = T[lang];
  const TL = ({ b, p }) => <div className="border-s-[3px] border-orange-600 ps-5"><b>{b}</b><p className="text-[15.5px] text-cream-400">{p}</p></div>;
  return (
    <Section>
      <motion.div {...fade}><Kicker>{t.about_k}</Kicker><h2 className="text-[clamp(28px,4vw,42px)] font-extrabold">{t.about_t}</h2></motion.div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <motion.div {...fade} className="card-surface rounded-[22px] p-7 space-y-4">
          <p>{t.about_p1}</p><p>{t.about_p2}</p><p>{t.about_p3}</p>
          <BtnPrimary href={contact.cv} download="Ezz-ElDin-ElSadat-CV.pdf" className="!min-h-[46px] !px-5 !text-[15px] mt-2">{t.btn_cv} ⬇</BtnPrimary>
        </motion.div>
        <motion.div {...fade} className="card-surface rounded-[22px] p-7">
          <h3 className="text-xl font-bold">{t.skills}</h3>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {skills.map((s, i) => <span key={s} className={`rounded-full border px-4 py-1.5 text-[15px] font-semibold ${i % 3 === 2 ? "bg-orange-600/15 border-orange-300/30" : "bg-green-600/20 border-green-300/30"}`}>{s}</span>)}
          </div>
          <h3 className="mt-7 text-xl font-bold">{t.exp}</h3>
          <div className="mt-3 space-y-4"><TL b={t.exp1} p={t.exp1d} /><TL b={t.exp2} p={t.exp2d} /></div>
          <h3 className="mt-7 text-xl font-bold">{t.edu}</h3>
          <div className="mt-3"><TL b={t.edu1} p={t.edu1d} /></div>
          <p className="mt-6 text-cream-400">{t.lang}</p>
        </motion.div>
      </div>
    </Section>
  );
}

export function Contact({ lang }) {
  const t = T[lang];
  const Row = ({ icon, label, children }) => (
    <div className="flex items-start gap-3.5 border-b border-cream-100/10 py-4 last:border-0">
      <div className="grid h-11 w-11 flex-none place-items-center rounded-2xl grad-bg">{icon}</div>
      <div><b className="block">{label}</b><span className="text-cream-400">{children}</span></div>
    </div>
  );
  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    window.open(contact.whatsapp + "?text=" + encodeURIComponent(`${f.get("name")}: ${f.get("msg")}`), "_blank");
  };
  const inp = "w-full min-h-[52px] rounded-2xl border border-cream-100/15 bg-ink-800 px-4 py-3 text-cream-100 outline-none focus:ring-2 focus:ring-orange-600";
  return (
    <Section>
      <motion.div {...fade}><Kicker>{t.contact_k}</Kicker><h2 className="text-[clamp(28px,4vw,42px)] font-extrabold">{t.contact_t}</h2><p className="mt-2 text-cream-400">{t.contact_sub}</p></motion.div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <motion.div {...fade} className="card-surface rounded-[22px] p-7">
          <Row icon={<Icon name="pin" />} label={t.address}>{t.address_v}</Row>
          <Row icon={<Icon name="phone" />} label={t.phone}><a dir="ltr" href="tel:+201044960460" style={{unicodeBidi:"isolate"}} className="hover:text-orange-300">{contact.phone}</a></Row>
          <Row icon={<Icon name="mail" />} label={t.email}><a href={"mailto:" + contact.email} className="hover:text-orange-300">{contact.email}</a></Row>
          <BtnPrimary href={contact.whatsapp} target="_blank" rel="noopener" className="!min-h-[46px] !px-5 !text-[15px] mt-3">{t.btn_wa}</BtnPrimary>
        </motion.div>
        <motion.form {...fade} onSubmit={send} className="card-surface grid gap-3.5 rounded-[22px] p-7">
          <input name="name" required placeholder={t.f_name} className={inp} />
          <textarea name="msg" required placeholder={t.f_msg} className={inp + " min-h-[140px] resize-y"} />
          <button type="submit" className={`${btnBase} grad-bg text-cream-100 hover:-translate-y-1`}>{t.f_send}</button>
          <small className="text-cream-400">{t.f_note}</small>
        </motion.form>
      </div>
    </Section>
  );
}
