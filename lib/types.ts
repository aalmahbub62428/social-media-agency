type Row = { id: number };
export type Tone = "pink" | "yellow" | "mint" | "blue";
export type SectionMeta = { key: string; title: string; subtitle: string };
export type HeroPost = Row & { handle: string; platform: string; caption: string; likes: number; comments: number; image: string; color: Tone };
export type Logo = Row & { name: string; image: string };
export type Stat = Row & { value: number; prefix: string; suffix: string; label: string; note: string };
export type Problem = Row & { question: string; cause: string; fix: string; service: string; proof_value: string; proof_label: string };
export type Service = Row & { title: string; category: string; summary: string; deliverables: string; icon: string; image: string; href: string };
export type CaseStudy = Row & { client: string; industry: string; title: string; metric1_value: string; metric1_label: string; metric2_value: string; metric2_label: string; image: string; color: Tone; href: string };
export type Step = Row & { title: string; detail: string; duration: string };
export type Channel = Row & { name: string; cost_per_1000: number; engagement_rate: number; click_rate: number };
export type Duty = Row & { stage: string; we_do: string; you_do: string };
export type Feature = Row & { title: string; detail: string };
export type Member = Row & { name: string; role: string; image: string; profile_url: string };
export type Testimonial = Row & { quote: string; name: string; company: string; rating: number; image: string };
export type Post = Row & { title: string; category: string; excerpt: string; image: string; href: string };
export type Faq = Row & { question: string; answer: string };

export type Content = {
  settings: Record<string, string>;
  sections: SectionMeta[];
  nav_links: (Row & { label: string; href: string })[];
  hero_posts: HeroPost[]; logos: Logo[]; stats: Stat[]; problems: Problem[]; services: Service[];
  cases: CaseStudy[]; steps: Step[]; channels: Channel[]; duties: Duty[]; features: Feature[];
  team: Member[]; testimonials: Testimonial[]; posts: Post[]; faqs: Faq[];
  budgets: (Row & { label: string })[];
  socials: (Row & { name: string; url: string })[];
};
