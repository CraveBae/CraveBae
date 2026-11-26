"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ClipboardPaste,
  ImagePlus,
  Link2,
  MapPin,
  Navigation,
  Pencil,
  RotateCcw,
  Share2,
  Sparkles,
  X,
} from "lucide-react";
import { extractUrl } from "@/lib/parse";
import { mapsLink, swiggyLink, zomatoLink } from "@/lib/links";
import type { Analysis } from "@/lib/types";
import { Logo } from "./Logo";

type Stage = "idle" | "scanning" | "result";

const SAMPLES = [
  {
    label: "Telugu",
    url: "https://www.instagram.com/reel/sample-kaja/",
    caption: "కాకినాడ లో ఈ కాజా తిన్నారా? 🤤 అసలు మిస్ అవ్వకండి\n📍 Sri Ganesh Sweets, Main Road, Kakinada\n#kakinada #kaja #foodie",
  },
  {
    label: "Tenglish",
    url: "https://www.instagram.com/reel/sample-mandi/",
    caption: "Vizag lo best mandi ekkada ante idhe bro 🔥 portion chala ekkuva\n@arabian_mandi_house\nMVP Colony\n#vizagfoodie #mandi",
  },
  {
    label: "Hindi",
    url: "https://www.instagram.com/reel/sample-biryani/",
    caption: "Rajahmundry ka sabse tasty बिरयानी 😍 Pushkar Ghat ke paas\nLocation: Godavari Biryani Point\n#rajahmundry #biryani",
  },
];

const SCAN_LINES = [
  "Reading the caption…",
  "Decoding Tenglish…",
  "Looking for the 📍…",
  "Checking the gullies…",
  "Almost got it…",
];

const ease = [0.22, 1, 0.36, 1] as const;

export type Shared = { url: string; caption: string } | null;

