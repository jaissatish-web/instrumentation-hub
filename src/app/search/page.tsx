"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { learnSearchItems, pageSearchItems, toolSearchItems, type SearchItem } from "@/data/search-index";

const popular = ["4-20 mA", "calibration", "DP flow", "pressure gauge", "PID", "loop check"];

const subscribe = () => () => {};
const urlQuery = () => new URLSearchParams(window.location.search).get("q") ?? "";
const serverQuery = () => "";

export default function SearchPage() {
  const fromUrl = useSyncExternalStore(subscribe, urlQuery, serverQuery);
  const [typed, setTyped] = useState<string | null>(null);
  const query = typed ?? fromUrl;
  const setQuery = (v: string) => setTyped(v);

  const all: SearchItem[] = useMemo(
    () => [
      ...toolSearchItems,
      ...learnSearchItems,
      ...blogPosts.map((p) => ({
        title: p.title,
        desc: p.description,
        href: `/blog/${p.slug}`,
        type: "Blog" as const,
        keywords: `${p.title} ${p.description} ${p.category}`.toLowerCase(),
      })),
      ...pageSearchItems,
    ],
    []
  );

  const q = query.trim().toLowerCase();
  const results = q ? all.filter((i) => i.keywords.includes(q) || i.title.toLowerCase().includes(q)) : all;
  const groups = (["Tool", "Learn", "Blog", "Page"] as const)
    .map((type) => ({ type, items: results.filter((i) => i.type === type) }))
    .filter((g) => g.items.length > 0);

  return (
    <div className="page-enter mx-auto max-w-3xl px-4 py-10">
      <p className="text-[11px] font-bold uppercase tracking-[.14em] text-[var(--color-accent-cyan)]" style={{ fontFamily: "var(--font-mono)" }}>
        Search everything
      </p>
      <h1 className="mt-2 text-4xl font-black text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
        Find a tool or topic
      </h1>
      <p className="mt-3 text-base leading-relaxed text-[var(--color-text-secondary)]">
        Search 26 tools, 10 knowledge articles and 11 blog posts. One search, real pages only.
      </p>

      <label className="mt-6 block">
        <span className="sr-only">Search tools and articles</span>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          type="search"
          inputMode="search"
          autoFocus
          placeholder="⌕  Try: 4-20 mA, calibration, PG, PID…"
          className="min-h-[56px] w-full rounded-2xl border border-[var(--color-border-light)] bg-[var(--color-bg-card)] px-5 text-base text-[var(--color-text-primary)] outline-none placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent-cyan)]"
        />
      </label>

      <div className="mt-4 flex flex-wrap gap-2">
        {popular.map((p) => (
          <button
            key={p}
            onClick={() => setQuery(p)}
            className="min-h-[44px] rounded-full border border-[var(--color-border-light)] px-4 text-sm font-bold text-[var(--color-text-secondary)] active:scale-95"
          >
            {p}
          </button>
        ))}
        {query && (
          <button
            onClick={() => setQuery("")}
            className="min-h-[44px] rounded-full px-4 text-sm font-bold text-[var(--color-accent-cyan)] active:scale-95"
          >
            Clear
          </button>
        )}
      </div>

      {groups.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-6 text-center">
          <p className="text-lg font-bold text-[var(--color-text-primary)]">No match for “{query}”</p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
            Try a shorter word — for example “calibration”, “level” or “valve” — or browse all tools.
          </p>
          <Link href="/tools" className="mt-5 inline-flex min-h-[48px] items-center rounded-2xl bg-[var(--color-accent-blue)] px-6 font-black text-black">
            Browse 26 tools →
          </Link>
        </div>
      ) : (
        groups.map((g) => (
          <section key={g.type} className="mt-9">
            <h2 className="text-sm font-black uppercase tracking-[.12em] text-[var(--color-accent-cyan)]" style={{ fontFamily: "var(--font-mono)" }}>
              {g.type === "Tool" ? "Tools" : g.type} · {g.items.length}
            </h2>
            <div className="mt-3 space-y-3">
              {g.items.map((i) => (
                <Link
                  key={i.href + i.title}
                  href={i.href}
                  className="flex min-h-[64px] items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 active:scale-[.98]"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-bold text-[var(--color-text-primary)]">{i.title}</span>
                    <span className="mt-0.5 block text-sm leading-snug text-[var(--color-text-secondary)]">{i.desc}</span>
                  </span>
                  <span className="flex-none rounded-full border border-[var(--color-border-light)] px-2.5 py-1 text-[11px] font-bold text-[var(--color-accent-cyan)]">
                    {i.type}
                  </span>
                  <span aria-hidden="true" className="text-xl text-[var(--color-accent-cyan)]">›</span>
                </Link>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
