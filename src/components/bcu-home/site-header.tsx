"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

const THEME_KEY = "theme"; // same key as the root theme-init script and the site ThemeToggle

function subscribeTheme(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", onChange);
  return () => {
    mo.disconnect();
    mq.removeEventListener("change", onChange);
  };
}

function readDark(): boolean {
  const t = document.documentElement.getAttribute("data-theme");
  return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
}

/**
 * Homepage header and mobile menu: transparent over the hero, a hairline after scroll, hides on scroll down and
 * shows on scroll up; the theme toggle flips data-theme on <html>.
 */
export function SiteHeader() {
  const headRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const expandedRef = useRef(false);
  const onScrollRef = useRef<() => void>(() => {});
  const closeTimer = useRef<number | undefined>(undefined);

  const [expanded, setExpanded] = useState(false);
  const [menuHidden, setMenuHidden] = useState(true);
  const [menuOpenCls, setMenuOpenCls] = useState(false);
  // aria-pressed reflects the theme; it is left off the server HTML because the theme is only known in the browser
  const darkPressed = useSyncExternalStore(subscribeTheme, readDark, () => undefined);

  /* header: hairline after scroll, hide on scroll down, show on scroll up */
  useEffect(() => {
    let lastY = 0;
    let ticking = false;
    let frame = 0;
    const onScroll = () => {
      const y = window.scrollY || 0;
      const head = headRef.current;
      if (head) {
        const menuOpen = !!menuRef.current && !menuRef.current.hidden;
        head.classList.toggle("is-scrolled", y > 8);
        head.classList.toggle("is-top", y <= 8 && !menuOpen && !!document.querySelector(".bcu16 .hero"));
        head.classList.toggle("is-hidden", !menuOpen && y > 600 && y > lastY + 4);
        if (y < lastY - 4 || y < 600) head.classList.remove("is-hidden");
      }
      lastY = y;
      ticking = false;
    };
    onScrollRef.current = onScroll;
    const handler = () => {
      if (!ticking) {
        ticking = true;
        frame = requestAnimationFrame(onScroll);
      }
    };
    window.addEventListener("scroll", handler, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", handler);
      cancelAnimationFrame(frame);
    };
  }, []);

  const toggleTheme = () => {
    const next = readDark() ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      /* storage blocked: the choice lasts for this page only */
    }
  };

  /* mobile menu */
  const setMenu = useCallback((open: boolean) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    expandedRef.current = open;
    setExpanded(open);
    window.clearTimeout(closeTimer.current);
    if (open) {
      headRef.current?.classList.remove("is-top");
      if (menuRef.current) menuRef.current.hidden = false; // so the scroll handler sees the menu as open right away
      setMenuHidden(false);
      requestAnimationFrame(() => setMenuOpenCls(true));
      document.body.style.overflow = "hidden";
    } else {
      onScrollRef.current();
      setMenuOpenCls(false);
      document.body.style.overflow = "";
      closeTimer.current = window.setTimeout(() => {
        if (!expandedRef.current) setMenuHidden(true);
      }, reduce ? 0 : 300);
    }
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && expandedRef.current) {
        setMenu(false);
        menuBtnRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 900px)");
    const onMq = (e: MediaQueryListEvent) => {
      if (e.matches) setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      window.clearTimeout(closeTimer.current);
      document.body.style.overflow = "";
    };
  }, [setMenu]);

  const closeMenu = () => setMenu(false);

  return (
    <>
      <header className="site-head is-top" id="top" ref={headRef}>
        <div className="head-in">
          <button
            className="icon-btn menu-btn"
            id="menu-btn"
            ref={menuBtnRef}
            aria-label={expanded ? "Close menu" : "Open menu"}
            aria-expanded={expanded}
            aria-controls="menu"
            onClick={() => setMenu(!expandedRef.current)}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
          <a className="brand" href="#top">
            <span>Innovation Bootcamp University</span>
            <small>FloLabs Innovations Group</small>
          </a>
          <nav className="nav" aria-label="Main navigation">
            <a href="#projects">Projects</a>
            <a href="#careers">Internships</a>
            <Link href="/resources">Resources</Link>
            <Link href="/company">About</Link>
          </nav>
          <div className="head-end">
            <button className="icon-btn" id="theme-btn" aria-label="Switch to dark mode" aria-pressed={darkPressed} onClick={toggleTheme}>
              <svg className="i-moon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              </svg>
              <svg className="i-sun" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path
                  d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <Link className="pill pill--glass apply" href="/internships">
              Apply Now
            </Link>
          </div>
        </div>
      </header>

      <div className={menuOpenCls ? "menu is-open" : "menu"} id="menu" ref={menuRef} hidden={menuHidden}>
        <nav aria-label="Mobile navigation">
          <a href="#projects" onClick={closeMenu}>
            Projects
          </a>
          <a href="#careers" onClick={closeMenu}>
            Internships
          </a>
          <Link href="/resources" onClick={closeMenu}>
            Resources
          </Link>
          <Link href="/company" onClick={closeMenu}>
            About
          </Link>
        </nav>
        <Link className="pill pill--solid menu-cta" href="/internships" onClick={closeMenu}>
          Apply Now
        </Link>
      </div>
    </>
  );
}
