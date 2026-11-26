import { Suspense } from "react";
import { CraveApp, type Shared } from "@/components/CraveApp";
import { extractUrl } from "@/lib/parse";

/**
 * The home screen is prerendered (instant load). When Cravebae is picked from
 * Android's share sheet, the reel arrives as ?title=&text=&url= and is read here.
 */
export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <Suspense fallback={<CraveApp />}>
      <WithShared searchParams={searchParams} />
    </Suspense>
  );
}

async function WithShared({ searchParams }: Pick<PageProps<"/">, "searchParams">) {
  const p = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
  const text = [one(p.title), one(p.text)].filter(Boolean).join("\n");
  const url = one(p.url) || extractUrl(text);
  const shared: Shared = text || url ? { url, caption: text.replace(url, "").trim() } : null;
  return <CraveApp shared={shared} />;
}
