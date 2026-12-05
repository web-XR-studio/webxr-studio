import Image from "next/image";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";

type Crumb = { label: string; href: string };

/**
 * 下層ページの冒頭。ヘッダーの下に、左端から伸びる黒い面（右端は斜めに
 * 切る）を置き、大きな英字・日本語の見出し（h1）・パンくずを載せる。写真は
 * 右寄せで、左端を斜めに切り、黒い面の右下に重ねる。
 *
 * パンくずは同じ内容を構造化データ（BreadcrumbList）でも出す。
 *
 * 読み込み時に、黒い面が左から滑り込み、中の文字が少し下から現れ、
 * 最後に写真が下から上がってくる（globals.css の op-banner など）。
 */
export function PageHero({
  en,
  title,
  description,
  image,
  trail = [],
  current,
}: {
  en: string;
  title: string;
  description?: string;
  /** 右下に重ねる写真（public 配下のパス）。 */
  image?: string;
  /** パンくずの中間の階層。HOME と現在のページは自動で付く。 */
  trail?: Crumb[];
  /** パンくずの末尾に出す名前。既定は title。 */
  current?: string;
}) {
  const last = current ?? title;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: "HOME", item: `${SITE_URL}/` },
      ...trail.map((c) => ({ name: c.label, item: `${SITE_URL}${c.href}` })),
      { name: last },
    ].map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
  };

  return (
    // 上の余白はヘッダー（h-20 / lg:h-[8.75rem]）の分。
    <section className="relative pt-20 lg:pt-[8.75rem]">
      {/* 黒い面。文字の左端は、下のセクションの本文の左端に揃える
          （中身の幅 72rem を画面の中央に置いたときの左端）。 */}
      <div className="banner-black op-banner relative bg-stage text-on-stage md:w-[78%] lg:w-[76%]">
        <div className="op-banner-text flex min-h-[17rem] flex-col px-5 pb-8 pt-14 sm:px-8 sm:pt-20 md:min-h-[20.5rem] md:pr-[12%] md:pl-[max(2rem,calc((100vw-72rem)/2))]">
          <p
            lang="en"
            aria-hidden
            className="break-words font-display text-[2.75rem] font-bold uppercase leading-none tracking-[0.13em] sm:text-[3.75rem]"
          >
            {en}
          </p>
          <h1 className="mt-6 text-sm font-medium tracking-[0.12em] sm:text-[0.95rem]">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-xl text-sm leading-[2] text-on-stage/75">
              {description}
            </p>
          )}

          <nav aria-label="パンくずリスト" className="mt-auto pt-12">
            <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tracking-[0.08em] text-on-stage/55">
              <li>
                <Link
                  href="/"
                  lang="en"
                  className="font-display text-[0.8rem] tracking-[0.12em] hover:text-on-stage"
                >
                  HOME
                </Link>
              </li>
              {trail.map((c) => (
                <li key={c.href} className="flex items-center gap-3">
                  <Sep />
                  <Link href={c.href} className="hover:text-on-stage">
                    {c.label}
                  </Link>
                </li>
              ))}
              <li className="flex min-w-0 items-center gap-3">
                <Sep />
                <span aria-current="page" className="truncate text-on-stage/80">
                  {last}
                </span>
              </li>
            </ol>
          </nav>
        </div>
      </div>

      {image && (
        // 黒い面の右下に重ねる写真。左端を斜めに切る。
        <div className="op-photo relative z-10 -mt-8 ml-auto aspect-[16/9] w-[88%] [clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)] md:-mt-[9.5rem] md:aspect-auto md:h-[16.25rem] md:w-[50%] md:[clip-path:polygon(10%_0,100%_0,100%_100%,0_100%)] lg:w-[47%]">
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 47vw, (min-width: 768px) 50vw, 88vw"
            className="object-cover"
          />
        </div>
      )}

      <script
        type="application/ld+json"
        // `<` はエスケープして、文字列中の `</script>` で閉じられないようにする。
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </section>
  );
}

function Sep() {
  return (
    <span aria-hidden className="text-on-stage/40">
      &gt;
    </span>
  );
}
