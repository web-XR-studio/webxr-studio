import Image from "next/image";
import { Section, SectionHeading, SlantPlane } from "@/components/ui/Section";
import type { Faq as FaqItem } from "@/db/schema";
import { BoxLink } from "@/components/ui/SectionLink";
import { cn } from "@/lib/utils";
import { stagger } from "@/lib/motion";
import support from "@/assets/photos/faq-support.webp";

/**
 * よくある質問。<details> の開閉をそのまま使うので JS は要らない。開閉は
 * その場で切り替わる。質問の枠は、画面に入ると1つずつ下から現れる。
 */
export function Faq({
  faqs,
  /** /faq では PageHero が同じ見出しを出すため抑制する。 */
  showHeader = true,
}: {
  faqs: FaqItem[];
  showHeader?: boolean;
}) {
  if (faqs.length === 0) return null;

  const list = (
    <div className={cn("space-y-4", !showHeader && "mx-auto max-w-4xl")}>
      {faqs.map((f, i) => (
        <details
          key={f.id}
          data-reveal
          className="group rv-up bg-card shadow-card"
          style={stagger(i % 5, { base: 0.4, step: 0.08 })}
        >
          <summary className="flex cursor-pointer list-none items-center gap-5 px-6 py-5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink sm:gap-6 sm:px-8 sm:py-6">
            <span
              aria-hidden
              lang="en"
              className="shrink-0 font-display text-2xl font-bold leading-none text-ink"
            >
              Q.
            </span>
            <span className="flex-1 text-sm font-bold leading-[1.9] tracking-[0.06em] text-ink sm:text-[0.95rem]">
              {f.question}
            </span>
            {/* 閉じているときは「＋」、開いているときは「－」。 */}
            <span aria-hidden className="relative h-4 w-4 shrink-0 text-ink">
              <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
              <span className="absolute left-1/2 top-0 h-4 w-px bg-current group-open:hidden" />
            </span>
          </summary>
          <div className="flex gap-5 px-6 pb-7 sm:gap-6 sm:px-8 sm:pb-8">
            <span
              aria-hidden
              lang="en"
              className="shrink-0 pt-5 font-display text-2xl font-bold leading-none text-muted"
            >
              A.
            </span>
            <p className="flex-1 border-t border-line pt-5 text-[0.8rem] leading-[2.1] text-ink-soft sm:text-sm">
              {f.answer}
            </p>
          </div>
        </details>
      ))}
    </div>
  );

  // /faq: 見出しは PageHero が担うので、質問だけを中央に。
  if (!showHeader) {
    return (
      <Section id="faq" plane="left">
        {list}
      </Section>
    );
  }

  // トップページ: 左に見出しと一覧への導線（スクロールしても残す）、右に
  // 質問。はみ出しの切り取りは overflow-clip（hidden だと sticky が効かない）。
  //
  // 質問に答える人の写真: 広い画面（xl）では質問の右に3列目として縦長で
  // 置き、見出しと同じく残す。質問が少なくても左右の高さが釣り合う。
  // 狭い画面では見出しと質問の間に横長で置き、2列の中くらいの幅（lg）
  // では置く場所がないので出さない。
  return (
    <section
      id="faq"
      data-reveal
      className="relative isolate scroll-mt-6 overflow-clip px-5 py-24 sm:px-8 sm:py-32"
    >
      <SlantPlane />
      <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[minmax(0,22rem)_minmax(0,1fr)_15rem] xl:gap-12">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="FAQ"
            title="よくある質問"
            description="お問い合わせの前に、よくいただくご質問をまとめました。"
          />
          <div className="rv-text mt-10 [--rv-delay:0.6s]">
            <BoxLink href="/faq">
              VIEW MORE
              <span className="sr-only">：よくある質問をすべて見る</span>
            </BoxLink>
          </div>
        </div>
        <div className="rv-cover relative aspect-[4/3] max-w-md [--rv-cover-bg:var(--background)] [--rv-cover-delay:0.8s] lg:hidden xl:sticky xl:top-28 xl:order-last xl:block xl:aspect-[4/5] xl:max-w-none xl:self-start">
          <Image
            src={support}
            alt=""
            fill
            sizes="(min-width: 1280px) 15rem, 28rem"
            placeholder="blur"
            className="object-cover object-[50%_35%]"
          />
        </div>
        {list}
      </div>
    </section>
  );
}
