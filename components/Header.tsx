"use client";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import type { Content } from "@/lib/types";
import { media, safeHref } from "@/lib/utils";

export default function Header({ data }: { data: Content }) {
  const s = data.settings;
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setStuck(y > 40));
  return (
    <>
      {s.demo_notice && <div className="demo">{s.demo_notice}</div>}
      {s.announcement && <div className="announce">{s.announcement} <a href="#contact">{s.announcement_cta}</a></div>}
      <header className={`header${stuck || open ? " stuck" : ""}`}>
        <a className="brand" href="#top">
          {s.logo ? <img src={media(s.logo)} alt={s.brand_name} /> : <><i />{s.brand_name}</>}
        </a>
        <nav className="links" aria-label="Main">{data.nav_links.map((l) => <a key={l.id} href={safeHref(l.href)}>{l.label}</a>)}</nav>
        <a className="btn small" href="#contact">{s.nav_cta}</a>
        <button className="burger" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}><span /><span /></button>
        <AnimatePresence>
          {open && (
            <motion.nav className="drawer" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
              {data.nav_links.map((l, i) => (
                <motion.a key={l.id} href={safeHref(l.href)} onClick={() => setOpen(false)} initial={{ x: -24, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.05 }}>{l.label}</motion.a>
              ))}
              <a className="btn" href="#contact" onClick={() => setOpen(false)}>{s.nav_cta}</a>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
