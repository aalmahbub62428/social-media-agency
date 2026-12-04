"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import type { SectionProps } from "./Home";
import { compact, media, safeHref } from "@/lib/utils";
import { Heading } from "./ui";

/** Desktop: the page scroll drives the cards sideways. Small screens and reduced motion: native swipe. */
export function Cases({ data, meta }: SectionProps) {
  const wrap = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [distance, setDistance] = useState(0);
  useEffect(() => {
    const measure = () => {
      const el = track.current; if (!el) return;
      const on = window.innerWidth > 900 && window.innerHeight > 620 && !reduce;
      setDistance(on ? Math.max(0, el.scrollWidth - el.clientWidth) : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, [reduce, data.cases.length]);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (v) => -v * distance);
  return (
    <section id={meta.key} ref={wrap} className={`cases${distance ? " pinned" : ""}`} style={distance ? { height: `calc(100vh + ${distance}px)` } : undefined}>
      <div className="view">
        <Heading meta={meta} />
        <motion.div ref={track} className="strip" style={{ x: distance ? x : 0 }}>
          {data.cases.map((c) => (
            <article key={c.id} className={`case tone-${c.color}`}>
              <div className="art">
                {c.image ? <img src={media(c.image)} alt="" /> : <div className="bars" aria-hidden="true">{[28, 42, 36, 58, 70, 96].map((h, i) => <motion.i key={i} initial={{ height: "6%" }} whileInView={{ height: `${h}%` }} transition={{ delay: i * 0.08, type: "spring" }} />)}</div>}
              </div>
              <div className="info">
                <small>{c.client}, {c.industry}</small>
                <h3><a href={safeHref(c.href)}>{c.title}</a></h3>
                <div className="metrics">
                  <p><strong>{c.metric1_value}</strong>{c.metric1_label}</p>
                  <p><strong>{c.metric2_value}</strong>{c.metric2_label}</p>
                </div>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function Steps({ data, meta }: SectionProps) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const grow = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  return (
    <section id={meta.key} className="block">
      <Heading meta={meta} center />
      <ol className="steps" ref={ref}>
        <motion.span className="spine" style={{ scaleY: grow }} />
        {data.steps.map((s, i) => (
          <motion.li key={s.id} initial={{ opacity: 0.25, x: i % 2 ? 50 : -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }}>
            <b>{i + 1}</b><div><small>{s.duration}</small><h3>{s.title}</h3><p>{s.detail}</p></div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

export function Planner({ data, meta }: SectionProps) {
  const s = data.settings;
  const min = Number(s.budget_min) || 0, max = Math.max(Number(s.budget_max) || 0, min + 1000);
  const [budget, setBudget] = useState(Math.min(max, Math.max(min, Number(s.budget_start) || min)));
  const [id, setId] = useState(data.channels[0]?.id);
  const ch = data.channels.find((c) => c.id === id) ?? data.channels[0];
  if (!ch) return null;
  const reachOf = (cost: number) => (cost > 0 ? (budget / cost) * 1000 : 0);
  const reach = reachOf(ch.cost_per_1000);
  const best = Math.max(1, ...data.channels.map((c) => reachOf(c.cost_per_1000)));
  return (
    <section id={meta.key} className="block blue">
      <Heading meta={meta} />
      <div className="planner">
        <div className="controls">
          <label htmlFor="budget">Monthly ad budget</label>
          <output>{s.currency}{budget.toLocaleString("en-IN")}</output>
          <input id="budget" type="range" min={min} max={max} step={1000} value={budget} onChange={(e) => setBudget(+e.target.value)}
            style={{ "--fill": `${((budget - min) / (max - min)) * 100}%` } as React.CSSProperties} />
          <div className="channels">
            {data.channels.map((c) => (
              <button key={c.id} aria-pressed={c.id === ch.id} onClick={() => setId(c.id)}>
                <span>{c.name}</span><i><motion.u animate={{ width: `${(reachOf(c.cost_per_1000) / best) * 100}%` }} /></i><em>{compact(reachOf(c.cost_per_1000))}</em>
              </button>
            ))}
          </div>
        </div>
        <div className="result" aria-live="polite">
          <h3>Estimate for {ch.name}</h3>
          {[["People reached", reach], ["Engagements", (reach * ch.engagement_rate) / 100], ["Link clicks", (reach * ch.click_rate) / 100]].map(([label, v]) => (
            <p key={label as string}><motion.strong key={Math.round(v as number)} initial={{ y: 8, opacity: 0.4 }} animate={{ y: 0, opacity: 1 }}>{compact(v as number)}</motion.strong>{label}</p>
          ))}
          <small>{s.planner_note}</small>
          <a className="btn" href="#contact">Get a real plan</a>
        </div>
      </div>
    </section>
  );
}

export function Duties({ data, meta }: SectionProps) {
  return (
    <section id={meta.key} className="block">
      <Heading meta={meta} />
      <div className="duties">
        <div className="duty head"><span>Stage</span><span>We handle</span><span>You keep</span></div>
        {data.duties.map((d, i) => (
          <motion.div key={d.id} className="duty" initial={{ clipPath: "inset(0 100% 0 0)" }} whileInView={{ clipPath: "inset(0 0% 0 0)" }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.1 }}>
            <h3>{d.stage}</h3><p data-label="We handle">{d.we_do}</p><p data-label="You keep">{d.you_do}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
