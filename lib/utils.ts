const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL ?? "";
export const media = (p: string) => (!p ? "" : /^https?:\/\//.test(p) ? p : `${BACKEND}/${p}`);
/** Admin-entered links: allow only web, mail, phone, anchor and site paths. */
export const safeHref = (h: string) => (/^(https?:\/\/|mailto:|tel:|#|\/(?!\/))/i.test(h) ? h : "#");
export const compact = (n: number) => new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);
export const lines = (s: string) => s.split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