export function CraveApp({ shared = null }: { shared?: Shared }) {
  const [stage, setStage] = useState<Stage>(shared ? "scanning" : "idle");
  const [url, setUrl] = useState(shared?.url ?? "");
  const [caption, setCaption] = useState(shared?.caption ?? "");
  const [showCaption, setShowCaption] = useState(Boolean(shared?.caption));
  const [error, setError] = useState("");
  const [result, setResult] = useState<Analysis | null>(null);
  const [shake, setShake] = useState(0);
  const sharedOnce = useRef(false);

  const run = useCallback(async (u: string, c: string) => {
    if (!u.trim() && !c.trim()) {
      setError("Paste a reel link or its caption first");
      setShake((s) => s + 1);
      return;
    }
    setError("");
    setStage("scanning");
    try {
      const [res] = await Promise.all([
        fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: u, caption: c }),
        }),
        // A short beat so the scan feels intentional, not a flicker.
        new Promise((r) => setTimeout(r, 1400)),
      ]);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setResult(data as Analysis);
      setStage("result");
    } catch (e) {
      setStage("idle");
      setError(e instanceof Error && e.message !== "Failed to fetch" ? e.message : "Couldn't reach Cravebae. Check your internet and try again.");
      setShake((s) => s + 1);
    }
  }, []);

  // Android share sheet → /?text=…&url=… → the page passes it in and we go straight to scanning.
  useEffect(() => {
    if (sharedOnce.current || !shared) return;
    sharedOnce.current = true;
    window.history.replaceState(null, "", "/");
    run(shared.url, shared.caption);
  }, [run, shared]);

  async function pasteFromClipboard() {
    try {
      const text = await navigator.clipboard.readText();
      const found = extractUrl(text);
      if (found) {
        setUrl(found);
        const rest = text.replace(found, "").trim();
        if (rest) {
          setCaption(rest);
          setShowCaption(true);
        }
      } else if (text.trim()) {
        setCaption(text.trim());
        setShowCaption(true);
      }
      setError("");
    } catch {
      setError("Your browser blocked paste. Long-press the box and paste instead.");
    }
  }

  function reset() {
    setStage("idle");
    setResult(null);
    setUrl("");
    setCaption("");
    setShowCaption(false);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pb-10 pt-[max(env(safe-area-inset-top),1.25rem)]">
      <header className="flex items-center justify-between py-2">
        <button onClick={reset} className="flex items-center gap-2" aria-label="Cravebae home">
          <Logo className="h-8 w-8" />
          <span className="font-display text-xl font-extrabold tracking-tight">Cravebae</span>
        </button>
        <span className="rounded-full border border-line px-3 py-1 text-[11px] font-medium text-muted">
          Vizag · Kakinada · RJY
        </span>
      </header>

      <AnimatePresence mode="wait">
        {stage === "idle" && (
          <motion.section
            key="idle"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease }}
            className="flex flex-1 flex-col"
          >
            <div className="pb-7 pt-10">
              <motion.h1
                className="font-display text-[44px] font-extrabold leading-[0.95] tracking-tight"
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.12 } } }}
              >
                {["Saw it.", "Craved it."].map((w) => (
                  <motion.span
                    key={w}
                    className="block"
                    variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}
                  >
                    {w}
                  </motion.span>
                ))}
                <motion.span
                  className="text-glow block"
                  variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}
                >
                  Found it.
                </motion.span>
              </motion.h1>
              <p className="mt-4 max-w-[30ch] text-[15px] leading-relaxed text-muted">
                Paste a food reel. We&apos;ll find the dish and the spot, then take you there.
              </p>
            </div>

            <motion.form
              key={shake}
              animate={shake ? { x: [0, -8, 8, -5, 5, 0] } : undefined}
              transition={{ duration: 0.4 }}
              onSubmit={(e) => {
                e.preventDefault();
                run(url, caption);
              }}
              className="card rounded-3xl p-3"
            >
              <div className="flex items-center gap-2 rounded-2xl bg-surface-2/80 px-3 py-1.5 ring-1 ring-line focus-within:ring-saffron/60">
                <Link2 className="h-4 w-4 shrink-0 text-muted" />
                <input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  inputMode="url"
                  placeholder="Paste reel link"
                  aria-label="Reel link"
                  className="h-11 w-full bg-transparent text-[15px] outline-none placeholder:text-muted/70"
                />
                {url ? (
                  <button type="button" onClick={() => setUrl("")} aria-label="Clear link" className="rounded-full p-1.5 text-muted hover:text-cream">
                    <X className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={pasteFromClipboard}
                    className="flex shrink-0 items-center gap-1.5 rounded-xl bg-cream/10 px-3 py-2 text-xs font-semibold active:scale-95"
                  >
                    <ClipboardPaste className="h-3.5 w-3.5" /> Paste
                  </button>
                )}
              </div>

              <AnimatePresence initial={false}>
                {showCaption ? (
                  <motion.div
                    key="cap"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease }}
                    className="overflow-hidden"
                  >
                    <textarea
                      value={caption}
                      onChange={(e) => setCaption(e.target.value)}
                      rows={4}
                      autoFocus={!caption}
                      placeholder={"Paste the reel's caption here.\nTelugu, Tenglish, Hindi, all good."}
                      aria-label="Reel caption"
                      className="mt-2 w-full resize-none rounded-2xl bg-surface-2/80 px-4 py-3 text-[15px] leading-relaxed outline-none ring-1 ring-line placeholder:text-muted/70 focus:ring-saffron/60"
                    />
                  </motion.div>
                ) : (
                  <motion.button
                    key="addcap"
                    type="button"
                    onClick={() => setShowCaption(true)}
                    exit={{ opacity: 0 }}
                    className="mt-2 flex w-full items-center justify-between rounded-2xl border border-dashed border-line px-4 py-3 text-left text-sm text-muted active:scale-[0.99]"
                  >
                    <span>
                      <span className="font-semibold text-cream">+ Add the caption</span> · way better results
                    </span>
                    <Sparkles className="h-4 w-4 text-saffron" />
                  </motion.button>
                )}
              </AnimatePresence>

              <div className="mt-2 flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs text-muted/80">
                <ImagePlus className="h-4 w-4" />
                Screenshot reading with AI · coming soon
              </div>

              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="alert"
                    className="px-2 pb-2 text-sm font-medium text-chili"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              <motion.button
                type="submit"
                whileTap={{ scale: 0.97 }}
                className="btn-fire flex h-14 w-full items-center justify-center gap-2 rounded-2xl font-display text-lg font-bold text-[#1a0d06]"
              >
                Find the spot <ArrowRight className="h-5 w-5" />
              </motion.button>
            </motion.form>

            <div className="mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted">Try a sample reel</p>
              <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
                {SAMPLES.map((s, i) => (
                  <motion.button
                    key={s.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.08, ease }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setUrl(s.url);
                      setCaption(s.caption);
                      setShowCaption(true);
                      run(s.url, s.caption);
                    }}
                    className="card w-44 shrink-0 rounded-2xl p-3 text-left"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-saffron">{s.label}</span>
                    <span className="mt-1 line-clamp-2 block text-[13px] leading-snug text-cream/90">{s.caption.split("\n")[0]}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            <ol className="mt-auto grid grid-cols-3 gap-2 pt-10 text-center text-[11px] text-muted">
              {[
                ["1", "Share or paste a reel"],
                ["2", "We find dish + spot"],
                ["3", "Go, or order in"],
              ].map(([n, t]) => (
                <li key={n} className="flex flex-col items-center gap-1.5">
                  <span className="grid h-7 w-7 place-items-center rounded-full border border-line font-display text-xs font-bold text-cream">{n}</span>
                  {t}
                </li>
              ))}
            </ol>
          </motion.section>
        )}

        {stage === "scanning" && <Scanning key="scan" />}

        {stage === "result" && result && <Result key="result" initial={result} onReset={reset} />}
      </AnimatePresence>
    </main>
  );
}

