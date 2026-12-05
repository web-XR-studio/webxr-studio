import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FooterBanner } from "@/components/layout/FooterBanner";
import { DriftLines } from "@/components/motion/DriftLines";
import { PageTransition } from "@/components/motion/PageTransition";
import { RevealObserver } from "@/components/motion/RevealObserver";
import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/content";

// This layout reads DB-backed settings (footer email/phone/address/socials).
// `dynamic` does NOT inherit from the child page, so without this the layout
// would be rendered once at build time and admin edits would never appear.
export const dynamic = "force-dynamic";

// SEO fields are admin-editable, so the public site's title/description come
// from the DB. Falls back to the root layout's static defaults when unset.
export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const title = settings?.seoTitle?.trim();
  const description = settings?.seoDescription?.trim();

  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    ...(title || description
      ? {
          openGraph: {
            ...(title ? { title } : {}),
            ...(description ? { description } : {}),
          },
        }
      : {}),
  };
}

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    // `site` が公開サイトの配色と動き（globals.css）を有効にする。管理画面は
    // この外側なので、従来の見た目のまま。`isolate` で重なりの基準をここに
    // 作り、背景の線（DriftLines）を地の色の上・各セクションの下に敷く。
    <div id="top" className="site isolate flex min-h-screen flex-col">
      <DriftLines />
      {/* 管理画面の保存を待ち受ける常時接続は置かない。訪問者ごとに関数が
          開きっぱなしになり、待っている間もずっと課金対象になるため。
          このレイアウトは `force-dynamic` なので、次の遷移や再読み込みで
          最新の内容が出る。 */}
      <Header />
      <main className="flex-1">{children}</main>
      {/* 全ページ共通の問い合わせ導線。フッターの直前に置く。 */}
      <FooterBanner phone={settings?.phone || undefined} />
      <Footer settings={settings} />
      {/* スクロールで現れる演出と、ページ切り替えの帯。 */}
      <RevealObserver />
      <PageTransition />
    </div>
  );
}
