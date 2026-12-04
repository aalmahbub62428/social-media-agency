"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { Content, HeroPost } from "@/lib/types";
import { compact, media } from "@/lib/utils";
import { Heart } from "./ui";

type Burst = { id: number; x: number; drift: number };

function Card({ post }: { post: HeroPost }) {
  const [liked, setLiked] = useState(false);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const like = () => {
    setLiked(true);
    const now = Date.now();
    const next = Array.from({ length: 7 }, (_, i) => ({ id: now + i, x: 10 + i * 12, drift: (i % 2 ? 1 : -1) * (12 + i * 5) }));
    setBursts((b) => [...b.slice(-14), ...next]);
  };
  return (
    <article className={`post tone-${post.color}`}>
      <div className="who"><b>{post.handle.charAt(0).toUpperCase()}</b><span>{post.handle}<small>{post.platform}</small></span></div>
      <div className="pic" onDoubleClick={like}>
        {post.image ? <img src={media(post.image)} alt="" /> : <p>{post.caption}</p>}
        {bursts.map((b, i) => (
          <motion.span key={b.id} className="float" style={{ left: `${b.x}%` }} initial={{ y: 0, opacity: 1, scale: 0.4 }}
            animate={{ y: -190, x: b.drift, opacity: 0, scale: 1.5 }} transition={{ duration: 1.1, delay: (i % 7) * 0.05, ease: "easeOut" }}
            onAnimationComplete={() => setBursts((all) => all.filter((z) => z.id !== b.id))}><Heart /></motion.span>
        ))}
      </div>
      <div className="meta">
        <motion.button whileTap={{ scale: 0.8 }} className={liked ? "on" : ""} onClick={like} aria-label={`Like post by ${post.handle}`}><Heart /> {compact(post.likes + (liked ? 1 : 0))}</motion.button>
        <span>{compact(post.comments)} comments</span>
      </div>
      {post.image && <p className="cap">{post.caption}</p>}
    </article>
  );
}

export default function Hero({ data }: { data: Content }) {
  const s = data.settings;
  const words = s.hero_words.split(",").map((w) => w.trim()).filter(Boolean);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (words.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2400);
    return () => clearInterval(t);
  }, [words.length]);

  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 80, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 80, damping: 15 });
  const posts = data.hero_posts;
  const cols = [posts.filter((_, n) => n % 2 === 0), posts.filter((_, n) => n % 2 === 1)].filter((c) => c.length);

  return (
    <section id="top" className="hero"
      onPointerMove={(e) => { if (e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5); }}>
      <div className="blob a" /><div className="blob b" />
      <div className="copy">
        <h1>
          {s.hero_title.split(" ").map((w, n) => (
            <span key={n}><span className="mask"><span className="rise" style={{ animationDelay: `${n * 0.08}s` }}>{w}</span></span>{" "}</span>
          ))}
          <span className="swap" aria-live="off">
            <AnimatePresence mode="wait" initial={false}>
              <motion.em key={i} initial={{ rotateX: -90, y: 30, opacity: 0 }} animate={{ rotateX: 0, y: 0, opacity: 1 }} exit={{ rotateX: 90, y: -30, opacity: 0 }} transition={{ duration: 0.35 }}>{words[i]}</motion.em>
            </AnimatePresence>
          </span>
        </h1>
        <p className="lead">{s.hero_subtitle}</p>
        <div className="actions">
          <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} className="btn yellow" href="#contact">{s.hero_cta}</motion.a>
          <a className="btn outline" href="#cases">{s.hero_cta2}</a>
        </div>
        <p className="proof">{s.hero_proof}</p>
      </div>
      <motion.div className="stage" style={{ rotateX: rx, rotateY: ry }}>
        <div className="feed">
          {cols.map((col, c) => (
            <div className="lane" key={c}>
              <div className={`reel${c ? " reverse" : ""}`}>
                {[...col, ...col, ...col, ...col].map((p, n) => <Card key={`${p.id}-${n}`} post={p} />)}
              </div>
            </div>
          ))}
        </div>
        <motion.div drag dragSnapToOrigin className="sticker s1" initial={{ scale: 0 }} animate={{ scale: 1, rotate: -9 }} transition={{ delay: 0.7, type: "spring" }}><Heart /> New follower</motion.div>
        <motion.div drag dragSnapToOrigin className="sticker s2" initial={{ scale: 0 }} animate={{ scale: 1, rotate: 7 }} transition={{ delay: 1.1, type: "spring" }}>“Price please?”</motion.div>
      </motion.div>
    </section>
  );
}
