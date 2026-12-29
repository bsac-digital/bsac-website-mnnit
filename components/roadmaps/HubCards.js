"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight } from "../Icons";
import { useAllProgress } from "./progress";

function countDone(entry, total) {
  if (!entry?.done) return 0;
  return Math.min(Object.keys(entry.done).length, total);
}

/** The four roadmaps as cards, each showing the visitor's saved progress. */
export default function HubCards({ cards, compact = false }) {
  const all = useAllProgress();
  const track = useRef(null);
  const [active, setActive] = useState(0);

  // How far each card is from the start of the row.
  const offset = (el, i) => el.children[i].offsetLeft - el.children[0].offsetLeft;

  const goTo = (i) => {
    const el = track.current;
    el.scrollTo({ left: offset(el, Math.max(0, Math.min(i, cards.length - 1))), behavior: "smooth" });
  };

  const onScroll = () => {
    const el = track.current;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    let near = 0;
    cards.forEach((_, i) => {
      if (Math.abs(offset(el, i) - el.scrollLeft) < Math.abs(offset(el, near) - el.scrollLeft)) near = i;
    });
    setActive(atEnd ? cards.length - 1 : near);
  };

  const arrow = "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink transition-colors hover:bg-marker disabled:opacity-30 disabled:hover:bg-transparent";
  const list = (
    <ul
      ref={compact ? track : undefined}
      onScroll={compact ? onScroll : undefined}
      className={compact ? "flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 pr-2 pt-2 pl-1 [scrollbar-width:none] lg:grid lg:min-h-[clamp(300px,50svh,500px)] lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:px-0" : "grid gap-5 md:grid-cols-2"}
    >
      {cards.map((c, i) => {
        const done = countDone(all[c.slug], c.total);
        const p = c.total ? done / c.total : 0;
        const started = done > 0;
        return (
          <li key={c.slug} className={compact ? "w-[85%] shrink-0 snap-start sm:w-[60%] lg:w-auto" : ""}>
            <Link
              href={`/roadmaps/${c.slug}`}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border-2 border-ink bg-paper text-ink no-underline shadow-[0_0_0_0_rgb(17_17_17)] transition-[transform,box-shadow] duration-300 ease-[var(--ease-out-expo)] hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_rgb(17_17_17)]"
            >
              <div className={`flex items-start justify-between gap-4 px-6 pt-4 sm:px-7 ${compact ? "lg:px-5 lg:pt-3" : ""}`}>
                <span className={`tnum display text-[2.4rem] text-ink/15 transition-colors group-hover:text-marker ${compact ? "lg:text-[1.6rem]" : ""}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className={`flex-1 px-6 pb-4 sm:px-7 ${compact ? "lg:flex lg:flex-col lg:px-5 lg:pb-4" : ""}`}>
                <h3 className={`display mt-2 text-[clamp(2.2rem,4vw,3.2rem)] ${compact ? "lg:text-[clamp(1.75rem,min(2.6vw,4.4svh),2.8rem)]" : ""}`}>{c.name}</h3>
                <p className={`mt-2 font-hand text-[1.25rem] leading-snug text-marker-deep ${compact ? "lg:text-[clamp(1.05rem,2.4svh,1.35rem)]" : ""}`}>{c.tagline}</p>
                <p className={compact ? "mt-4 hidden text-[clamp(0.88rem,1.9svh,1.05rem)] leading-relaxed text-ink-2 lg:[@media(min-height:720px)]:[display:-webkit-box] lg:[-webkit-box-orient:vertical] lg:[-webkit-line-clamp:3] lg:overflow-hidden lg:shrink-0" : "mt-4 max-w-[52ch] text-[1rem] leading-relaxed text-ink-2"}>{c.summary}</p>
                <p className={`mt-5 font-cond text-[14px] font-bold uppercase tracking-[0.14em] text-ink-3 ${compact ? "lg:mt-auto lg:pt-3 lg:text-[12px] lg:tracking-[0.08em]" : ""}`}>
                  <span className="tnum text-ink">{c.total}</span> {c.unit} · <span className="tnum text-ink">{c.sections}</span> sections ·{" "}
                  <span className="tnum text-ink">{c.groups}</span> chapters
                </p>
              </div>
              <div className={`flex items-center gap-4 border-t-2 border-ink px-6 py-4 sm:px-7 ${compact ? "lg:gap-3 lg:px-5 lg:py-3" : ""}`}>
                <span className="min-w-0 flex-1">
                  <span className="relative block h-2 overflow-hidden rounded-full bg-ink/10">
                    <span
                      className="absolute inset-y-0 left-0 rounded-full bg-marker transition-[width] duration-700 ease-[var(--ease-out-expo)]"
                      style={{ width: `${Math.round(p * 100)}%` }}
                    />
                  </span>
                  <span className={`tnum mt-1.5 block font-cond text-[13px] font-bold uppercase tracking-[0.12em] text-ink-3 ${compact ? "lg:text-[11px] lg:tracking-[0.06em]" : ""}`}>
                    {started ? `${done} of ${c.total} done · ${Math.round(p * 100)}%` : "Not started yet"}
                  </span>
                </span>
                <span className={`inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-4 py-2 font-cond text-[14px] font-bold uppercase tracking-[0.12em] text-chalk transition-colors group-hover:bg-marker group-hover:text-ink ${compact ? "lg:px-3 lg:py-1.5 lg:text-[12px]" : ""}`}>
                  {started ? "Continue" : "Start"}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );

  if (!compact) return list;

  return (
    <div>
      {list}
      <div className="mt-5 flex items-center gap-4 lg:hidden">
        <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous roadmap" className={arrow}>
          <ArrowRight className="h-5 w-5 rotate-180" />
        </button>

        {/* The path: one stop per roadmap, joined by a dashed line. */}
        <ol className="flex flex-1 items-center">
          {cards.map((c, i) => (
            <li key={c.slug} className="flex flex-1 items-center last:flex-none">
              <button type="button" onClick={() => goTo(i)} aria-label={`Show ${c.name}`} aria-current={i === active ? "step" : undefined}
                className={`tnum flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink font-cond text-sm font-bold transition-colors ${i <= active ? "bg-marker" : "bg-paper"}`}>
                {i + 1}
              </button>
              {i < cards.length - 1 && (
                <span aria-hidden className={`flex-1 border-t-2 border-dashed ${i < active ? "border-marker" : "border-ink/30"}`} />
              )}
            </li>
          ))}
        </ol>

        <button type="button" onClick={() => goTo(active + 1)} disabled={active === cards.length - 1} aria-label="Next roadmap" className={arrow}>
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}