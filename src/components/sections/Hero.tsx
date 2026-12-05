import type { CSSProperties, ReactNode } from "react";
import { getImageProps } from "next/image";
import { MARK_ARROW_PATH, MARK_TEXT_PROPS } from "@/components/brand/Logo";
import type { Company } from "@/db/schema";
import { cn } from "@/lib/utils";
import tokyoDay from "@/assets/photos/tokyo-day.webp";
import tokyoNight from "@/assets/photos/tokyo-night.webp";

// ロゴマークの中に見せる写真。昼の東京（ライト）と夜の東京（ダーク）。
// SVG の <image> は srcset を持てないので、マークの表示幅（最大 28rem）の
// 2倍程度の1枚を next/image の最適化経由で読む。
const photo = (src: typeof tokyoDay) =>
  getImageProps({ src, alt: "", width: 960 }).props.src;
const DAY = photo(tokyoDay);
const NIGHT = photo(tokyoNight);

// 左下に縦に積む英字。行ごとに少しずつ左へずらし、斜線「/」に沿わせる。
const STACK = ["WEB,", "SYSTEM,", "APP", "& AI."];

/**
 * マークを3つの部品に分けたもの（左から、現れる順）。
 * - l / r: 部品の左端・右端を、200×200 の枠に対する inset で表したもの
 *   （少し余裕を持たせる）。この範囲を右端から左へ開いて見せる。
 * - drift: ページを下へ送ったとき、部品が上下へずれる量（視差）。部品ごとに
 *   向きと量を変え、スクロールにつれてばらける。
 */
const PARTS: { id: string; shape: ReactNode; l: string; r: string; drift: string }[] = [
  {
    id: "arrow-bl",
    shape: <path transform="rotate(180 100 100)" d={MARK_ARROW_PATH} />,
    l: "7%",
    r: "45%",
    drift: "-48px",
  },
  {
    id: "text",
    shape: <text {...MARK_TEXT_PROPS}>XR</text>,
    l: "20%",
    r: "20%",
    drift: "36px",
  },
  {
    id: "arrow-tr",
    shape: <path d={MARK_ARROW_PATH} />,
    l: "45%",
    r: "7%",
    drift: "-72px",
  },
];

/**
 * ロゴマーク（回転矢印と「XR」）の形に写真を切り抜いた、大きな図。白と黒の
 * 面の境目にまたがって置く。装飾なので読み上げない。
 *
 * 部品ごとに同じ大きさの層を重ねる。読み込み時は部品が順に右端から開いて
 * 現れ（op-part）、スクロールでは層ごとに違う量だけずれる（mark-drift）。
 */
function PhotoMark({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("relative aspect-square", className)}>
      {PARTS.map((p, i) => (
        <div
          key={p.id}
          className="mark-drift absolute inset-0"
          style={{ "--drift": p.drift } as CSSProperties}
        >
          <svg
            viewBox="0 0 200 200"
            className="op-part h-full w-full"
            style={
              { "--l": p.l, "--r": p.r, "--d": `${1 + i * 0.15}s` } as CSSProperties
            }
          >
            <defs>
              <clipPath id={`hero-mark-${p.id}`}>{p.shape}</clipPath>
            </defs>
            {/* 写真は下端に合わせて大きめに敷き、白地に溶ける空の部分を
                切り落とす（街並みがマークの形を描くように）。 */}
            <g clipPath={`url(#hero-mark-${p.id})`}>
              <image
                href={DAY}
                x="-100"
                y="-80"
                width="400"
                height="280"
                preserveAspectRatio="xMidYMax slice"
                className="dark:hidden"
              />
              <image
                href={NIGHT}
                x="-100"
                y="-80"
                width="400"
                height="280"
                preserveAspectRatio="xMidYMax slice"
                className="hidden dark:block"
              />
            </g>
          </svg>
        </div>
      ))}
    </div>
  );
}

