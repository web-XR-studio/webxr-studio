import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * 黄色の斜線「\」。見出しの英字の前に置く目印で、文字より一回り背が高い。
 * 文字の大きさに合わせて伸び縮みする（高さ・幅とも em 指定）。
 */
export function HeadingMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block h-[1.4em] w-[0.16em] shrink-0 skew-x-[20deg] bg-mark",
        className,
      )}
    />
  );
}

/**
 * セクションの見出し。「黄色の斜線＋大きな英字 → 日本語の見出し → 説明」。
 *
 * 英字は細身の太字を大文字・広い字間で組み、見た目の主役にする。意味を
 * 担う日本語を h2 にする（読み上げや検索では日本語の見出しとして扱う）。
 *
 * `Section` の中で使うほか、見出しを左の列に置く2段組のセクション
 * （FAQ・会社案内など）が単体で使う。
 *
 * 動き: 外側の現れる範囲（data-reveal）が画面に入ると、斜線と英字が左から、
 * 日本語の見出しと説明が少し下から順に現れる（rv-*、globals.css）。
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  onStage = false,
  titleId,
  className,
}: {
  /** 大きく見せる英字。例: "SERVICE" */
  eyebrow?: string;
  /** 日本語の見出し（h2）。 */
  title?: string;
  description?: string;
  align?: "left" | "center";
  /** 黒い面の上に置くとき。 */
  onStage?: boolean;
  /** h2 の id。セクションの aria-labelledby から指すとき。 */
  titleId?: string;
  className?: string;
}) {
  const centered = align === "center";
  return (
    <div className={cn(centered && "text-center", className)}>
      {eyebrow && (
        <p
          lang="en"
          className={cn(
            "relative flex max-w-full items-center gap-[0.45em] break-words font-display text-[2.5rem] font-bold uppercase leading-none tracking-[0.13em] sm:text-[3.75rem]",
            centered && "justify-center",
            onStage ? "text-on-stage" : "text-ink",
          )}
        >
          {/* 左寄せの見出しでは、余白が十分ある画面幅で斜線を本文の左端より
              外へ出し、英字の頭を本文の左端に揃える。 */}
          <HeadingMark
            className={cn(
              "rv-mark",
              !centered &&
                "min-[85rem]:absolute min-[85rem]:-left-[0.85em] min-[85rem]:top-[-0.2em]",
            )}
          />
          <span className="rv-en">{eyebrow}</span>
        </p>
      )}
      {title && (
        <h2
          id={titleId}
          className={cn(
            "rv-title text-sm font-bold tracking-[0.12em] sm:text-[0.95rem]",
            eyebrow && "mt-4",
            onStage ? "text-on-stage" : "text-ink",
          )}
        >
          {title}
        </h2>
      )}
      {description && (
        <p
          className={cn(
            "rv-text jp-phrase text-sm leading-[2] sm:text-[0.95rem]",
            (eyebrow || title) && "mt-7",
            centered && "mx-auto max-w-2xl",
            onStage ? "text-on-stage/75" : "text-ink-soft",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

/**
 * 見出しの背後に敷く、淡いグレーの大きな平行四辺形「/」（幅 22rem・約15°
 * の傾き）。セクションの上端近くから下へ伸ばす。left は見出しの背後、
 * right は右の列の背後。現れる範囲の中では、上からゆっくり開いて現れる。
 */
export function SlantPlane({
  side = "left",
  className,
}: {
  side?: "left" | "center" | "right";
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "slant-plane -z-10 top-10 h-[46rem] w-[34rem]",
        side === "left" && "left-[max(-10rem,calc(50%-43rem))]",
        side === "center" && "left-[calc(50%-21rem)]",
        side === "right" && "right-[max(-10rem,calc(50%-36rem))]",
        className,
      )}
    />
  );
}

/**
 * A full-width page section with a constrained inner container.
 *
 * tone
 * - "default": 白
 * - "muted":   淡いグレー。白のセクションと交互に置いて区切りを作る
 * - "stage":   黒。強み・企業理念など、ページの山場に使う
 *
 * plane: 見出しの背後の淡い斜めの面を、左右どちらに敷くか（省略で敷かない）。
 *
 * セクション全体が現れる範囲（data-reveal）。中の要素に rv-up などを付けると、
 * 見出しに続いて現れる。
 */
export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  tone = "default",
  align = "left",
  plane,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
  tone?: "default" | "muted" | "stage";
  /** Header alignment. "center" also centers the header block itself. */
  align?: "left" | "center";
  plane?: "left" | "right";
}) {
  const stage = tone === "stage";
  const hasHeader = Boolean(eyebrow || title || description);

  return (
    <section
      id={id}
      data-reveal
      className={cn(
        "relative isolate scroll-mt-6 overflow-hidden px-5 py-24 sm:px-8 sm:py-32",
        tone === "muted" && "bg-surface",
        stage && "bg-stage text-on-stage",
        className,
      )}
    >
      {plane && !stage && (
        <SlantPlane
          side={plane}
          className={tone === "muted" ? "bg-background" : undefined}
        />
      )}
      <div className="mx-auto w-full max-w-6xl">
        {hasHeader && (
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
            align={align}
            onStage={stage}
            className={cn(
              "mb-14 sm:mb-20",
              align === "center" ? "mx-auto max-w-3xl" : "max-w-2xl",
            )}
          />
        )}
        {children}
      </div>
    </section>
  );
}
