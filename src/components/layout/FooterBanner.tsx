"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LineArrow } from "@/components/ui/SectionLink";
import { cn } from "@/lib/utils";

/**
 * フッターの直前に置く、全ページ共通の入口の帯。ぼかした写真の上に、
 * 白いカードを2枚並べる（お問い合わせと、電話または事例）。
 *
 * Hidden on /contact itself, where it would link to the page you are already
 * on. Needs to be a client component only for that path check.
 */
export function FooterBanner({ phone }: { phone?: string }) {
  const pathname = usePathname();
  if (pathname === "/contact") return null;

  const tel = phone?.replace(/[^\d+]/g, "");

  return (
    <section
      aria-label="お問い合わせのご案内"
      className="relative isolate overflow-hidden px-5 py-16 sm:px-8 sm:py-11"
    >
      {/* 打ち合わせの写真を、ぼかして淡く敷く。 */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src="/about/footer-cta.webp"
          alt=""
          fill
          sizes="100vw"
          className="scale-110 object-cover blur-[6px]"
        />
        <div className="absolute inset-0 bg-white/45 dark:bg-black/55" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-6 md:grid-cols-2 md:gap-12 lg:gap-[3.125rem] lg:px-[4.6875rem]">
        <BannerCard
          href="/contact"
          label="ご相談・お見積もり（無料）"
          en="CONTACT"
          text="Web制作・システム開発・アプリ開発・AI開発まで、お客様の課題に最適な形をご提案します。"
        />
        {phone && tel ? (
          <BannerCard
            href={`tel:${tel}`}
            label="お電話でのご相談"
            en="TEL"
            text={phone}
            large
          />
        ) : (
          <BannerCard
            href="/case-study"
            label="お客様事例"
            en="CASE STUDY"
            text="Webサイトから業務システム、アプリ、AIまで。WEB-XR.studioの制作実績をご覧ください。"
          />
        )}
      </div>
    </section>
  );
}

function BannerCard({
  href,
  label,
  en,
  text,
  large = false,
}: {
  href: string;
  label: string;
  en: string;
  text: string;
  /** 本文を大きな英数字で見せる（電話番号）。 */
  large?: boolean;
}) {
  const body = (
    <>
      <span className="block text-xs font-bold tracking-[0.1em] text-ink">
        {label}
      </span>
      <span
        lang="en"
        className="mt-4 block font-display text-[1.75rem] font-bold uppercase leading-none tracking-[0.13em] text-ink sm:text-[2rem]"
      >
        {en}
      </span>
      <span
        className={cn(
          "mt-6 block pr-12",
          large
            ? "font-display text-[1.75rem] font-bold leading-none tracking-[0.08em] text-ink"
            : "jp-phrase text-xs leading-[2.1] text-ink-soft",
        )}
      >
        {text}
      </span>
      <LineArrow className="absolute bottom-8 right-8 text-ink" />
    </>
  );
  const className =
    "relative block bg-card px-8 pb-8 pt-7 shadow-card hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink sm:px-10";

  // 電話番号は Link（クライアント遷移）ではなく素の a。
  return href.startsWith("tel:") ? (
    <a href={href} className={className}>
      {body}
    </a>
  ) : (
    <Link href={href} className={className}>
      {body}
    </Link>
  );
}
