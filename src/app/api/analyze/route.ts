import { analyzeReel } from "@/lib/analyze";

const MAX = 5000;

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Send JSON with url and caption." }, { status: 400 });
  }
  const { url = "", caption = "" } = (body ?? {}) as { url?: unknown; caption?: unknown };
  if (typeof url !== "string" || typeof caption !== "string") {
    return Response.json({ error: "url and caption must be text." }, { status: 400 });
  }
  if (!url.trim() && !caption.trim()) {
    return Response.json({ error: "Paste a reel link or its caption first." }, { status: 400 });
  }
  const analysis = await analyzeReel({ url: url.slice(0, 500), caption: caption.slice(0, MAX) });
  return Response.json(analysis);
}
