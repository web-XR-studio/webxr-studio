import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * ロゴマークの形（200×200 の座標）。右上の回転矢印の輪郭で、左下の矢印は
 * これを中心で 180° 回したもの。ヒーローの写真の切り抜きにも使う。
 */
export const MARK_ARROW_PATH =
  "M 93 18 C 112 19 130 25 145 36 C 165 50 178 72 182 96 L 168 96 C 163 72 149 53 129 43 L 121 50 Z";

/** ロゴマークの中の「XR」の文字。`fill` などは呼び出し側で足す。 */
export const MARK_TEXT_PROPS = {
  x: 100,
  y: 123,
  textAnchor: "middle",
  fontFamily: '"Arial Black", Arial, Helvetica, sans-serif',
  fontSize: 72,
  fontWeight: 900,
  letterSpacing: -2,
} as const;

/**
 * The WEB-XR.studio mark: a bold "XR" wrapped by two rotation arrows
 * (top-right + bottom-left), drawn inline from the brand asset geometry so it
 * scales crisply and inherits the text colour. Optionally followed by the name.
 */
export function Logo({
  className,
  href = "/",
  showName = true,
  markClassName = "h-8 w-8",
  nameClassName = "text-sm font-semibold tracking-tight",
}: {
  className?: string;
  href?: string | null;
  showName?: boolean;
  /** Size utilities for the mark. */
  markClassName?: string;
  /** Type utilities for the wordmark (size, weight, face). The public site
   *  passes its condensed capitals; the default is the admin's plain style. */
  nameClassName?: string;
}) {
  const mark = (
    <span className="inline-flex items-center gap-2.5">
      <svg
        viewBox="0 0 200 200"
        className={cn("shrink-0", markClassName)}
        role="img"
        aria-label={showName ? undefined : "WEB-XR.studio"}
        aria-hidden={showName ? true : undefined}
      >
        <path fill="currentColor" d={MARK_ARROW_PATH} />
        <path
          fill="currentColor"
          transform="rotate(180 100 100)"
          d={MARK_ARROW_PATH}
        />
        <text {...MARK_TEXT_PROPS} fill="currentColor">
          XR
        </text>
      </svg>
      {showName && (
        <span lang="en" className={nameClassName}>
          WEB-XR.studio
        </span>
      )}
    </span>
  );

  // Both the mark and the wordmark inherit `currentColor`, so a caller on a
  // dark background can recolour the whole logo with a single text utility.
  // Without a className the logo is ink-coloured.
  const content = (
    <span className={cn("inline-flex items-center", className ?? "text-ink")}>
      {mark}
    </span>
  );

  if (href === null) return content;
  return (
    <Link
      href={href}
      className="inline-flex items-center"
      aria-label="WEB-XR.studio ホーム"
    >
      {content}
    </Link>
  );
}
