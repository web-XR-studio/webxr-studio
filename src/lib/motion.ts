import type { CSSProperties } from "react";

/**
 * Stagger for the n-th item of a list inside a reveal area (see "Motion" in
 * globals.css): the item rises at `base + n * step` seconds after the area
 * is shown, and a white cover on it (`rv-cover`) slides off 0.3s later.
 */
export function stagger(
  n: number,
  { base = 0.5, step = 0.1 }: { base?: number; step?: number } = {},
): CSSProperties {
  const d = base + n * step;
  return {
    "--rv-delay": `${d.toFixed(2)}s`,
    "--rv-cover-delay": `${(d + 0.3).toFixed(2)}s`,
  } as CSSProperties;
}
