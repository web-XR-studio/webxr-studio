"use client";

import { useState, useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { ThemeSwitch, ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

// 英字・大文字のナビ。各タブは独立したページで、トップページは同じ内容の
// 要約を一枚に並べている。お問い合わせも同じ並びの最後に置く。
const NAV = [
  { href: "/about", en: "ABOUT US", label: "私たちについて" },
  { href: "/company", en: "COMPANY", label: "会社案内" },
  { href: "/service", en: "SERVICE", label: "サービス" },
  { href: "/case-study", en: "CASE STUDY", label: "お客様事例" },
  { href: "/faq", en: "FAQ", label: "よくある質問" },
  { href: "/contact", en: "CONTACT", label: "お問い合わせ" },
];

/** 現在のページ（またはその配下）にいるか。 */
function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * ページの最上部に重ねるヘッダー。固定せず、ページと一緒に流れる。
 *
 * ロゴは常に白地の上（左上）。ナビはトップページではヒーローの黒い面の
 * 上に乗るので白、下層ページでは白地の上なので黒にする。
 *
 * 動き: トップページでは、ヒーローが組み上がるのに合わせて遅れて現れる
 * （op-header）。ナビはホバーで文字の下に線が左から伸びる。狭い画面の
 * メニューは右から滑り込み、項目が順に現れる。
 */
export function Header() {
  const pathname = usePathname();
  const onBlack = pathname === "/";
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Lock body scroll while the mobile menu is open, and let Escape close it —
  // the panel covers the whole viewport, so there is no obvious way out
  // otherwise for keyboard users. Focus moves into the panel on open and back
  // to the toggle on close.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    closeRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const toggle = toggleRef.current;
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      toggle?.focus();
    };
  }, [open]);

  const navColor = onBlack ? "text-white" : "text-ink";

  return (
    <header className="absolute inset-x-0 top-0 z-40 px-5 sm:px-8">
      <div
        className={cn(
          "mx-auto flex h-20 w-full max-w-6xl items-center justify-between gap-6 lg:h-[8.75rem]",
          onBlack && "op-header",
        )}
      >
        <Logo
          className="text-ink"
          markClassName="h-8 w-8 lg:h-10 lg:w-10"
          nameClassName="font-display text-lg font-bold tracking-[0.12em] lg:text-[1.35rem]"
        />

        <div className="flex items-center gap-2">
          <nav aria-label="メインメニュー" className="hidden xl:block">
            <ul className="flex items-center gap-8">
              {NAV.map((item) => {
                const current = isCurrent(pathname, item.href);
                return (
                  <li key={item.en}>
                    <Link
                      href={item.href}
                      lang="en"
                      title={item.label}
                      aria-current={current ? "page" : undefined}
                      className={cn(
                        "relative block py-2 font-display text-[0.95rem] font-bold uppercase leading-none tracking-[0.25em] before:absolute before:bottom-0 before:left-0 before:h-0.5 before:w-0 before:bg-current before:transition-[width] before:duration-200 before:ease-swing hover:before:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current",
                        navColor,
                      )}
                    >
                      {item.en}
                      {/* 今いるページは、文字の下に黄色の短い線を引いて示す。 */}
                      {current && (
                        <span
                          aria-hidden
                          className="absolute -bottom-1 left-0 h-[3px] w-5 bg-mark"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <ThemeToggle
            className={cn(
              "inline-flex h-11 w-11 transition-opacity duration-200 hover:opacity-60 focus-visible:outline-2 focus-visible:outline-current xl:ml-4",
              navColor,
            )}
          />

          {/* 狭い画面のメニュー。三本線のボタン。 */}
          <button
            ref={toggleRef}
            type="button"
            className={cn(
              "-mr-2 inline-flex h-11 w-11 flex-col items-center justify-center gap-[7px] focus-visible:outline-2 focus-visible:outline-current xl:hidden",
              navColor,
            )}
            aria-label={open ? "メニューを閉じる" : "メニューを開く"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden className="block h-0.5 w-7 bg-current" />
            <span aria-hidden className="block h-0.5 w-7 bg-current" />
            <span aria-hidden className="block h-0.5 w-7 bg-current" />
          </button>
        </div>
      </div>

      {/* 狭い画面（xl 未満）のメニュー: 画面いっぱいの黒い面。閉じている間は `hidden`
          でタブ移動・読み上げの対象からも外す。 */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="menu-panel fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-[#111] px-5 text-white sm:px-8 xl:hidden"
      >
        <div className="flex h-20 items-center justify-between">
          <Logo
            className="text-white"
            markClassName="h-8 w-8"
            nameClassName="font-display text-lg font-bold tracking-[0.12em]"
          />
          <button
            ref={closeRef}
            type="button"
            className="relative -mr-2 inline-flex h-11 w-11 items-center justify-center focus-visible:outline-2 focus-visible:outline-white"
            aria-label="メニューを閉じる"
            onClick={() => setOpen(false)}
          >
            <span aria-hidden className="absolute h-0.5 w-7 rotate-45 bg-current" />
            <span aria-hidden className="absolute h-0.5 w-7 -rotate-45 bg-current" />
          </button>
        </div>

        <nav aria-label="メインメニュー" className="pb-10 pt-6">
          <ul>
            {NAV.map((item, i) => {
              const current = isCurrent(pathname, item.href);
              return (
                <li
                  key={item.en}
                  className="menu-item border-b border-white/15"
                  style={{ "--i": i } as CSSProperties}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={current ? "page" : undefined}
                    className="flex items-center justify-between gap-4 py-5 focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span
                        lang="en"
                        className={cn(
                          "font-display text-[1.75rem] font-bold uppercase leading-none tracking-[0.18em]",
                          current && "text-mark",
                        )}
                      >
                        {item.en}
                      </span>
                      <span className="text-xs text-white/70">{item.label}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center justify-between gap-4 pb-14">
          <p
            lang="en"
            className="font-display text-sm font-semibold tracking-[0.25em] text-white/70"
          >
            THEME
          </p>
          <ThemeSwitch />
        </div>
      </div>
    </header>
  );
}