function Scanning() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % SCAN_LINES.length), 650);
    return () => clearInterval(t);
  }, []);
  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: "blur(8px)" }}
      transition={{ duration: 0.4, ease }}
      className="flex flex-1 flex-col items-center justify-center gap-8 py-20"
      aria-live="polite"
    >
      <div className="relative grid h-40 w-40 place-items-center">
        {[0, 1, 2].map((r) => (
          <motion.span
            key={r}
            className="absolute inset-0 rounded-full border border-saffron/40"
            initial={{ scale: 0.4, opacity: 0.9 }}
            animate={{ scale: 1.4, opacity: 0 }}
            transition={{ duration: 2.1, repeat: Infinity, delay: r * 0.7, ease: "easeOut" }}
          />
        ))}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          className="btn-fire grid h-20 w-20 place-items-center rounded-[28px]"
        >
          <MapPin className="h-9 w-9 text-[#1a0d06]" strokeWidth={2.5} />
        </motion.div>
      </div>
      <div className="h-7 overflow-hidden text-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="font-display text-lg font-semibold"
          >
            {SCAN_LINES[i]}
          </motion.p>
        </AnimatePresence>
      </div>
      <div className="h-1 w-40 overflow-hidden rounded-full bg-cream/10">
        <div className="shimmer h-full w-full" />
      </div>
    </motion.section>
  );
}

const CONF = {
  high: { label: "Pretty sure", cls: "bg-mint/15 text-mint ring-mint/30" },
  medium: { label: "Good guess", cls: "bg-saffron/15 text-saffron ring-saffron/30" },
  low: { label: "Not sure yet", cls: "bg-chili/15 text-chili ring-chili/30" },
} as const;

