import Image, { type StaticImageData } from "next/image";
import { Section } from "@/components/ui/Section";
import { LineArrow } from "@/components/ui/SectionLink";
import { stagger } from "@/lib/motion";
import hearing from "@/assets/photos/process-01-hearing.webp";
import proposal from "@/assets/photos/process-02-proposal.webp";
import design from "@/assets/photos/process-03-design.webp";
import development from "@/assets/photos/process-04-development.webp";
import release from "@/assets/photos/process-05-release.webp";
import growth from "@/assets/photos/process-06-growth.webp";

/**
 * PROCESS — 開発の流れ。
 *
 * ご相談から運用までの6工程を、写真つきの白いカードで3列（狭い画面は
 * 1列）に並べる。写真はその工程の場面で、下端を斜めに切る。各カードの
 * 右下の線の矢印で、次の工程へ進むことを示す。
 *
 * 動き: カードは画面に入ると1枚ずつ下から現れ（横の列ごとに少しずらす）、
 * 続いて写真の白い覆いが右へ抜ける。
 */
const STEPS: { en: string; title: string; body: string; image: StaticImageData }[] = [
  {
    en: "HEARING",
    title: "ヒアリング",
    body: "事業の目的や現在の課題、実現したいことを伺います。",
    image: hearing,
  },
  {
    en: "PROPOSAL",
    title: "ご提案・お見積もり",
    body: "最適な技術・体制・進め方をご提案し、お見積もりをお出しします。",
    image: proposal,
  },
  {
    en: "DESIGN",
    title: "要件定義・設計",
    body: "必要な機能や画面、データの構造を整理し、設計にまとめます。",
    image: design,
  },
  {
    en: "DEVELOPMENT",
    title: "デザイン・開発",
    body: "UI/UXデザインと開発を進め、動くものを確かめながら形にします。",
    image: development,
  },
  {
    en: "RELEASE",
    title: "テスト・公開",
    body: "動作や品質を検証したうえで、本番環境に公開します。",
    image: release,
  },
  {
    en: "GROWTH",
    title: "運用・改善",
    body: "公開後も保守・運用と改善を続け、事業の成長を支えます。",
    image: growth,
  },
];

export function Process() {
  return (
    <Section
      id="process"
      plane="right"
      eyebrow="PROCESS"
      title="開発の流れ"
      description="ご相談から公開後の運用まで、ひとつの窓口で一貫して伴走します。"
    >
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {STEPS.map(({ en, title, body, image }, i) => (
          <li
            key={en}
            data-reveal
            className="rv-up relative flex flex-col bg-card shadow-card"
            style={stagger(i % 3, { base: 0.4 })}
          >
            <div className="rv-cover relative aspect-[3/2] [clip-path:polygon(0_0,100%_0,100%_86%,0_100%)]">
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 1024px) 23rem, (min-width: 640px) 46vw, 100vw"
                placeholder="blur"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col px-7 pb-7 pt-5">
              <p
                lang="en"
                className="flex items-baseline gap-3 font-display font-bold text-ink"
              >
                <span className="text-xs tracking-[0.22em] text-muted">STEP</span>
                <span className="text-[2.25rem] leading-none tracking-[0.06em]">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </p>
              <p
                lang="en"
                className="mt-5 font-display text-sm font-bold tracking-[0.22em] text-muted"
              >
                {en}
              </p>
              <h3 className="mt-1 text-base font-bold tracking-[0.1em] text-ink sm:text-lg">
                {title}
              </h3>
              <p className="mt-3 text-[0.8rem] leading-[2] text-ink-soft">{body}</p>
              {i < STEPS.length - 1 && (
                <LineArrow className="mt-auto self-end pt-5 text-ink" />
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
