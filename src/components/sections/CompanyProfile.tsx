import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Section, SectionHeading, SlantPlane } from "@/components/ui/Section";
import { getSiteSettings } from "@/lib/content";
import { BoxLink } from "@/components/ui/SectionLink";

/**
 * 会社概要の表。トップページと /company が共有する。
 *
 * 登記事項に絞った内容で、メールアドレスと実績年数は出さない — 前者は
 * 問い合わせページ、後者は他セクションがそれぞれ担っており、登記情報の表に
 * 混在させない。
 *
 * 表は白い大きなカードに入れ、各行はラベルの上に濃い線、値の上に淡い線を
 * 引く。見出しに続いてカードが下から現れる（トップページでは写真も、地の
 * 色の覆いが右へ抜けて現れる）。
 */

// 国税庁 法人番号公表サイトの登記情報。DB に対応する項目がなく、変更も
// 登記の変更時のみなので、定数として保持する。
const REGISTRY = {
  corporateNumber: "5020001137850",
  tradeName: "株式会社ＷＥＢ－ＸＲ．ｓｔｕｄｉｏ",
  tradeNameKana: "ウェブエックスアールスタジオ",
  // 令和2年9月25日 = 西暦2020年9月25日
  founded: "2020年9月25日",
};

/** 新しいタブで開くことを示すアイコン。説明は隣の sr-only テキストが担う。 */
function ExternalIcon() {
  return (
    <ArrowUpRight aria-hidden strokeWidth={2} className="h-3.5 w-3.5 shrink-0" />
  );
}

const linkClass =
  "inline-flex items-center gap-1 text-ink underline underline-offset-4 hover:no-underline";

export async function CompanyProfile({
  /** 住所の下に地図を出すか。 */
  showMap = true,
  /** セクション見出し。トップページはサイト共通の「COMPANY / 会社案内」。 */
  eyebrow = "PROFILE",
  title = "会社概要",
  description,
  /**
   * /company への導線と、見出し・写真を左に置く2段組。トップページでのみ
   * 使う（/company では表を主役にして1段で見せる）。
   */
  showPageLink = false,
}: {
  showMap?: boolean;
  eyebrow?: string;
  title?: string;
  description?: string;
  showPageLink?: boolean;
} = {}) {
  const settings = await getSiteSettings();

  // `href` がある行は外部リンクとして描画する。値が空の行は落とす。
  // `map: true` の行は住所の下に地図も併せて描画する。並び順はこの配列が
  // そのまま表の順序になるので、行の入れ替えはここだけを直せばよい。
  const rows: {
    label: string;
    value: string;
    href?: string;
    map?: boolean;
  }[] = [
    { label: "社名", value: REGISTRY.tradeName },
    { label: "社名（フリガナ）", value: REGISTRY.tradeNameKana },
    {
      label: "法人番号",
      value: REGISTRY.corporateNumber,
      // 国税庁 法人番号公表サイトの変更履歴ページ
      href: `https://www.houjin-bangou.nta.go.jp/henkorireki-johoto.html?selHouzinNo=${REGISTRY.corporateNumber}`,
    },
    { label: "所在地", value: settings?.address ?? "", map: showMap },
    { label: "電話番号", value: settings?.phone ?? "" },
    { label: "設立", value: REGISTRY.founded },
  ].filter((r) => r.value.trim() !== "");

  const table =
    rows.length > 0 ? (
      <dl className="text-[0.8rem] sm:text-sm">
        {rows.map((r) => (
          <div
            key={r.label}
            // ラベル列は最長「社名（フリガナ）」(8文字) に合わせた幅。
            className="grid sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-8"
          >
            <dt className="border-t border-ink pt-5 font-bold leading-[2] text-ink sm:pb-5">
              {r.label}
            </dt>
            <dd className="pb-5 pt-1 leading-[2] text-ink-soft sm:border-t sm:border-line sm:pt-5">
              {r.map ? (
                <>
                  {/* 住所テキストの下に地図を置く。住所は DB の値をそのまま
                      クエリに使うので、管理画面で住所を変えれば地図も追随
                      する。API キー不要の埋め込み。 */}
                  <p>{r.value}</p>
                  <div className="mt-4 aspect-[16/9] w-full border border-line bg-surface">
                    <iframe
                      src={`https://maps.google.com/maps?q=${encodeURIComponent(
                        r.value,
                      )}&output=embed&hl=ja&z=17`}
                      title="本店所在地の地図"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-full w-full border-0"
                    />
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      r.value,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-3 ${linkClass}`}
                  >
                    Google マップで開く
                    <ExternalIcon />
                    <span className="sr-only">（新しいタブで開きます）</span>
                  </a>
                </>
              ) : r.href ? (
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {r.value}
                  <ExternalIcon />
                  <span className="sr-only">
                    （国税庁 法人番号公表サイト・新しいタブで開きます）
                  </span>
                </a>
              ) : (
                r.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    ) : (
      <p className="text-center text-sm text-muted">
        会社情報は管理画面から登録できます。
      </p>
    );

  const card = (
    <div className="bg-card px-6 pb-12 pt-8 shadow-card sm:px-12 sm:pb-14 sm:pt-12">
      {table}
    </div>
  );

  // /company: 表を主役に、1段で見せる。
  if (!showPageLink) {
    return (
      <Section
        id="profile"
        plane="left"
        eyebrow={eyebrow}
        title={title}
        description={description}
      >
        <div className="rv-up">{card}</div>
      </Section>
    );
  }

  // トップページ: 左に見出しと写真、右に表。表のカードの下端にボタンを
  // またがせる。
  return (
    <section
      id="profile"
      data-reveal
      className="relative isolate scroll-mt-6 overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      <SlantPlane />
      <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
          />
          {/* 本社ビルの写真ではなく、オフィス街のイメージ。右端を斜めに切る。 */}
          <div className="rv-cover relative mt-12 hidden aspect-[4/5] cut-r [--rv-cover-bg:var(--background)] [--rv-cover-delay:0.6s] lg:block">
            <Image
              src="/about/fv-company.webp"
              alt=""
              fill
              // 横長の写真を縦長の枠で切り抜くため、枠の幅ではなく
              // 「枠の高さ × 写真の横縦比」ぶんの解像度が要る。
              sizes="(min-width: 1024px) 60rem, 1px"
              className="object-cover object-[58%_50%]"
            />
          </div>
        </div>
        <div className="rv-up">
          {card}
          <div className="relative -mt-[1.625rem] flex justify-center">
            <BoxLink href="/company">
              VIEW MORE
              <span className="sr-only">：会社案内を詳しく見る</span>
            </BoxLink>
          </div>
        </div>
      </div>
    </section>
  );
}
