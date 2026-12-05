import type { CSSProperties } from "react";

// Where each line drifts between (from the left edge) and how long one way
// takes. Spread across the width, with paces that never line up, so the
// lines keep crossing one another.
const LINES = [
  { x0: "4vw", x1: "30vw", t: "70s" },
  { x0: "18vw", x1: "62vw", t: "52s" },
  { x0: "35vw", x1: "8vw", t: "46s" },
  { x0: "50vw", x1: "88vw", t: "80s" },
  { x0: "66vw", x1: "24vw", t: "58s" },
  { x0: "80vw", x1: "52vw", t: "40s" },
  { x0: "96vw", x1: "70vw", t: "66s" },
];

/**
 * 背景をゆっくり漂う、斜めの細い線（globals.css の `.drift-lines`）。
 * 画面に固定し、すべてのセクションの下に敷くので、白い余白にだけ見える。
 */
export function DriftLines() {
  return (
    <div aria-hidden className="drift-lines">
      {LINES.map((l) => (
        <span
          key={l.x0}
          style={{ "--x0": l.x0, "--x1": l.x1, "--t": l.t } as CSSProperties}
        />
      ))}
    </div>
  );
}
