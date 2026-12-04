import fallback from "./fallback.json";
import type { Content } from "./types";

export async function getContent(): Promise<Content> {
  try {
    const res = await fetch(`${process.env.BACKEND_URL}/api/home.php`, { cache: "no-store", signal: AbortSignal.timeout(6000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as Content;
  } catch (err) {
    console.error("Backend unreachable, showing bundled sample content:", err);
    return fallback as unknown as Content;
  }
}
