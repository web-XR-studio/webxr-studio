import Image from "next/image";
import { Section, SectionHeading } from "@/components/ui/Section";
import { stagger } from "@/lib/motion";
import team from "@/assets/photos/strengths-team.webp";

/**
 * STRENGTHS — 選ばれる理由。
 *
 * 文言はサイト内で既に述べている内容（ワンストップ・課題に合わせた技術の
 * 組み合わせ・作って終わりにしない・AI まで）を、強みとして言い直したもの。
 * 新しい実績や数字は足していない。
 *
 * ページの山場として黒い面に置く。見出しの右にチームの写真（左端を斜めに
 * 切る）を添え、4つの強みを細い線の枠で2列に並べる。
 *
 * 動き: 写真は見出しに続いて黒い覆いが右へ抜けて現れ、枠は1つずつ下から
 * 現れる（左右の列で少しずらす）。
 */
const STRENGTHS: { en: string; title: string; body: string }[] = [
  {
    en: "ONE-STOP",
    title: "4つの領域を、ひとつの窓口で",
    body: "Web・システム・アプリ・AIを、企画から設計・開発・運用まで一貫して担当します。窓口がひとつなので、領域をまたぐご相談もそのまま進められます。",
  },
  {
    en: "BEST-FIT TECHNOLOGY",
    title: "課題に合わせた最適な技術",
    body: "それぞれの領域に精通したエンジニア・デザイナーが、課題や事業フェーズに合わせて最適な技術を選び、組み合わせます。",
  },
  {
    en: "LONG-TERM PARTNER",
    title: "作って終わりにしない伴走",
    body: "公開後の運用・保守から改善のご提案まで寄り添い、事業の成長に合わせてシステムを育て続けます。",
  },
  {
    en: "AI READY",
    title: "AIまで見据えた設計",
    body: "生成AI・機械学習の知見を、既存のWeb・システム・アプリに組み込みます。いまの業務とサービスを、AIでさらに進化させます。",
  },
];

export function Strengths() {
  return (
    <Section id="strengths" tone="stage">
      <div className="mb-14 grid items-center gap-10 sm:mb-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-14">
        <SectionHeading
          eyebrow="STRENGTHS"
          title="WEB-XR.studioが選ばれる理由"
          description="Web・システム・アプリ・AIを、ひとつの窓口で。お客様の「やりたいこと」を、技術の垣根なく形にします。"
          onStage
          className="max-w-2xl"
        />
        <div className="rv-cover relative aspect-[3/2] [--rv-cover-bg:var(--stage)] [--rv-cover-delay:0.6s] lg:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]">
          <Image
            src={team}
            alt=""
            fill
            sizes="(min-width: 1024px) 30rem, 100vw"
            placeholder="blur"
            className="object-cover"
          />
        </div>
      </div>
      <ol className="grid gap-5 md:grid-cols-2 md:gap-8">
        {STRENGTHS.map(({ en, title, body }, i) => (
          <li
            key={en}
            data-reveal
            className="rv-up border border-on-stage/20 px-7 py-9 sm:px-10 sm:py-11"
            style={stagger(i % 2, { base: 0.4 })}
          >
            <div className="flex items-baseline gap-5">
              <span
                aria-hidden
                className="font-display text-[3.25rem] font-bold leading-none tracking-[0.04em] text-mark"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                lang="en"
                className="font-display text-sm font-bold tracking-[0.22em] text-on-stage/70"
              >
                {en}
              </span>
            </div>
            <h3 className="mt-7 text-lg font-bold leading-snug tracking-[0.1em] sm:text-xl">
              {title}
            </h3>
            <p className="mt-4 text-[0.8rem] leading-[2.1] text-on-stage/75 sm:text-sm">
              {body}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
