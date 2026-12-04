"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { SectionProps } from "./Home";
import type { Testimonial } from "@/lib/types";
import { media, safeHref } from "@/lib/utils";
import { Heading } from "./ui";

const tones = ["blue", "pink", "yellow", "mint"];

export function Features({ data, meta }: SectionProps) {
  return (
    <section id={meta.key} className="block soft">
      <Heading meta={meta} />
      <div className="bento">
        {data.features.map((f, i) => (
          <motion.article key={f.id} className={`tile t${i % 6} tone-${tones[i % 4]}`} whileHover={{ rotate: i % 2 ? 1.2 : -1.2, scale: 1.02 }}
            initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", delay: (i % 3) * 0.08 }}>
            <h3>{f.title}</h3><p>{f.detail}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export function Team({ data, meta }: SectionProps) {
  return (
    <section id={meta.key} className="block">
      <Heading meta={meta} />
      <div className="team">
        {data.team.map((m, i) => {
          const inner = <>
            <div className={`face tone-${tones[i % 4]}`}>{m.image ? <img src={media(m.image)} alt={m.name} /> : <span aria-hidden="true">{m.name.charAt(0)}</span>}</div>
            <h3>{m.name}</h3><p>{m.role}</p>
          </>;
          return <motion.div key={m.id} whileHover={{ y: -10 }} className="member">{m.profile_url ? <a href={safeHref(m.profile_url)}>{inner}</a> : inner}</motion.div>;
        })}
      </div>
    </section>
  );
}

const Review = ({ t }: { t: Testimonial }) => (
  <figure className="review">
    <div className="stars" aria-label={`${t.rating} out of 5`}>{"★".repeat(Math.max(0, Math.min(5, Math.round(t.rating))))}</div>
    <blockquote>{t.quote}</blockquote>
    <figcaption>{t.image && <img src={media(t.image)} alt="" />}<span><b>{t.name}</b>{t.company}</span></figcaption>
  </figure>
);

export function Testimonials({ data, meta }: SectionProps) {
  return (
    <section id={meta.key} className="block dark reviews">
      <Heading meta={meta} center />
      <div className="marquee"><div className="track slow">
        {[0, 1, 2, 3].map((n) => <div className="set" key={n} aria-hidden={n > 0 || undefined}>{data.testimonials.map((t) => <Review key={t.id} t={t} />)}</div>)}
      </div></div>
    </section>
  );
}

export function Posts({ data, meta }: SectionProps) {
  return (
    <section id={meta.key} className="block">
      <Heading meta={meta} />
      <div className="posts">
        {data.posts.map((p, i) => (
          <a key={p.id} href={safeHref(p.href)} className="article">
            <div className={`cover tone-${tones[(i + 1) % 4]}`}>{p.image ? <img src={media(p.image)} alt="" /> : <span aria-hidden="true">{p.category}</span>}</div>
            <small>{p.category}</small><h3>{p.title}</h3><p>{p.excerpt}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

export function Faqs({ data, meta }: SectionProps) {
  const [open, setOpen] = useState<number | null>(data.faqs[0]?.id ?? null);
  return (
    <section id={meta.key} className="block soft faqs">
      <Heading meta={meta} />
      <div>
        {data.faqs.map((f) => {
          const on = open === f.id;
          return (
            <div key={f.id} className={`faq${on ? " on" : ""}`}>
              <button aria-expanded={on} onClick={() => setOpen(on ? null : f.id)}>{f.question}<motion.i animate={{ rotate: on ? 45 : 0 }}>+</motion.i></button>
              <AnimatePresence initial={false}>
                {on && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}><p>{f.answer}</p></motion.div>}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
