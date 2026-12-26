"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cssVars } from "./css-vars";
import { projectCategories, projects, type Project, type ProjectCategoryKey } from "./projects-data";

type FilterKey = "all" | ProjectCategoryKey;

const CAP = 3; // at most three videos play at once
const RELEASE_MS = 5000; // an off-screen video releases its buffer after 5 s
const PAUSE_KEY = "bcu-cards";

const total = projects.length;
const filters: readonly { key: FilterKey; label: string; count: number }[] = [
  { key: "all", label: "All Projects", count: total },
  ...projectCategories.map((c) => ({ key: c.key, label: c.label, count: projects.filter((p) => p.category === c.key).length }))
];

function shownFor(key: FilterKey): readonly Project[] {
  return key === "all" ? projects : projects.filter((p) => p.category === key);
}
const plural = (n: number) => (n === 1 ? " project" : " projects");

function readStore(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}
function writeStore(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage blocked */
  }
}

type VideoState = { release?: number; time?: number };

/** Videos only ever play when motion is welcome: no reduced motion, no data-saver or 2G, IntersectionObserver present. */
function readMotionOK(): boolean {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const lite = !!(cn && (cn.saveData || /(^|-)2g$/.test(cn.effectiveType || "")));
  return !reduce && !lite && "IntersectionObserver" in window;
}
const noSubscribe = () => () => {};

/**
 * Case-study carousel: category filter, prev/next, ticks, keyboard (arrows, Home, End), pause/resume, and the video
 * playback manager (lazy load, max three playing, buffer release with resume position, stills under reduced motion
 * or data-saver, poster fallback on error).
 */
