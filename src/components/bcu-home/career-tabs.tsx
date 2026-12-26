"use client";

import { useRef, useState } from "react";
import { careerGroups } from "./home-content";

/** Career categories as tabs: roving tabindex, arrow keys, Home and End. */
export function CareerTabs() {
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = careerGroups.length;

  const select = (i: number, focus?: boolean) => {
    setSelected(i);
    if (focus) tabRefs.current[i]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    const k = e.key;
    let next: number | null = null;
    if (k === "ArrowDown" || k === "ArrowRight") next = (i + 1) % count;
    else if (k === "ArrowUp" || k === "ArrowLeft") next = (i - 1 + count) % count;
    else if (k === "Home") next = 0;
    else if (k === "End") next = count - 1;
    if (next !== null) {
      e.preventDefault();
      select(next, true);
    }
  };

  return (
    <div className="ctabs">
      <div className="ctab-list" role="tablist" aria-label="Career categories" aria-orientation="vertical">
        {careerGroups.map((g, i) => (
          <button
            key={g.title}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            className="ctab"
            role="tab"
            id={"ct-" + i}
            aria-controls={"cp-" + i}
            aria-selected={i === selected}
            tabIndex={i === selected ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            <span className="ctab-t">{g.title}</span>
            <span className="ctab-n">{g.roles.length} roles</span>
          </button>
        ))}
      </div>
      <div className="ctab-panels">
        {careerGroups.map((g, i) => (
          <div key={g.title} className="cpanel" role="tabpanel" id={"cp-" + i} aria-labelledby={"ct-" + i} hidden={i !== selected}>
            <p className="cpanel-sub">{g.intro}</p>
            <ul className="roles">
              {g.roles.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
