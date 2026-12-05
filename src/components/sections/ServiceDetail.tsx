import Image, { type StaticImageData } from "next/image";
import { Section } from "@/components/ui/Section";
import { BoxLink, LineArrow } from "@/components/ui/SectionLink";
import { stagger } from "@/lib/motion";
import serviceWeb from "@/assets/photos/service-web.webp";
import serviceSystem from "@/assets/photos/service-system.webp";
import serviceApp from "@/assets/photos/service-app.webp";
import serviceAi from "@/assets/photos/service-ai.webp";

/**
 * SERVICE — the four development domains in depth.
 *
 * Editorial copy rather than DB-driven, so it lives here as a typed constant;
 * move it to a table if it ever needs to be admin-editable. The top page's
 * `Services` section summarises the same four domains as cards.
 */

export type Domain = {
  en: string;
  /** Short verb-phrase headline, e.g.「Webで「届ける」」. */
  title: string;
  lead: string;
  /** Flat list of offerings. */
  services: string[];
  /** Industry-specific project examples. */
  industries: { name: string; items: string[] }[];
  /** 領域の写真（クレジットは README）。 */
  image: StaticImageData;
  /**
   * お問い合わせフォームの「対応サービス」に渡す値。
   * `Contact` の SERVICES と文字列が一致している必要がある。
   */
  formService: string;
  /**
   * /service 上のカードに振る id。トップページのサービス紹介やフッターから
   * `/service#<slug>` で直接飛んでくる。
   */
  slug: string;
};

