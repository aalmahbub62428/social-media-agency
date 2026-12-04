"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "motion/react";
import type { SectionProps } from "./Home";
import type { Stat } from "@/lib/types";
import { media, safeHref, lines } from "@/lib/utils";
import { Heading, Icon } from "./ui";

export function Logos({ data, meta }: SectionProps) {
  const set = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {data.logos.map((l) => <li key={l.id}>{l.image ? <img src={media(l.image)} alt={l.name} /> : l.name}<i /></li>)}
    </ul>
  );
  return (
    <section id={meta.key} className="logos">
      <h2>{meta.title}</h2>
      <div className="marquee"><div className="track">{set(false)}{set(true)}{set(true)}{set(true)}</div></div>
    </section>
  );
}

function Count({ s }: { s: Stat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const dec = Number.isInteger(s.value) ? 0 : 1;
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const c = animate(0, s.value, { duration: reduce ? 0 : 1.8, ease: "easeOut", onUpdate: setN });
    return () => c.stop();
  }, [seen, s.value, reduce]);
  return <span ref={ref}>{s.prefix}{n.toFixed(dec)}{s.suffix}</span>;
}

export function Stats({ data, meta }: SectionProps) {
  return (
    <section id={meta.key} className="block">
      <Heading meta={meta} />
      <div className="stats">
        {data.stats.map((s) => (
          <motion.div key={s.id} className="stat" whileHover={{ y: -8 }}>
            <strong><Count s={s} /></strong><b>{s.label}</b><span>{s.note}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function Problems({ data, meta }: SectionProps) {
  const [i, setI] = useState(0);
  const p = data.problems[i] ?? data.problems[0];
  if (!p) return null;
  return (
    <section id={meta.key} className="block dark">
      <Heading meta={meta} />
      <div className="problems">
        <div className="questions" role="tablist">
          {data.problems.map((q, n) => (
            <button key={q.id} role="tab" aria-selected={n === i} onClick={() => setI(n)}>
              {n === i && <motion.span layoutId="pick" className="pick" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span>{q.question}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={p.id} className="answer" role="tabpanel" initial={{ opacity: 0, x: 40, rotate: 2 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
            <h3>{p.question}</h3>
            <dl><dt>Usual cause</dt><dd>{p.cause}</dd><dt>How we fix it</dt><dd>{p.fix}</dd></dl>
            <div className="proofbox"><strong>{p.proof_value}</strong><span>{p.proof_label}</span></div>
            <a className="btn" href="#contact">Fix this with {p.service}</a>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export function Services({ data, meta }: SectionProps) {
  const cats = ["All", ...Array.from(new Set(data.services.map((s) => s.category)))];
  const [cat, setCat] = useState("All");
  const list = data.services.filter((s) => cat === "All" || s.category === cat);
  return (
    <section id={meta.key} className="block">
      <Heading meta={meta} />
      <div className="filters">
        {cats.map((c) => (
          <button key={c} aria-pressed={c === cat} onClick={() => setCat(c)}>
            {c === cat && <motion.span layoutId="filter" className="pick" />}<span>{c}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="services">
        <AnimatePresence mode="popLayout">
          {list.map((s) => (
            <motion.article layout key={s.id} className="service" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }}
              onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`); }}>
              {s.image ? <img src={media(s.image)} alt="" /> : <div className="ico"><Icon name={s.icon} /></div>}
              <h3>{s.title}</h3><p>{s.summary}</p>
              <ul>{lines(s.deliverables).map((d) => <li key={d}>{d}</li>)}</ul>
              <a href={safeHref(s.href)}>Ask about {s.title.toLowerCase()}</a>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
