import Image from "next/image";
import Link from "next/link";
import { SectionHeading, SlantPlane } from "@/components/ui/Section";
import { LineArrow } from "@/components/ui/SectionLink";
import { EXPERIENCE } from "@/lib/company-facts";
import { stagger } from "@/lib/motion";

/**
 * ABOUT US — an intro statement, years of experience per domain, and (on
 * /about) a closing summary. The copy is editorial rather than DB-driven, so
 * it lives here.
 */

/** 帯の上に重ねる入口のカード。トップページのみ。 */
const LINKS = [
  {
    href: "/about",
    label: "私たちについて",
    en: "ABOUT US",
    image: "/about/hero.webp",
  },
  {
    href: "/company",
    label: "会社案内",
    en: "COMPANY",
    image: "/about/fv-company.webp",
  },
  {
    href: "/case-study",
    label: "お客様事例",
    en: "CASE STUDY",
    image: "/about/closing.webp",
  },
];

/**
 * 入口のカード。左に小さな日本語・大きな英字・線の矢印、右に斜めに
 * 切った写真。ホバーで写真が少し拡大し、矢印が右へ動く。現れるときは
 * 白い覆いが右へ抜ける。
 */
function LinkCard({ href, label, en, image }: (typeof LINKS)[number]) {
  return (
    <Link
      href={href}
      className="group rv-cover relative grid min-h-[9.5rem] grid-cols-[minmax(0,1fr)_42%] bg-card shadow-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
    >
      <span className="flex flex-col px-6 py-6 sm:px-8">
        <span className="text-xs font-bold tracking-[0.1em] text-ink">
          {label}
        </span>
        <span
          lang="en"
          className="mt-4 font-display text-[1.6rem] font-bold uppercase leading-none tracking-[0.12em] text-ink"
        >
          {en}
        </span>
        <LineArrow className="mt-auto pt-6 text-ink transition-transform duration-200 ease-out group-hover:translate-x-2.5" />
      </span>
      <span className="relative block [clip-path:polygon(34%_0,100%_0,100%_100%,0_100%)]">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 10rem, 40vw"
          className="object-cover transition-transform duration-500 ease-quart group-hover:scale-110"
        />
      </span>
    </Link>
  );
}

/** 各領域の経験年数。大きな数字を4つ横に並べる。順に下から現れる。 */
function Numbers() {
  return (
    <div data-reveal className="mt-20">
      <p className="rv-text flex items-center gap-4 text-xs font-bold tracking-[0.14em] text-ink [--rv-delay:0.2s]">
        各領域の経験年数
        <span aria-hidden className="h-px w-16 bg-ink" />
        <span lang="en" className="font-display text-sm tracking-[0.2em] text-muted">
          YEARS OF EXPERIENCE
        </span>
      </p>
      <dl className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {EXPERIENCE.map((e, i) => (
          <div
            key={e.key}
            className="rv-up flex flex-col bg-card px-6 py-7 shadow-card sm:px-8"
            style={stagger(i, { base: 0.3 })}
          >
            <dt className="order-last mt-3 text-sm font-bold text-ink">
              {e.label}
            </dt>
            <dd className="flex items-baseline gap-1.5">
              <span className="sr-only">{e.label}の経験：</span>
              <span className="font-display text-[3.5rem] font-bold leading-none tracking-[0.04em] text-ink tabular-nums sm:text-[4.25rem]">
                {e.years}
              </span>
              <span className="whitespace-nowrap text-sm font-bold text-ink">
                年以上
              </span>
            </dd>
            <span
              aria-hidden
              lang="en"
              className="order-first mb-4 font-display text-xs font-bold tracking-[0.2em] text-muted"
            >
              {e.en}
            </span>
          </div>
        ))}
      </dl>
    </div>
  );
}

/**
 * 締めの「ひとつの窓口、多様な専門性」。/about のみ。黒い面と斜めの写真。
 * 文字が下から現れ、写真は黒い覆いが右へ抜けて現れる。
 */
