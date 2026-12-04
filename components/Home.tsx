"use client";
import type { CSSProperties, ComponentType } from "react";
import { MotionConfig, motion, useScroll } from "motion/react";
import type { Content, SectionMeta } from "@/lib/types";
import Header from "./Header";
import Hero from "./Hero";
import Footer from "./Footer";
import ContactForm from "./ContactForm";
import { Logos, Stats, Problems, Services } from "./SectionsA";
import { Cases, Steps, Planner, Duties } from "./SectionsB";
import { Features, Team, Testimonials, Posts, Faqs } from "./SectionsC";

export type SectionProps = { data: Content; meta: SectionMeta };
const registry: Record<string, ComponentType<SectionProps>> = {
  logos: Logos, stats: Stats, problems: Problems, services: Services, cases: Cases, steps: Steps,
  channels: Planner, duties: Duties, features: Features, team: Team, testimonials: Testimonials,
  posts: Posts, faqs: Faqs, contact: ContactForm,
};

export default function Home({ data }: { data: Content }) {
  const s = data.settings;
  const { scrollYProgress } = useScroll();
  const theme = { "--primary": s.color_primary, "--ink": s.color_ink, "--pink": s.color_pink, "--yellow": s.color_yellow, "--mint": s.color_mint } as CSSProperties;
  return (
    <MotionConfig reducedMotion="user">
      <div style={theme} className="site">
        <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
        <Header data={data} />
        <main>
          <Hero data={data} />
          {data.sections.map((m) => {
            const C = registry[m.key];
            return C ? <C key={m.key} data={data} meta={m} /> : null;
          })}
        </main>
        <Footer data={data} />
      </div>
    </MotionConfig>
  );
}