function Result({ initial, onReset }: { initial: Analysis; onReset: () => void }) {
  const [a, setA] = useState(initial);
  const empty = !initial.dish && !initial.spot && !initial.city;
  const [editing, setEditing] = useState(empty);
  const [toast, setToast] = useState("");
  const conf = CONF[a.confidence];
  const canGo = Boolean(a.spot || a.dish || a.city);

  function set<K extends "dish" | "spot" | "area" | "city">(k: K, v: string) {
    setA((p) => ({ ...p, [k]: v }));
  }

  async function share() {
    const text = `${a.dish || "Found a spot"}${a.spot ? ` at ${a.spot}` : ""}${a.city ? `, ${a.city}` : ""} 🤤`;
    const link = mapsLink(a);
    try {
      if (navigator.share) await navigator.share({ title: "Cravebae", text, url: link });
      else {
        await navigator.clipboard.writeText(`${text}\n${link}`);
        setToast("Copied. Send it to your food gang");
        setTimeout(() => setToast(""), 2200);
      }
    } catch {
      /* user closed the share sheet */
    }
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.55, ease }}
      className="flex flex-1 flex-col pt-6"
    >
      <div className="card relative overflow-hidden rounded-[28px] p-5">
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-chili/25 blur-3xl" />

        <div className="relative flex items-center justify-between">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${conf.cls}`}>{empty ? "Couldn't crack this one" : conf.label}</span>
          {!empty && (
            <button
              onClick={() => setEditing((e) => !e)}
              className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-muted hover:text-cream"
            >
              <Pencil className="h-3.5 w-3.5" /> {editing ? "Done" : "Fix it"}
            </button>
          )}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {editing ? (
            <motion.div
              key="edit"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative mt-4 grid gap-2"
            >
              {empty && (
                <p className="mb-1 text-sm leading-relaxed text-muted">
                  The caption didn&apos;t name the dish or the spot. Tell us what you saw and we&apos;ll still get you there.
                </p>
              )}
              <Field label="Dish" value={a.dish} onChange={(v) => set("dish", v)} placeholder="e.g. Mandi" />
              <Field label="Spot" value={a.spot} onChange={(v) => set("spot", v)} placeholder="Shop or restaurant name" />
              <div className="grid grid-cols-2 gap-2">
                <Field label="Area" value={a.area} onChange={(v) => set("area", v)} placeholder="MVP Colony" />
                <Field label="City" value={a.city} onChange={(v) => set("city", v)} placeholder="Vizag" />
              </div>
            </motion.div>
          ) : (
            <motion.div key="view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative mt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">The crave</p>
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, ease }}
                className="font-display text-[40px] font-extrabold leading-none tracking-tight"
              >
                {a.dish || <span className="text-muted">Some good food</span>}
              </motion.h2>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, ease }}
                className="mt-5 flex items-start gap-3"
              >
                <span className="btn-fire grid h-10 w-10 shrink-0 place-items-center rounded-2xl">
                  <MapPin className="h-5 w-5 text-[#1a0d06]" strokeWidth={2.5} />
                </span>
                <div>
                  <p className="font-display text-xl font-bold leading-tight">{a.spot || <span className="text-muted">Spot not named</span>}</p>
                  <p className="text-sm text-muted">{[a.area, a.city].filter(Boolean).join(", ") || "Location unknown"}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {a.reasons.length > 0 && !editing && (
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="relative mt-5 space-y-1.5 border-t border-line pt-4"
          >
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">Why we think so</p>
            {a.reasons.map((r) => (
              <li key={r} className="flex gap-2 text-[13px] leading-snug text-cream/80">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" /> {r}
              </li>
            ))}
          </motion.ul>
        )}
      </div>

      <motion.div
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.35 } } }}
        className="mt-4 grid gap-2"
      >
        <Action href={canGo ? mapsLink(a) : undefined} className="btn-fire text-[#1a0d06]" icon={<Navigation className="h-5 w-5" />}>
          Take me there
          <span className="text-xs font-semibold opacity-70">Google Maps</span>
        </Action>
        <div className="grid grid-cols-2 gap-2">
          <Action href={canGo ? zomatoLink(a) : undefined} className="bg-zomato text-white">
            Zomato
          </Action>
          <Action href={canGo ? swiggyLink(a) : undefined} className="bg-swiggy text-[#1a0d06]">
            Swiggy
          </Action>
        </div>
        {!canGo && <p className="text-center text-xs text-muted">Add a dish, spot or city to unlock these</p>}
      </motion.div>

      <div className="mt-6 flex items-center justify-center gap-2">
        <button onClick={share} className="flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm font-semibold active:scale-95">
          <Share2 className="h-4 w-4" /> Share
        </button>
        <button onClick={onReset} className="flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm font-semibold active:scale-95">
          <RotateCcw className="h-4 w-4" /> Another reel
        </button>
      </div>

      <p className="mt-auto pt-8 text-center text-[11px] leading-relaxed text-muted/70">
        Free mode reads the caption only. AI that reads screenshots and Telugu audio is coming.
      </p>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed inset-x-0 bottom-[max(env(safe-area-inset-bottom),1.5rem)] z-50 mx-auto w-fit rounded-full bg-cream px-4 py-2 text-sm font-semibold text-[#1a0d06] shadow-2xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

function Field({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <label className="block rounded-2xl bg-surface-2/80 px-4 py-2 ring-1 ring-line focus-within:ring-saffron/60">
      <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-8 w-full bg-transparent text-[15px] font-medium outline-none placeholder:text-muted/50"
      />
    </label>
  );
}

function Action({ href, className, icon, children }: { href?: string; className: string; icon?: React.ReactNode; children: React.ReactNode }) {
  const variants = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { ease } } };
  const base = `flex h-14 items-center justify-center gap-2 rounded-2xl font-display text-base font-bold ${className}`;
  if (!href)
    return (
      <motion.span
        variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 0.3, y: 0, transition: { ease } } }}
        aria-disabled
        className={`${base} cursor-not-allowed grayscale`}
      >
        {icon}
        {children}
      </motion.span>
    );
  return (
    <motion.a variants={variants} whileTap={{ scale: 0.97 }} href={href} target="_blank" rel="noopener noreferrer" className={base}>
      {icon}
      {children}
    </motion.a>
  );
}

