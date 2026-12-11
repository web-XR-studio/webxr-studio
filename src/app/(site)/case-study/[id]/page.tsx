import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { LineArrow } from "@/components/ui/SectionLink";
import { clientLabel, Stack } from "@/components/sections/CaseStudies";
import { WorkGallery } from "@/components/sections/WorkGallery";
import { getPortfolioItem } from "@/lib/content";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const item = await getPortfolioItem(Number(id));
  if (!item) return { title: "お客様事例" };
  return {
    title: item.title,
    description: item.description || item.review || undefined,
  };
}

/** 各ブロックの小見出し。黄色の短い斜線を添える。 */
function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-xs font-bold tracking-[0.12em] text-ink">
      <span aria-hidden className="h-4 w-1 skew-x-[20deg] bg-mark" />
      {children}
    </p>
  );
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const numId = Number(id);
  // 数値でない ID（/case-study/abc など）もここで 404 にする。
  if (!Number.isInteger(numId)) notFound();

  const item = await getPortfolioItem(numId);
  if (!item) notFound();

  const client = clientLabel(item);

  return (
    <>
      {/* 第1セクションは一覧ページと同じ、事例に依らない紹介文。案件名や業界など
          事例ごとの情報はすべて下の第2セクションに置く（パンくずの末尾だけは
          どの事例にいるかを示すため案件名にする）。 */}
      <PageHero
        en="CASE STUDY"
        title="お客様事例"
        description="課題の整理からデザイン、開発、その後の運用まで。お客様と伴走して形にしたプロジェクトと、いただいた声をご紹介します。"
        image="/about/fv-case-study.webp"
        trail={[{ label: "お客様事例", href: "/case-study" }]}
        current={item.title}
      />

      <Section plane="left">
        <div className="mx-auto max-w-3xl space-y-14 text-left">
          {/* 案件名と業界。掲載が実績の一部である旨は、一覧と同じくここでも
              伝える。 */}
          <div className="rv-text">
            <p className="text-xs leading-relaxed text-muted">
              こちらでご紹介しているのは、2026年に当社が制作した実績の一部です。
            </p>
            {item.industry && (
              <p className="mt-8">
                <span className="inline-block border border-ink px-3 py-1 text-xs font-bold tracking-[0.1em] text-ink">
                  {item.industry}
                </span>
              </p>
            )}
            <h2 className="mt-4 text-2xl font-bold leading-snug tracking-[0.08em] text-ink sm:text-[1.75rem]">
              {item.title}
            </h2>
          </div>

          {/* お客様のお写真を最上部に。制作物より先に人が見えるようにする。
              写真は事例ごとに縦横比が違うため切り抜かず、余白には同じ写真を
              ぼかして敷く（同じ URL・同じ sizes なので追加の通信はない）。 */}
          {(item.imageUrl || client || item.review) && (
            <div
              data-reveal
              className="rv-up overflow-hidden bg-card shadow-card [--rv-delay:0.3s]"
            >
              {item.imageUrl && (
                <div className="relative flex justify-center overflow-hidden bg-surface-2 p-5 sm:p-8">
                  <Image
                    src={item.imageUrl}
                    alt=""
                    aria-hidden
                    fill
                    sizes="(min-width: 768px) 34rem, 90vw"
                    className="scale-125 object-cover opacity-50 blur-2xl"
                  />
                  <Image
                    src={item.imageUrl}
                    alt={client || "お客様"}
                    width={900}
                    height={1207}
                    sizes="(min-width: 768px) 34rem, 90vw"
                    // バナーのすぐ下に来る、LCP になりやすい画像。遅延させない。
                    loading="eager"
                    // 高さは比率に追従させ、余白を出さない。
                    className="relative h-auto w-full max-w-[22rem] shadow-btn sm:max-w-[28rem] md:max-w-[34rem]"
                  />
                </div>
              )}

              {(client || item.review) && (
                <div className="p-7 sm:p-10">
                  {client && (
                    <>
                      <Label>お客様</Label>
                      <p className="mt-3 text-lg font-bold tracking-[0.08em] text-ink">
                        {client}
                      </p>
                      {item.industry && (
                        <p className="mt-1 text-sm text-muted">
                          {item.industry}
                        </p>
                      )}
                    </>
                  )}

                  {/* お客様の声はお名前のすぐ下に。誰の言葉かが分かるようにする。 */}
                  {item.review && (
                    <figure
                      className={client ? "mt-8 border-t border-line pt-8" : ""}
                    >
                      <Label>お客様の声</Label>
                      <blockquote className="relative mt-5 pl-10 sm:pl-12">
                        <span
                          aria-hidden
                          className="absolute left-0 top-[-0.3em] font-display text-6xl font-bold leading-none text-mark"
                        >
                          &ldquo;
                        </span>
                        <p className="whitespace-pre-line text-sm leading-[2.1] text-ink-soft">
                          {item.review}
                        </p>
                      </blockquote>
                    </figure>
                  )}
                </div>
              )}
            </div>
          )}

          {/* 制作物。ギャラリーがあれば切り替え表示、無ければ単一画像。 */}
          {(item.gallery ?? []).length > 0 ? (
            <div>
              <WorkGallery items={item.gallery} />
            </div>
          ) : (
            item.workImageUrl && (
              <div>
                <Label>制作物</Label>
                <Image
                  src={item.workImageUrl}
                  alt=""
                  aria-hidden
                  width={1000}
                  height={7182}
                  sizes="(min-width: 768px) 48rem, 100vw"
                  className="mt-4 h-auto w-full border border-line"
                />
              </div>
            )
          )}

          {/* 公開中のサイト。URL をそのまま出し、新しいタブで開く。 */}
          {item.link && (
            <div>
              <Label>URL</Label>
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block break-all text-sm font-bold text-ink underline underline-offset-4 hover:no-underline"
              >
                {item.link}
              </a>
            </div>
          )}

          {item.description && (
            <div>
              <Label>プロジェクト概要</Label>
              <p className="mt-4 whitespace-pre-line text-sm leading-[2.1] text-ink-soft">
                {item.description}
              </p>
            </div>
          )}

          {(item.tags ?? []).length > 0 && (
            <div>
              <Label>技術スタック</Label>
              <div className="mt-4">
                <Stack tags={item.tags ?? []} />
              </div>
            </div>
          )}

          <div className="border-t border-line pt-10">
            {/* 一覧へ戻る。線の矢印を左向きにして、サイト共通の黒いボタンに。 */}
            <Link
              href="/case-study"
              className="btn-fill group inline-flex min-h-[3.25rem] min-w-[13rem] items-center gap-6 bg-btn px-6 py-3 text-sm font-bold tracking-[0.2em] text-on-btn shadow-btn focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              {/* 戻る向きなので、ホバーでは左へ動かす。 */}
              <LineArrow className="-scale-x-100 transition-transform duration-200 ease-out group-hover:-translate-x-2.5" />
              お客様事例の一覧へ
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