export const DOMAINS: Domain[] = [
  {
    en: "WEB DEVELOPMENT",
    image: serviceWeb,
    formService: "Web制作",
    slug: "web",
    title: "Webで「届ける」",
    lead: "企業やサービスの魅力を伝え、集客・販売・採用・顧客との接点を生み出すWebサービスを開発します。",
    services: [
      "コーポレートサイト",
      "サービスサイト",
      "採用サイト",
      "ランディングページ（LP）",
      "ECサイト",
      "ポータルサイト",
      "予約・問い合わせサイト",
      "会員サイト・マイページ",
      "WordPress・CMS構築",
      "Shopify・EC-CUBE・WooCommerce",
      "SEO・アクセス解析",
      "Web広告・マーケティング",
      "CRM・外部サービス連携",
      "AIチャットボット導入",
    ],
    industries: [
      {
        name: "医療・ヘルスケア",
        items: [
          "クリニック・医院サイト",
          "医療サービスLP",
          "診療・予約サイト",
          "医療機関向けSEOサイト",
        ],
      },
      {
        name: "建築・建設",
        items: [
          "建設会社・工務店サイト",
          "施工事例サイト",
          "住宅・建築商品LP",
          "3D・VRビジュアライゼーション",
        ],
      },
      {
        name: "不動産",
        items: [
          "不動産会社サイト",
          "物件検索ポータル",
          "物件販売LP",
          "内見予約サイト",
        ],
      },
      {
        name: "教育",
        items: [
          "学校・スクールサイト",
          "オンライン講座サイト",
          "LMS・会員サイト",
          "教育サービスLP",
        ],
      },
      {
        name: "人材・採用",
        items: ["採用サイト", "求人サイト", "採用LP", "応募・エントリーサイト"],
      },
      {
        name: "小売・EC",
        items: [
          "Shopify",
          "EC-CUBE",
          "WooCommerce",
          "ブランドEC・キャンペーンサイト",
        ],
      },
      {
        name: "ホテル・旅行",
        items: [
          "ホテル公式サイト",
          "宿泊予約サイト",
          "観光情報サイト",
          "多言語Webサイト",
        ],
      },
    ],
  },
  {
    en: "SYSTEM DEVELOPMENT",
    image: serviceSystem,
    formService: "システム開発",
    slug: "system",
    title: "システムで「支える」",
    lead: "企業の業務を効率化し、顧客・商品・データ・業務プロセスをつなぐ業務システムを開発します。",
    services: [
      "CRM・顧客管理システム",
      "ERP・基幹システム",
      "業務管理システム",
      "予約・受付システム",
      "会員管理システム",
      "在庫・商品管理システム",
      "生産管理システム",
      "受発注管理システム",
      "ワークフロー・申請システム",
      "管理画面・ダッシュボード",
      "API開発・外部サービス連携",
      "データベース設計・開発",
      "BI・データ分析",
      "業務自動化",
    ],
    industries: [
      {
        name: "医療・ヘルスケア",
        items: [
          "患者・顧客管理",
          "予約管理",
          "医療機関向けCRM",
          "問い合わせ管理",
        ],
      },
      {
        name: "建築・建設",
        items: [
          "建築・施工管理",
          "顧客管理CRM",
          "見積・案件管理",
          "工程・進捗管理",
        ],
      },
      {
        name: "不動産",
        items: [
          "物件管理システム",
          "顧客管理CRM",
          "内見予約管理",
          "契約・営業管理",
        ],
      },
      {
        name: "教育",
        items: ["LMS", "生徒・受講者管理", "講座・教材管理", "出席・成績管理"],
      },
      {
        name: "人材・採用",
        items: [
          "ATS・採用管理",
          "求職者管理",
          "求人管理",
          "AIマッチングシステム",
        ],
      },
      {
        name: "製造業",
        items: ["ERP", "生産管理", "在庫管理", "品質管理", "BIダッシュボード"],
      },
      {
        name: "物流・運輸",
        items: [
          "配送管理",
          "車両・フリート管理",
          "荷物追跡",
          "物流ダッシュボード",
        ],
      },
    ],
  },
  {
    en: "APP DEVELOPMENT",
    image: serviceApp,
    formService: "アプリ開発",
    slug: "app",
    title: "アプリで「つなぐ」",
    lead: "ユーザーとサービス、企業と顧客、現場と管理者をつなぐスマートフォン・モバイルアプリを開発します。",
    services: [
      "iOSアプリ",
      "Androidアプリ",
      "クロスプラットフォームアプリ",
      "業務用モバイルアプリ",
      "会員アプリ",
      "EC・ショッピングアプリ",
      "予約・Bookingアプリ",
      "マッチングアプリ",
      "SNS・コミュニティアプリ",
      "GPS・位置情報アプリ",
      "Push通知",
      "決済・会員システム連携",
      "Web・API・CRM連携",
    ],
    industries: [
      {
        name: "医療・ヘルスケア",
        items: [
          "健康管理アプリ",
          "予約アプリ",
          "患者向けアプリ",
          "医療スタッフ向け業務アプリ",
        ],
      },
      {
        name: "不動産",
        items: [
          "物件検索アプリ",
          "内見予約アプリ",
          "入居者向けアプリ",
          "不動産営業支援アプリ",
        ],
      },
      {
        name: "教育",
        items: [
          "学習アプリ",
          "オンライン授業アプリ",
          "学生・講師向けアプリ",
          "AI学習アプリ",
        ],
      },
      {
        name: "人材・採用",
        items: [
          "求人検索アプリ",
          "求職者向けアプリ",
          "採用管理アプリ",
          "AI求人マッチングアプリ",
        ],
      },
      {
        name: "小売・EC",
        items: [
          "ECアプリ",
          "会員・ポイントアプリ",
          "ショッピングアプリ",
          "店舗連携アプリ",
        ],
      },
      {
        name: "フィットネス・スポーツ",
        items: [
          "フィットネスアプリ",
          "トレーニング管理アプリ",
          "会員アプリ",
          "スポーツチーム管理アプリ",
        ],
      },
      {
        name: "ホテル・旅行",
        items: [
          "ホテル予約アプリ",
          "旅行予約アプリ",
          "観光ガイドアプリ",
          "デジタルチェックインアプリ",
        ],
      },
      {
        name: "物流・運輸",
        items: [
          "配送管理アプリ",
          "ドライバーアプリ",
          "荷物追跡アプリ",
          "車両管理アプリ",
        ],
      },
    ],
  },
  {
    en: "AI DEVELOPMENT",
    image: serviceAi,
    formService: "AI開発",
    slug: "ai",
    title: "AIで「進化させる」",
    lead: "生成AI・機械学習・データ分析・AI自動化を既存のWeb・システム・アプリに組み込み、企業の業務とサービスをさらに進化させます。",
    services: [
      "AIチャットボット",
      "AIアシスタント",
      "AIエージェント",
      "生成AIシステム",
      "RAG・社内ナレッジ検索",
      "AIレコメンド",
      "AIマッチング",
      "AI画像認識・画像解析",
      "OCR・文書解析",
      "AIデータ分析",
      "需要予測・予測分析",
      "AI業務自動化",
      "AI × CRM / ERP",
      "AI × Web / App",
    ],
    industries: [
      {
        name: "医療・ヘルスケア",
        items: [
          "AI問い合わせ対応",
          "医療・健康相談AI",
          "医療文書の要約",
          "FAQ・ナレッジ検索AI",
        ],
      },
      {
        name: "不動産",
        items: [
          "AI物件検索",
          "物件レコメンド",
          "AI顧客マッチング",
          "物件情報自動生成",
        ],
      },
      {
        name: "教育",
        items: ["AIチューター", "AI講師", "教材生成AI", "個別最適化学習"],
      },
      {
        name: "人材・採用",
        items: [
          "AI求人マッチング",
          "履歴書・職務経歴書解析",
          "AI採用アシスタント",
          "求人文章生成AI",
        ],
      },
      {
        name: "小売・EC",
        items: [
          "AI商品レコメンド",
          "AI接客チャット",
          "商品説明自動生成",
          "需要予測・購買分析",
        ],
      },
      {
        name: "製造業",
        items: ["AI品質検査", "画像認識", "設備異常検知", "生産・需要予測"],
      },
      {
        name: "物流・運輸",
        items: [
          "配送ルート最適化",
          "需要予測",
          "物流データ分析",
          "AI業務自動化",
        ],
      },
    ],
  },
];