function Closing() {
  return (
    <div
      data-reveal
      className="mt-24 grid bg-stage text-on-stage lg:grid-cols-[minmax(0,1fr)_40%]"
    >
      <div className="rv-text px-7 py-14 sm:px-12 sm:py-16 [--rv-delay:0.3s]">
        <p
          lang="en"
          className="font-display text-sm font-bold uppercase tracking-[0.25em] text-mark"
        >
          One Partner, Multiple Expertise
        </p>
        <h3 className="mt-4 text-2xl font-bold leading-snug tracking-[0.1em] sm:text-[1.75rem]">
          ひとつの窓口、多様な専門性
        </h3>
        <div className="mt-8 space-y-4 text-sm leading-[2.1] text-on-stage/80">
          <p>
            私たちはWeb・システム・アプリ・AIの専門性を掛け合わせることで、単なる制作会社ではなく、
            <strong className="font-bold text-on-stage">
              「ビジネス課題を技術で解決する開発パートナー」
            </strong>
            として価値を提供しています。
          </p>
          <p>
            Web制作からシステム・アプリ・AIまで、一つの窓口で一貫して対応できることがWEB-XR.studioの強みです。
          </p>
        </div>
      </div>
      <div className="rv-cover relative min-h-[14rem] [--rv-cover-bg:var(--stage)] [--rv-cover-delay:0.6s] lg:[clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)]">
        <Image
          src="/about/closing.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 28rem, 100vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}

export function About({
  /** Hide the section header on /about, where PageHero already shows it. */
  showHeader = true,
  /**
   * トップページは導入・入口のカード・経験年数の "summary"。
   * /about は締めの一文まで載せる "full"。
   */
  variant = "full",
}: {
  showHeader?: boolean;
  variant?: "summary" | "full";
} = {}) {
  const summary = variant === "summary";
  return (
    <section
      id="about"
      data-reveal
      className="relative isolate scroll-mt-6 overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      <SlantPlane />
      {/* ぼかした写真の帯。見出しの右から画面の右端まで伸ばし、左端を
          斜めに切る。入口のカードがこの帯の下半分に重なる。 */}
      {summary && (
        <div
          aria-hidden
          className="rv-text absolute right-0 top-24 -z-10 hidden h-[30rem] w-[60%] [--rv-delay:0.2s] overflow-hidden [clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)] sm:top-32 lg:block"
        >
          <Image
            src="/about/fv-service.webp"
            alt=""
            fill
            sizes="60vw"
            className="scale-110 object-cover blur-[8px]"
          />
          <div className="absolute inset-0 bg-white/25 dark:bg-black/45" />
        </div>
      )}

      <div className="mx-auto w-full max-w-6xl">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,28rem)_minmax(0,1fr)] lg:gap-20">
          <div className="max-w-md lg:max-w-none">
            {showHeader && (
              <SectionHeading
                eyebrow="ABOUT US"
                title="私たちについて"
                className="mb-12"
              />
            )}
            <p className="rv-title text-lg font-bold leading-[1.9] tracking-[0.14em] text-ink sm:text-xl">
              作って終わりではなく、
              <br />
              育て続けるITパートナー。
            </p>
            <div className="rv-text mt-7 space-y-4 text-sm leading-[2.1] text-ink-soft">
              <p>
                私たちは、Web・システム・アプリ・AIを専門とするエンジニア・デザイナーが集まる開発スタジオです。
              </p>
              <p>
                それぞれの専門領域を持つプロフェッショナルが連携し、企画から設計、開発、運用までワンストップで提供しています。
              </p>
            </div>
          </div>
          {/* /about では右に重ね組みの写真（透過）を置く。トップページは
              ぼかした帯が背後に来るので置かない。 */}
          {!summary && (
            <Image
              src="/about/intro.webp"
              alt=""
              width={960}
              height={1117}
              sizes="(min-width: 1024px) 32rem, 90vw"
              className="rv-up mx-auto h-auto w-full max-w-md"
            />
          )}
        </div>

        {summary && (
          <ul className="mt-14 grid gap-6 md:grid-cols-3 lg:gap-8">
            {LINKS.map((l, i) => (
              <li
                key={l.href}
                data-reveal
                className="rv-up"
                style={stagger(i, { base: 0.4 })}
              >
                <LinkCard {...l} />
              </li>
            ))}
          </ul>
        )}

        <Numbers />
        {!summary && <Closing />}
      </div>
    </section>
  );
}