/**
 * ファーストビュー。
 *
 * 左は白、右は斜めに切った黒い面で、黒い面には黄色の細い斜線を1本引く。
 * 中央に写真で切り抜いたロゴマークを大きく置き、左下に英字の積み文字・
 * 斜線・見出し（h1）と説明を並べる。右端に縦書きの「SCROLL」。
 *
 * 読み込み時に順に組み上がる（globals.css の op-*）: 黒い面が上から開き →
 * 黄色の線が斜めに降りてきて → マークの部品が順に現れ → 英字が下から、
 * 見出しが上から入る。
 */
export function Hero({ company }: { company: Company | null }) {
  const tagline =
    company?.tagline || "Web・アプリ・AIで、事業の次の一手をつくる。";

  return (
    <section className="relative isolate overflow-hidden">
      {/* 黒い面と黄色の線。ダークテーマでは背景が暗いので、面を一段明るい
          グレーにして境目を残す。 */}
      <div
        aria-hidden
        className="hero-black op-plane absolute inset-0 -z-10 bg-[#111] dark:bg-[#2a2a2a]"
      />
      <svg
        aria-hidden
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="op-line pointer-events-none absolute inset-0 -z-10 h-full w-full"
      >
        <line
          x1="77"
          y1="0"
          x2="93"
          y2="100"
          stroke="var(--mark)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* 上の余白はヘッダー（h-20 / lg:h-[8.75rem]）の分。 */}
      <div className="mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col px-5 pb-16 pt-24 sm:px-8 lg:min-h-[56rem] lg:pb-20 lg:pt-[10rem]">
        <PhotoMark className="mx-auto w-[min(76vw,22rem)] sm:w-[24rem] lg:w-[27rem]" />

        <div className="mt-auto flex flex-col gap-8 pt-12 sm:flex-row sm:items-center sm:gap-10">
          <div className="flex shrink-0 items-center gap-6 sm:gap-10">
            <p
              lang="en"
              className="op-rise font-display text-[1.6rem] font-bold leading-[1.3] tracking-[0.3em] text-ink sm:text-[1.9rem]"
            >
              {STACK.map((word, i) => (
                <span
                  key={word}
                  className="block"
                  style={{ paddingLeft: `${(STACK.length - 1 - i) * 0.3}em` }}
                >
                  {word}
                </span>
              ))}
            </p>
            {/* 斜線「/」。 */}
            <span
              aria-hidden
              className="op-slash h-32 w-0.5 shrink-0 rotate-[14deg] bg-ink sm:h-36"
            />
          </div>

          {/* 幅を絞り、見出しが右の黒い面にかからないようにする。 */}
          <div className="op-drop max-w-[17rem] sm:max-w-[19rem]">
            <h1 className="jp-phrase text-base font-bold leading-[1.9] tracking-[0.16em] text-ink sm:text-lg">
              {tagline}
            </h1>
            <p className="jp-phrase mt-4 text-xs leading-[2.1] tracking-[0.08em] text-muted">
              株式会社WEB-XR.studioは、お客様のビジネス成長を加速させるITパートナーです。Web制作の実績を強みに、システム構築からアプリ開発、AI実装までワンストップでご提供します。
            </p>
          </div>
        </div>
      </div>

      {/* 縦書きの「SCROLL」と、下へ伸びる線。黒い面の上なので白。線の上を
          明るい区間が上から下へ流れ続ける。 */}
      <div
        aria-hidden
        className="op-fade absolute bottom-0 right-4 flex flex-col items-center gap-4 text-white sm:right-8"
      >
        <span
          lang="en"
          className="text-vertical font-display text-[0.7rem] font-bold tracking-[0.25em]"
        >
          SCROLL
        </span>
        <span className="relative block h-20 w-px overflow-hidden bg-white/30">
          <span className="scroll-flow absolute inset-0 bg-white" />
        </span>
      </div>
    </section>
  );
}