/** The four domains summarised for the closing one-stop block. */
const ONE_STOP: { en: string; role: string }[] = [
  { en: "WEB", role: "集客・情報発信・顧客接点" },
  { en: "SYSTEM", role: "業務管理・データ・業務効率化" },
  { en: "APP", role: "顧客・社員・現場との接点" },
  { en: "AI", role: "自動化・分析・予測・新しい価値" },
];

/** カードの中の小見出し。英字の短い札と日本語。 */
function Label({ en, children }: { en: string; children: React.ReactNode }) {
  return (
    <h4 className="flex items-center gap-4 text-sm font-bold tracking-[0.1em] text-ink">
      {children}
      <span aria-hidden className="h-px w-10 bg-ink" />
      <span lang="en" className="font-display text-xs tracking-[0.22em] text-muted">
        {en}
      </span>
    </h4>
  );
}

/**
 * /service の本文。動き: 導入文に続いて4領域の目次のカードが順に現れ、
 * 領域ごとの大きなカードは画面に入ると1枚ずつ下から上がり、写真が白い
 * 覆いの抜けとともに現れる。ONE-STOP の枠も順に現れる。
 */
export function ServiceDetail() {
  return (
    <>
      <Section id="services" plane="left">
        <div className="rv-text max-w-3xl">
          <p className="text-lg font-bold leading-[1.9] tracking-[0.12em] text-ink sm:text-xl">
            株式会社WEB-XR.studioは、Web制作・システム開発・アプリ開発・AI開発の4つの専門領域を、ワンストップでご提供しています。
          </p>
          <p className="mt-6 text-sm leading-[2.1] text-ink-soft">
            Webサイトの制作から業務システム、スマートフォンアプリ、AIを活用した業務効率化まで、企業の課題や事業フェーズに合わせて最適なテクノロジーを組み合わせ、企画・設計・開発・運用まで一貫してサポートします。
          </p>
        </div>

        {/* 4領域へのページ内リンク。 */}
        <nav aria-label="サービス一覧" className="mt-14">
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {DOMAINS.map((d, i) => (
              <li key={d.slug} className="rv-up" style={stagger(i, { base: 0.6 })}>
                <a
                  href={`#${d.slug}`}
                  className="flex h-full flex-col bg-card px-5 pb-5 pt-6 shadow-card transition-opacity duration-300 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:px-6"
                >
                  <span
                    lang="en"
                    className="font-display text-sm font-bold tracking-[0.2em] text-muted"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-2 text-sm font-bold tracking-[0.06em] text-ink sm:text-base">
                    {d.title}
                  </span>
                  {/* 下向きの線の矢印（ページ内の移動）。 */}
                  <LineArrow className="mt-5 self-end rotate-90 text-ink" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-20 space-y-16">
          {DOMAINS.map((d, i) => (
            <article
              key={d.en}
              // トップページのサービス紹介・フッターからの着地点。
              id={d.slug}
              data-reveal
              className="rv-up scroll-mt-8 bg-card shadow-card [--rv-cover-delay:0.5s] [--rv-delay:0.2s]"
            >
              <header className="grid lg:grid-cols-[minmax(0,1fr)_44%]">
                <div className="px-7 pb-10 pt-9 sm:px-12 sm:pt-12">
                  <p
                    lang="en"
                    className="flex items-center gap-3 font-display text-sm font-bold tracking-[0.2em] text-muted"
                  >
                    {String(i + 1).padStart(2, "0")}
                    <span aria-hidden className="h-px w-8 bg-current" />
                    {d.en}
                  </p>
                  <h3 className="mt-4 text-2xl font-bold tracking-[0.1em] text-ink sm:text-[1.75rem]">
                    {d.title}
                  </h3>
                  <p className="jp-phrase mt-6 text-sm leading-[2.1] text-ink-soft">
                    {d.lead}
                  </p>
                  {/* 遷移先で対応サービスが選択済みになる。 */}
                  <div className="mt-9">
                    <BoxLink
                      href={`/contact?service=${encodeURIComponent(d.formService)}#service`}
                    >
                      このサービスを相談する
                    </BoxLink>
                  </div>
                </div>
                <div className="rv-cover relative order-first aspect-[16/9] lg:order-none lg:aspect-auto lg:min-h-[20rem] lg:[clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)]">
                  <Image
                    src={d.image}
                    alt=""
                    fill
                    sizes="(min-width: 1152px) 32rem, (min-width: 1024px) 44vw, 100vw"
                    placeholder="blur"
                    className="object-cover"
                  />
                </div>
              </header>

              <div className="space-y-12 border-t border-line px-7 py-10 sm:px-12 sm:py-12">
                <div>
                  <Label en="SERVICES">対応サービス</Label>
                  <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2 xl:grid-cols-3">
                    {d.services.map((s) => (
                      <li
                        key={s}
                        className="flex items-start gap-3 text-[0.8rem] leading-[1.9] text-ink-soft sm:text-sm"
                      >
                        <span
                          aria-hidden
                          className="mt-[0.8em] h-px w-3 shrink-0 bg-ink"
                        />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <Label en="PROJECTS">対応プロジェクト</Label>
                  <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-4">
                    {d.industries.map((ind) => (
                      <div key={ind.name}>
                        <p className="border-t border-ink pt-3 text-[0.8rem] font-bold text-ink sm:text-sm">
                          {ind.name}
                        </p>
                        <ul className="mt-3 space-y-1">
                          {ind.items.map((it) => (
                            <li
                              key={it}
                              className="text-[0.8rem] leading-[1.9] text-ink-soft"
                            >
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="one-stop"
        tone="stage"
        align="center"
        eyebrow="ONE-STOP"
        title="Web × System × App × AI"
        description="私たちは、4つのサービスを個別に提供するだけではありません。Webサイトを入口として、業務システム、スマートフォンアプリ、AIまでを一つのプロジェクトとして設計・開発できます。"
      >
        <ol className="grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {ONE_STOP.map((o, i) => (
            <li
              key={o.en}
              className="rv-up relative border border-on-stage/20 px-7 py-8"
              style={stagger(i, { base: 0.5 })}
            >
              <p
                lang="en"
                className="font-display text-[2rem] font-bold leading-none tracking-[0.14em]"
              >
                {o.en}
              </p>
              <p className="mt-4 text-[0.8rem] leading-[1.9] text-on-stage/75">
                {o.role}
              </p>
              {/* 領域どうしを「×」でつなぐ。最後の1枚の後ろには置かない。 */}
              {i < ONE_STOP.length - 1 && (
                <span
                  aria-hidden
                  className="absolute -right-[1.3rem] top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center bg-mark font-display text-base font-bold text-[#111] lg:flex"
                >
                  ×
                </span>
              )}
            </li>
          ))}
        </ol>

        <p className="rv-text mx-auto mt-14 max-w-3xl text-base font-bold leading-[2] tracking-[0.1em] [--rv-delay:0.9s] sm:text-lg">
          企業の「やりたいこと」を起点に、必要な技術を組み合わせ、
          <br className="hidden sm:block" />
          最適なデジタルソリューションを提供します。
        </p>
      </Section>
    </>
  );
}
