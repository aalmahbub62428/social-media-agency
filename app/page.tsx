import { getContent } from "@/lib/content";
import Home from "@/components/Home";

export const dynamic = "force-dynamic";
export default async function Page() {
  return <Home data={await getContent()} />;
}
