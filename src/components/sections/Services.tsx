import Image from "next/image";
import Link from "next/link";
import { SectionHeading, SlantPlane } from "@/components/ui/Section";
import { DOMAINS } from "@/components/sections/ServiceDetail";
import { BoxLink, LineArrow } from "@/components/ui/SectionLink";
import { stagger } from "@/lib/motion";

// 広い画面での置き場所。左の列は見出しの下から、右の列は見出しと同じ
// 高さから始め、カードを互い違いに並べる（各カードが2行ぶんを占め、1行
// ずつずれていく）。Tailwind が拾えるよう、クラス名はそのまま書く。
const PLACE = [
  "lg:col-start-2 lg:row-start-1 lg:row-span-2",
  "lg:col-start-1 lg:row-start-2 lg:row-span-2",
  "lg:col-start-2 lg:row-start-3 lg:row-span-2",
  "lg:col-start-1 lg:row-start-4 lg:row-span-2",
];

/**
 * トップページのサービス紹介。
 *
 * /service と同じ4領域を、写真つきの白いカードで互い違いに並べる。カード
 * 全体が /service の該当箇所へのリンクで、左下の「相談する」だけは
 * お問い合わせ（対応サービスを選択済み）へ飛ぶ。
 *
 * 動き: カードは1枚ずつ、画面に入ると下から上がり、白い覆いが右へ抜けて
 * 中身が現れる。ホバーで写真が少し拡大し、右下の矢印が右へ動く。
 */
export function Services() {
  return (
    <section
      id="services"
      data-reveal
      className="relative isolate scroll-mt-6 overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      <SlantPlane />
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-10">
          <SectionHeading
            eyebrow="SERVICE"
            title="サービス"
            description="Web・システム・アプリ・AIを組み合わせ、企画から設計、開発、運用まで一貫してサポートします。"
            className="mb-6 lg:col-start-1 lg:row-start-1 lg:mb-0 lg:pr-6"
          />

          {DOMAINS.map((d, i) => {
            const [first, ...rest] = d.en.split(" ");
            return (
              <article
                key={d.slug}
                data-reveal
                style={stagger(i % 2, { base: 0.4, step: 0.15 })}
                className={`group rv-up rv-cover relative grid self-start bg-card shadow-card sm:min-h-[22.5rem] sm:grid-cols-[44%_minmax(0,1fr)] ${PLACE[i]}`}
              >
                <div className="relative aspect-[16/9] overflow-hidden sm:aspect-auto sm:[clip-path:polygon(0_0,100%_0,70%_100%,0_100%)]">
                  <Image
                    src={d.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 15rem, (min-width: 640px) 44vw, 100vw"
                    placeholder="blur"
                    className="object-cover transition-transform duration-500 ease-quart group-hover:scale-110"
                  />
                </div>

                <div className="flex flex-col px-7 pb-7 pt-7 sm:py-9 sm:pl-2 sm:pr-8">
                  <h3 className="text-xs font-bold tracking-[0.1em] text-ink">
                    {d.formService}
                  </h3>
                  {/* 英字の見出しがカード全体のリンク（擬似要素で全面に広げる）。 */}
                  <Link
                    href={`/service#${d.slug}`}
                    lang="en"
                    className="mt-4 font-display text-[1.75rem] font-bold uppercase leading-[1.1] tracking-[0.12em] text-ink after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink sm:text-[1.9rem]"
                  >
                    {first}
                    <br />
                    {rest.join(" ")}
                    <span className="sr-only">：{d.title}の詳細</span>
                  </Link>
                  <p className="jp-phrase mt-5 text-[0.8rem] leading-[2] text-ink-soft">
                    {d.lead}
                  </p>
                  <div className="mt-auto flex items-end justify-between gap-4 pt-6">
                    {/* 全面のリンクより手前に出して、単独で押せるようにする。 */}
                    <Link
                      href={`/contact?service=${encodeURIComponent(d.formService)}#service`}
                      className="relative z-10 text-xs font-bold text-ink underline underline-offset-4 hover:no-underline"
                    >
                      このサービスを相談する
                    </Link>
                    <LineArrow className="mb-1 text-ink transition-transform duration-200 ease-out group-hover:translate-x-2.5" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 flex justify-center lg:justify-end">
          <BoxLink href="/service">
            VIEW MORE
            <span className="sr-only">：サービスをすべて見る</span>
          </BoxLink>
        </div>
      </div>
    </section>
  );
}
