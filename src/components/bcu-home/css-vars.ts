import type { CSSProperties } from "react";

/** Inline CSS custom properties (e.g. `--img`, `--pos`) typed for the style prop. */
export function cssVars(vars: Readonly<Record<`--${string}`, string>>): CSSProperties {
  return vars as CSSProperties;
}
