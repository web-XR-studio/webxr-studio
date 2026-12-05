import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * 細い線の矢印「—⟋」。横線の右端に短いはねを付けたもので、カードの右下や
 * ボタンの中に置く。線の色は文字色に従う。
 */
export function LineArrow({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 26 8"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      className={cn("h-2 w-[1.625rem] shrink-0 overflow-visible", className)}
    >
      <path d="M0 7.5h25L18 .5" />
    </svg>
  );
}

/**
 * 黒い四角のボタン。英字なら大文字・広い字間で組み、右端に線の矢印を置く。
 * 角は丸めず、下に影を落とす。ダークテーマでは白黒が入れ替わる。
 *
 * ホバーで、左下の外から白い円が広がってボタンを塗りつぶし、文字と矢印が
 * 黒に変わって矢印が右へ動く（globals.css の .btn-fill）。
 */
export function BoxLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "btn-fill inline-flex min-h-[3.25rem] min-w-[13rem] items-center justify-between gap-6 bg-btn px-6 py-3 font-display text-[0.95rem] font-semibold uppercase leading-snug tracking-[0.2em] text-on-btn shadow-btn focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink",
        className,
      )}
    >
      <span>{children}</span>
      <LineArrow className="btn-arrow" />
    </Link>
  );
}

/**
 * セクション末尾に置く、対応ページへの導線。見た目は「VIEW MORE」の
 * ボタンで、行き先は読み上げ用の文言（children）で伝える。
 */
export function SectionLink({
  href,
  children,
  align = "center",
  className,
}: {
  href: string;
  /** 読み上げ用の行き先。例: "サービスをすべて見る" */
  children: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mt-16 flex",
        align === "center" ? "justify-center" : "justify-start",
        className,
      )}
    >
      <BoxLink href={href}>
        VIEW MORE
        <span className="sr-only">：{children}</span>
      </BoxLink>
    </div>
  );
}
