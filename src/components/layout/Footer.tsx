import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { DOMAINS } from "@/components/sections/ServiceDetail";
import type { SiteSettings } from "@/db/schema";

// 会社まわりのページ。英字・大文字で「|」区切りに並べる。
const CORPORATE = [
  { href: "/", en: "HOME" },
  { href: "/about", en: "ABOUT US" },
  { href: "/company", en: "COMPANY" },
  { href: "/service", en: "SERVICE" },
  { href: "/case-study", en: "CASE STUDY" },
  { href: "/faq", en: "FAQ" },
  { href: "/contact", en: "CONTACT" },
];

/** 行の見出し（左の列）。英字の後ろに細い線を引く。 */
function RowLabel({ children }: { children: string }) {
  return (
    <p
      lang="en"
      className="flex items-center gap-5 font-display text-[0.95rem] font-bold tracking-[0.18em] text-white"
    >
      {children}
      <span aria-hidden className="h-px flex-1 bg-white/70" />
    </p>
  );
}

/** 「|」区切りの横並び。区切りは読み上げない。 */
function Sep() {
  return (
    <span aria-hidden className="px-2 text-white/40">
      |
    </span>
  );
}

/**
 * サイト共通のフッター。黒い面に、ロゴと会社の紹介、サービスと会社情報の
 * リンクの行、連絡先、コピーライト、「PAGE TOP」を置く。
 *
 * メールアドレスは出さない。問い合わせはフォームへ誘導する（設定値そのもの
 * は残してあり、他の用途では使える）。
 */
export function Footer({ settings }: { settings: SiteSettings | null }) {
  const year = new Date().getFullYear();

  return (
    // テーマに依らず黒。中の文字色も白で固定する。
    <footer className="relative bg-[#111] px-5 text-white sm:px-8 dark:bg-black">
      <div className="mx-auto w-full max-w-6xl pb-12 pt-16 sm:pt-20">
        {/* ロゴと紹介文。両端に斜線を添える。 */}
        <div className="relative flex flex-col items-center gap-6 px-6 text-center sm:flex-row sm:justify-center sm:gap-8 sm:px-14 sm:text-left">
          <span
            aria-hidden
            className="absolute left-0 top-1/2 hidden h-14 w-px -translate-y-1/2 rotate-[20deg] bg-white/60 sm:block"
          />
          <Logo
            href={null}
            className="shrink-0 text-white"
            markClassName="h-12 w-12"
            nameClassName="font-display text-xl font-bold tracking-[0.12em]"
          />
          <span
            aria-hidden
            className="hidden h-14 w-px rotate-[20deg] bg-white/60 sm:block"
          />
          <p className="jp-phrase max-w-xl text-xs leading-[2.1] text-white/85">
            株式会社WEB-XR.studioは、Web制作・システム開発・アプリ開発・AIソリューションを一気通貫でご提供するITパートナーです。作って終わりではなく、公開後の運用・改善まで伴走します。
          </p>
          <span
            aria-hidden
            className="absolute right-0 top-1/2 hidden h-14 w-px -translate-y-1/2 rotate-[20deg] bg-white/60 sm:block"
          />
        </div>

        <div className="mt-16 space-y-12 lg:mr-16">
          {/* サービス: 4領域と、それぞれの代表的なサービス。 */}
          <div className="grid gap-6 lg:grid-cols-[10rem_minmax(0,1fr)] lg:gap-10">
            <RowLabel>SERVICE</RowLabel>
            <dl className="space-y-3 text-xs">
              {DOMAINS.map((d) => (
                <div
                  key={d.slug}
                  className="grid gap-1 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4"
                >
                  <dt>
                    <Link
                      href={`/service#${d.slug}`}
                      className="font-bold leading-6 text-white transition-opacity duration-300 hover:opacity-60"
                    >
                      {d.formService}
                    </Link>
                  </dt>
                  <dd className="leading-6 text-white/55">
                    {d.services.slice(0, 5).map((s, i) => (
                      <span key={s}>
                        {i > 0 && <Sep />}
                        {s}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* 会社まわりのページ。 */}
          <div className="grid gap-6 lg:grid-cols-[10rem_minmax(0,1fr)] lg:items-center lg:gap-10">
            <RowLabel>CORPORATE</RowLabel>
            <nav aria-label="サイトマップ">
              <ul className="flex flex-wrap items-center gap-y-2">
                {CORPORATE.map((item, i) => (
                  <li key={item.href} className="flex items-center">
                    {i > 0 && <Sep />}
                    <Link
                      href={item.href}
                      lang="en"
                      className="font-display text-[0.95rem] font-bold tracking-[0.1em] text-white transition-opacity duration-300 hover:opacity-60"
                    >
                      {item.en}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mr-16">
          {(settings?.address || settings?.phone) && (
            <dl className="space-y-1 text-xs text-white/70">
              {settings?.address && (
                <div className="flex gap-3">
                  <dt lang="en" className="font-display tracking-[0.18em] text-white">
                    ADDRESS
                  </dt>
                  <dd>{settings.address}</dd>
                </div>
              )}
              {settings?.phone && (
                <div className="flex gap-3">
                  <dt lang="en" className="font-display tracking-[0.18em] text-white">
                    TEL
                  </dt>
                  <dd>
                    <a
                      href={`tel:${settings.phone.replace(/[^\d+]/g, "")}`}
                      className="hover:underline"
                    >
                      {settings.phone}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          )}
          <p
            lang="en"
            className="font-display text-sm font-semibold tracking-[0.1em] text-white sm:ml-auto"
          >
            © {year} WEB-XR.studio. All Rights Reserved.
          </p>
        </div>
      </div>

      {/* ページ先頭へ。縦書きの「PAGE TOP」と、上へ伸びる細い矢印。押すと
          なめらかに先頭まで戻り、ホバーで矢印が少し上がる。 */}
      <a
        href="#top"
        lang="en"
        className="group absolute bottom-12 right-5 hidden flex-col items-center gap-3 text-white sm:right-8 lg:flex"
      >
        <svg
          aria-hidden
          viewBox="0 0 8 46"
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          className="h-[2.875rem] w-2 transition-transform duration-200 ease-out group-hover:-translate-y-2.5"
        >
          <path d="M.5 46V1L7 8" />
        </svg>
        <span className="text-vertical font-display text-xs font-bold tracking-[0.25em]">
          PAGE TOP
        </span>
      </a>
    </footer>
  );
}
