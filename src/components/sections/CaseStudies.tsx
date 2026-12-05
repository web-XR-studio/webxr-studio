import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { LineArrow, SectionLink } from "@/components/ui/SectionLink";
import { AvatarFallback } from "@/components/ui/AvatarFallback";
import type { Portfolio } from "@/db/schema";
import { cn } from "@/lib/utils";
import { stagger } from "@/lib/motion";

/**
 * お客様事例の一覧。カードをクリックすると個別ページ（/case-study/[id]）へ遷移する。
 *
 * カード: 上に画像、下の白い面に 業界 / 案件名 / お客様の声（抜粋）/
 * 企業名・お名前、右下に線の矢印。技術スタックは /case-study のみ
 * （トップページは概要に絞る）。
 *
 * 動き: カードは1枚ずつ、画面に入ると下から上がり（横の列ごとに少しずらす）、
 * 白い覆いが右へ抜けて現れる。ホバーで写真が少し拡大し、矢印が右へ動く。
 */

/** 企業名と個人名を組み立てる。企業名が空なら個人名のみ。 */
export function clientLabel(item: Portfolio): string {
  const company = item.companyName?.trim() ?? "";
  const person = item.clientName?.trim() ?? "";
  if (company && person) return `${company}　${person}`;
  return company || person;
}

export function Stack({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <li
          key={t}
          className="border border-line bg-surface px-2.5 py-1 text-[0.7rem] text-ink-soft"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

export function CaseStudies({
  items,
  /** 一覧の上に出す一文。掲載が実績の一部である旨を伝える。 */
  description,
  /** トップページではセクション見出しを出す（/case-study は PageHero が担う）。 */
  eyebrow,
  title,
  /**
   * 表示する最大件数。指定がなければ全件。
   * 事例が増えてもトップページの見た目が崩れないようにするための上限。
   */
  limit,
  /** 一覧の下に置く /case-study への導線。 */
  pageLink,
  /**
   * 広い画面での列数。既定の 3。
   */
  columns = 3,
  /**
   * カードに技術スタックを載せるか。/case-study では出し、トップページでは
   * 概要に絞るため出さない。
   */
  showStack = true,
}: {
  items: Portfolio[];
  description?: string;
  eyebrow?: string;
  title?: string;
  limit?: number;
  pageLink?: boolean;
  columns?: 3 | 4;
  showStack?: boolean;
}) {
  if (items.length === 0) return null;

  const shown = limit ? items.slice(0, limit) : items;
  const sizes =
    columns === 4
      ? "(min-width: 1024px) 17rem, (min-width: 640px) 50vw, 100vw"
      : "(min-width: 1024px) 22rem, (min-width: 640px) 50vw, 100vw";

  return (
    <Section
      id="case-study"
      plane="left"
      eyebrow={eyebrow}
      title={title}
      description={description}
    >
      {/* クラス名は静的に書く。Tailwind は文字列連結で組み立てたクラスを
          検出できず、スタイルが生成されないため。 */}
      <ul
        className={cn(
          "grid gap-6 text-left sm:grid-cols-2 lg:gap-x-10 lg:gap-y-10",
          columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
        )}
      >
        {shown.map((item, i) => {
          const src = item.imageUrl || item.thumbnailUrl || item.workImageUrl;
          const client = clientLabel(item);
          return (
            <li
              key={item.id}
              data-reveal
              className="rv-up"
              style={stagger(i % columns, { base: 0.4 })}
            >
              <Link
                href={`/case-study/${item.id}`}
                className="group rv-cover flex h-full flex-col bg-card shadow-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                {/* 一覧のサムネイルはお客様のお写真。無ければサムネイル指定、
                    それも無ければ制作物画像を使い、いずれも無ければ既定の
                    アバターを出す。写真は切り抜かず、余白には同じ写真を
                    ぼかして敷く。 */}
                {src ? (
                  <div className="relative aspect-[3/2] overflow-hidden bg-surface-2">
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes={sizes}
                      className="scale-125 object-cover opacity-60 blur-2xl"
                    />
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes={sizes}
                      className="object-contain transition-transform duration-500 ease-quart group-hover:scale-110"
                    />
                  </div>
                ) : (
                  <AvatarFallback className="aspect-[3/2] w-full" />
                )}

                <div className="flex flex-1 flex-col px-6 pb-6 pt-6 sm:px-7">
                  {item.title && (
                    <h3 className="text-sm font-bold leading-[1.8] tracking-[0.06em] text-ink">
                      {item.title}
                    </h3>
                  )}
                  {item.review && (
                    <p className="mt-3 line-clamp-3 text-[0.8rem] leading-[1.9] text-ink-soft">
                      「{item.review}」
                    </p>
                  )}
                  {showStack && (item.tags ?? []).length > 0 && (
                    <div className="mt-4">
                      <Stack tags={item.tags ?? []} />
                    </div>
                  )}
                  <div className="mt-auto flex items-end justify-between gap-4 pt-5">
                    <p className="min-w-0 text-[0.7rem] leading-[1.8] tracking-[0.06em] text-muted">
                      {client && <span className="block truncate">{client}</span>}
                      {item.industry && (
                        <span className="block truncate">{item.industry}</span>
                      )}
                    </p>
                    <LineArrow className="mb-1.5 text-ink transition-transform duration-200 ease-out group-hover:translate-x-2.5" />
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      {pageLink && (
        <SectionLink href="/case-study">お客様事例をすべて見る</SectionLink>
      )}
    </Section>
  );
}
