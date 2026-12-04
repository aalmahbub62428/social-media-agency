import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.text();
  if (body.length > 20000) return NextResponse.json({ error: "Message is too long" }, { status: 413 });
  try {
    const res = await fetch(`${process.env.BACKEND_URL}/api/lead.php`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body, signal: AbortSignal.timeout(8000),
    });
    return NextResponse.json(await res.json(), { status: res.status });
  } catch {
    return NextResponse.json({ error: "Request was not sent. Please try again." }, { status: 502 });
  }
}