export function ProjectRail() {
  const railRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const [pressed, setPressed] = useState<FilterKey>("all"); // chip state, set at once on click
  const [applied, setApplied] = useState<FilterKey>("all"); // filter currently drawn
  const [switching, setSwitching] = useState(false);
  const [status, setStatus] = useState("");
  // browser-only values: the server render assumes no motion and not paused, then hydration fills them in
  const motionOK = useSyncExternalStore(noSubscribe, readMotionOK, () => false);
  const storedPaused = useSyncExternalStore(noSubscribe, () => readStore(PAUSE_KEY) === "paused", () => false);
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const paused = motionOK && (userPaused ?? storedPaused);
  const [pos, setPos] = useState({ cur: 0, fits: false, atStart: true, atEnd: false, measured: false });

  const fkeyRef = useRef<FilterKey>("all"); // the chosen filter (fixes the v15 race: compare against this, not the drawn one)
  const ftimer = useRef<number | undefined>(undefined);
  const reduceRef = useRef(false);
  const motionRef = useRef(false);
  const pausedRef = useRef(false);
  const shownRef = useRef<readonly Project[]>(projects);
  const refreshRef = useRef<(() => void) | null>(null);

  const shown = shownFor(applied);
  const n = shown.length;

  const step = useCallback(() => {
    const rail = railRef.current;
    const first = shownRef.current[0];
    const idx = first ? projects.indexOf(first) : 0;
    const c = cardRefs.current[idx] ?? cardRefs.current[0];
    if (!rail || !c) return 300;
    return c.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap || "16");
  }, []);

  const update = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const count = shownRef.current.length;
    const max = rail.scrollWidth - rail.clientWidth - 2;
    const fits = max <= 0;
    const cur = fits ? 0 : rail.scrollLeft >= max ? count - 1 : Math.min(count - 1, Math.max(0, Math.round(rail.scrollLeft / step())));
    const next = { cur, fits, atStart: rail.scrollLeft <= 2, atEnd: rail.scrollLeft >= max, measured: true };
    setPos((p) => (p.cur === next.cur && p.fits === next.fits && p.atStart === next.atStart && p.atEnd === next.atEnd && p.measured ? p : next));
  }, [step]);

  /* environment, saved pause state, and the video playback manager */
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const hasIO = "IntersectionObserver" in window;
    reduceRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    motionRef.current = readMotionOK();

    const cards = cardRefs.current.filter((c): c is HTMLElement => !!c);
    const videoState = new WeakMap<HTMLVideoElement, VideoState>();
    const stateOf = (v: HTMLVideoElement) => {
      let s = videoState.get(v);
      if (!s) videoState.set(v, (s = {}));
      return s;
    };

    let ioR: IntersectionObserver | null = null;
    let ioV: IntersectionObserver | null = null;
    if (hasIO) {
      const vis = new Map<Element, { rail?: boolean; view?: boolean; rr?: number; vr?: number }>();
      const play = (v: HTMLVideoElement) => {
        const s = stateOf(v);
        window.clearTimeout(s.release);
        if (!v.getAttribute("src") && v.dataset.src) {
          if (v.dataset.poster && !v.poster) v.poster = v.dataset.poster;
          v.muted = true;
          v.addEventListener("playing", () => v.classList.add("is-live"), { once: true });
          v.addEventListener(
            "error",
            () => {
              // poster fallback: the still stays visible and the video stays transparent
              v.removeAttribute("src");
              v.load();
              v.classList.remove("is-live");
            },
            { once: true }
          );
          if (s.time) {
            const t = s.time;
            v.addEventListener(
              "loadedmetadata",
              () => {
                try {
                  v.currentTime = t % (v.duration || 1);
                } catch {
                  /* ignore */
                }
              },
              { once: true }
            );
          }
          v.src = v.dataset.src;
        }
        const pr = v.play();
        if (pr && pr.catch) pr.catch(() => {});
      };
      const stop = (v: HTMLVideoElement) => {
        if (!v.getAttribute("src")) return;
        const s = stateOf(v);
        v.pause();
        window.clearTimeout(s.release);
        s.release = window.setTimeout(() => {
          s.time = v.currentTime; // remember where it was, so it resumes instead of restarting
          v.removeAttribute("src");
          v.load();
          v.classList.remove("is-live");
        }, RELEASE_MS);
      };
      const refresh = () => {
        const on: { c: Element; r: number }[] = [];
        cards.forEach((c) => {
          const st = vis.get(c) || {};
          const o = !c.hidden && !!(st.rail && st.view); // filtered-out cards count as off screen
          c.classList.toggle("is-off", !o);
          if (o) on.push({ c, r: Math.min(st.rr || 0, st.vr || 0) });
        });
        on.sort((a, b) => b.r - a.r);
        const allow = new Set(pausedRef.current ? [] : on.slice(0, CAP).map((x) => x.c));
        cards.forEach((c) => {
          const v = c.querySelector<HTMLVideoElement>("video.vid");
          if (!v || !motionRef.current) return;
          if (allow.has(c)) play(v);
          else stop(v);
        });
      };
      refreshRef.current = refresh;
      const mk = (root: Element | null, key: "rail" | "view") =>
        new IntersectionObserver(
          (es) => {
            es.forEach((e) => {
              const st = vis.get(e.target) || {};
              st[key] = e.isIntersecting && e.intersectionRatio >= 0.45;
              st[key === "rail" ? "rr" : "vr"] = e.intersectionRatio;
              vis.set(e.target, st);
            });
            refresh();
          },
          { root, threshold: [0, 0.45, 0.6, 0.8, 1] }
        );
      ioR = mk(rail, "rail");
      ioV = mk(null, "view");
      cards.forEach((c) => {
        c.classList.add("is-off");
        ioR!.observe(c);
        ioV!.observe(c);
      });
    }

    const onResize = () => update();
    window.addEventListener("resize", onResize);
    update();

    return () => {
      window.removeEventListener("resize", onResize);
      ioR?.disconnect();
      ioV?.disconnect();
      refreshRef.current = null;
      window.clearTimeout(ftimer.current);
      cards.forEach((c) => {
        const v = c.querySelector<HTMLVideoElement>("video.vid");
        if (!v) return;
        window.clearTimeout(videoState.get(v)?.release);
        if (v.getAttribute("src")) {
          v.pause();
          v.removeAttribute("src");
          v.load();
        }
        v.classList.remove("is-live");
      });
    };
  }, [update]);

  /* after a filter is drawn: back to the first card, recount, re-plan playback */
  useEffect(() => {
    shownRef.current = shownFor(applied);
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollLeft = 0;
    update();
    refreshRef.current?.();
  }, [applied, update]);

  /* pause / resume: stop or restart playback whenever the state changes */
  useEffect(() => {
    pausedRef.current = paused;
    refreshRef.current?.();
  }, [paused]);

  const setPaused = (p: boolean) => {
    setUserPaused(p);
    writeStore(PAUSE_KEY, p ? "paused" : "playing");
  };

  const behavior = (): ScrollBehavior => (reduceRef.current ? "auto" : "smooth");
  const go = (dir: number) => railRef.current?.scrollBy({ left: dir * step(), behavior: behavior() });

  const applyFilter = (key: FilterKey) => {
    const list = shownFor(key);
    const label = filters.find((f) => f.key === key)?.label;
    setApplied(key);
    setPressed(key);
    setStatus("Showing " + list.length + plural(list.length) + (key === "all" || !label ? "" : " in " + label));
  };

  const onChip = (key: FilterKey) => {
    if (key === fkeyRef.current) return; // compare with the chosen filter, not the one currently drawn
    fkeyRef.current = key;
    window.clearTimeout(ftimer.current);
    setPressed(key);
    if (reduceRef.current) {
      applyFilter(key);
      return;
    }
    setSwitching(true);
    ftimer.current = window.setTimeout(() => {
      applyFilter(key);
      setSwitching(false);
    }, 140);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    if (!rail || e.target !== rail) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
    if (e.key === "Home") {
      e.preventDefault();
      rail.scrollTo({ left: 0, behavior: behavior() });
    }
    if (e.key === "End") {
      e.preventDefault();
      rail.scrollTo({ left: rail.scrollWidth, behavior: behavior() });
    }
  };

  const goToCard = (i: number) => {
    const rail = railRef.current;
    const c = cardRefs.current[i];
    if (rail && c) rail.scrollTo({ left: c.offsetLeft - parseFloat(getComputedStyle(rail).paddingLeft || "0"), behavior: behavior() });
  };

  const { cur, fits, measured } = pos;
  const countText = fits && n < total ? n + plural(n) : cur + 1 + " of " + n;
  const currentProject = measured && !fits ? shown[cur] : undefined;

  const railCls = ["rail", switching ? "is-switching" : "", paused ? "is-paused" : ""].filter(Boolean).join(" ");

  return (
    <>
      <div className="wrap rail-filter-wrap" id="rail-filter">
        <div className="rail-filter" role="group" aria-label="Filter projects by category">
          {filters.map((f) => (
            <button key={f.key} type="button" className="rf-chip" data-cat={f.key} aria-pressed={pressed === f.key} onClick={() => onChip(f.key)}>
              {f.label} <small>{f.count}</small>
            </button>
          ))}
        </div>
        <p className="sr" id="rf-status" role="status" aria-live="polite">
          {status}
        </p>
      </div>
      <div
        className={railCls}
        id="rail"
        ref={railRef}
        role="group"
        aria-roledescription="carousel"
        aria-label={"Case studies, " + n + plural(n)}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onScroll={() => requestAnimationFrame(update)}
      >
        {projects.map((p, i) => {
          const si = shown.indexOf(p);
          const hidden = si < 0;
          return (
            <article
              key={p.slug}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className={"mcard " + p.variant}
              style={cssVars(p.vars)}
              id={"cs-" + (i + 1)}
              data-cat={p.category}
              aria-roledescription="slide"
              aria-label={hidden ? i + 1 + " of " + total + ": " + p.name : si + 1 + " of " + n + ": " + p.name}
              hidden={hidden}
            >
              <div className="mcard-art" role="img" aria-label={p.artAlt}>
                <video
                  className="vid"
                  muted
                  loop
                  playsInline
                  preload="none"
                  disablePictureInPicture
                  tabIndex={-1}
                  aria-hidden="true"
                  data-src={p.video}
                  data-poster={p.poster}
                />
              </div>
              <div className="mcard-top">
                <p className="mcard-cat">{p.kicker}</p>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
              </div>
              <div className="mcard-foot">
                <ul className="tags" aria-label="Project tags">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <a className="pill pill--solid" href={p.href} target="_blank" rel="noopener" aria-label={"Learn more about " + p.name + " (opens " + p.host + ")"}>
                  Learn more<span className="sr"> about {p.name}</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>
      <div className="wrap rail-ctl">
        <span className="rail-count" id="rail-count" aria-live="polite">
          {countText}
        </span>
        <div className="ticks" id="rail-ticks">
          {projects.map((p, i) => {
            const si = shown.indexOf(p);
            return (
              <button
                key={p.slug}
                className="tick"
                data-i={i}
                hidden={si < 0}
                aria-label={si < 0 ? "Go to " + (i + 1) + " of " + total + ": " + p.name : "Go to " + (si + 1) + " of " + n + ": " + p.name}
                aria-current={currentProject === p ? "true" : undefined}
                onClick={() => goToCard(i)}
              />
            );
          })}
        </div>
        <div className="rail-btns">
          <button
            className="round-btn rail-pause"
            id="rail-pause"
            type="button"
            data-state={paused ? "paused" : "playing"}
            aria-label={paused ? "Play card animations" : "Pause card animations"}
            hidden={!motionOK}
            onClick={() => setPaused(!pausedRef.current)}
          >
            <svg className="i-pause" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M9 6v12M15 6v12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <svg className="i-play" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M8 5.5v13l10-6.5z" fill="currentColor" />
            </svg>
          </button>
          <button className="round-btn" id="rail-prev" aria-label="Previous project" disabled={pos.atStart} onClick={() => go(-1)}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button className="round-btn" id="rail-next" aria-label="Next project" disabled={pos.atEnd} onClick={() => go(1)}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}
