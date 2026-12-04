"use client";
import { motion } from "motion/react";
import type { Content } from "@/lib/types";
import { safeHref } from "@/lib/utils";

export default function Footer({ data }: { data: Content }) {
  const s = data.settings;
  return (
    <footer className="footer">
      <div className="cols">
        <div><p className="pitch">{s.footer_text}</p><a className="btn yellow" href="#contact">{s.footer_cta}</a></div>
        <nav aria-label="Footer">{data.nav_links.map((l) => <a key={l.id} href={safeHref(l.href)}>{l.label}</a>)}</nav>
        <nav aria-label="Social">{data.socials.map((l) => <a key={l.id} href={safeHref(l.url)} target="_blank" rel="noreferrer">{l.name}</a>)}</nav>
        <address><a href={`mailto:${s.contact_email}`}>{s.contact_email}</a><span>{s.contact_phone}</span><span>{s.contact_address}</span></address>
      </div>
      <motion.div className="wordmark" initial="hide" whileInView="show" viewport={{ once: true }} transition={{ staggerChildren: 0.05 }} aria-hidden="true" style={{ fontSize: `${Math.min(24, 150 / Math.max(4, s.brand_name.length))}vw` }}>
        {Array.from(s.brand_name).map((c, i) => <motion.span key={i} variants={{ hide: { y: "100%" }, show: { y: 0 } }} transition={{ type: "spring" }}>{c === " " ? " " : c}</motion.span>)}
      </motion.div>
      <p className="legal">© {new Date().getFullYear()} {s.brand_name}</p>
    </footer>
  );
}
