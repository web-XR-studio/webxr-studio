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
 * 画面の上端に固定するヘッダー。スクロールしても常に見えている。
 *
 * 最上部では背景を持たず、ページの上に浮かべる。ロゴは左上の白地の上、
 * ナビはトップページではヒーローの黒い面の上なので白、下層ページでは
 * 白地の上なので黒。少しでも下へ送ると、上から地の色の帯が降りてきて
 * ヘッダーの高さが詰まり、ナビは黒になる（下に何が流れてきても読める
 * ように）。最上部へ戻ると元に戻る。
 *
 * 動き: トップページでは、ヒーローが組み上がるのに合わせて遅れて現れる
 * （op-header）。帯の出入りと高さの変化は 0.5 秒。ナビはホバーで文字の
 * 下に線が左から伸び、今いるページは線を引いたままにする。狭い画面の
 * メニューは右から滑り込み、項目が順に現れる。三本線は開くと白くなり、
 * 2本目・3本目が右へずれて階段状になる（そのまま閉じるボタンになる）。
 */
export function Header() {
  const pathname = usePathname();
  const onBlack = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Compact the header with a solid band as soon as the page leaves the top:
  // past a few pixels the white nav would start to cross the edge of the
  // hero's black plane (or a page banner), so there is no later point at
  // which a transparent bar stays readable. A page change scrolls to the top
  // and fires a scroll event, which resets it.
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Lock body scroll while the mobile menu is open, and let Escape close it —
  // the panel covers the whole viewport, so there is no obvious way out
  // otherwise for keyboard users. The menu button stays on top of the panel
  // as its close button, so focus can stay on it; it gets focus back when the
  // menu closes another way.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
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

  const navColor = scrolled || !onBlack ? "text-ink" : "text-white";

  return (
    // The bar itself lets clicks through to the page; only its controls (and
    // the band, once it is down) take them.
    <header
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-40 px-5 sm:px-8",
        onBlack && "op-header",
      )}
    >
      {/* The band behind the compact bar: slides down from above the
          viewport when the page leaves the top. */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-x-0 top-0 h-16 border-b border-line bg-background transition-transform duration-500 ease-swing lg:h-[4.375rem]",
          scrolled ? "pointer-events-auto" : "-translate-y-[101%]",
        )}
      />

      <div
        className={cn(
          "relative mx-auto flex w-full max-w-6xl items-center justify-between gap-6 transition-[height] duration-500 ease-swing",
          scrolled ? "h-16 lg:h-[4.375rem]" : "h-[4.5rem] lg:h-[11.25rem]",
        )}
      >
        <div className="pointer-events-auto">
          <Logo
            className="text-ink"
            markClassName="h-7 w-7 lg:h-8 lg:w-8"
            nameClassName="font-display text-[1.05rem] font-bold tracking-[0.12em] lg:text-[1.15rem]"
          />
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <nav aria-label="メインメニュー" className="hidden xl:block">
            <ul className="flex items-center gap-7">
              {NAV.map((item) => {
                const current = isCurrent(pathname, item.href);
                return (
                  <li key={item.en}>
                    {/* 文字の下の線: ホバーで左から伸びる。今いるページは
                        伸ばしたままにする。 */}
                    <Link
                      href={item.href}
                      lang="en"
                      title={item.label}
                      aria-current={current ? "page" : undefined}
                      className={cn(
                        "relative block py-1 font-display text-sm font-bold uppercase leading-none tracking-[0.25em] transition-colors duration-500 ease-swing before:absolute before:-bottom-0.5 before:left-0 before:h-0.5 before:bg-current before:transition-[width] before:delay-50 before:duration-200 before:ease-swing hover:before:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current",
                        current ? "before:w-full" : "before:w-0",
                        navColor,
                      )}
                    >
                      {item.en}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <ThemeToggle
            className={cn(
              "inline-flex h-11 w-11 transition-[color,opacity] duration-500 ease-swing hover:opacity-60 focus-visible:outline-2 focus-visible:outline-current xl:ml-3",
              navColor,
            )}
          />

          {/* 狭い画面のメニューボタン。開いている間もメニューの面より手前に
              出して、閉じるボタンとして使う。 */}
          <button
            ref={toggleRef}
            type="button"
            className={cn(
              "relative z-[60] -mr-2 inline-flex h-11 w-11 items-center justify-center transition-colors duration-500 ease-swing focus-visible:outline-2 focus-visible:outline-current xl:hidden",
              open ? "text-white" : navColor,
            )}
            aria-label={open ? "メニューを閉じる" : "メニューを開く"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden className="flex w-[26px] flex-col gap-2 overflow-hidden">
              <span className="block h-0.5 bg-current" />
              <span
                className={cn(
                  "block h-0.5 bg-current transition-transform duration-300 ease-plane",
                  open && "translate-x-2.5",
                )}
              />
              <span
                className={cn(
                  "block h-0.5 bg-current transition-transform duration-300 ease-plane",
                  open && "translate-x-[21px]",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {/* 狭い画面（xl 未満）のメニュー: 画面いっぱいの黒い面。閉じている間は `hidden`
          でタブ移動・読み上げの対象からも外す。 */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="menu-panel pointer-events-auto fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-[#111] px-[11vw] text-white sm:px-16 xl:hidden"
      >
        <nav aria-label="メインメニュー" className="pb-12 pt-24">
          <ul className="flex flex-col gap-9 sm:gap-10">
            {NAV.map((item, i) => {
              const current = isCurrent(pathname, item.href);
              return (
                <li
                  key={item.en}
                  className="menu-item"
                  style={{ "--i": i } as CSSProperties}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={current ? "page" : undefined}
                    className="inline-flex flex-wrap items-baseline gap-x-4 gap-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <span
                      lang="en"
                      className={cn(
                        "font-display text-[1.8rem] font-bold uppercase leading-none tracking-[0.08em]",
                        current && "text-mark",
                      )}
                    >
                      {item.en}
                    </span>
                    <span className="text-xs text-white/60">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div
          className="menu-item flex items-center justify-between gap-4 border-t border-white/15 pb-14 pt-6"
          style={{ "--i": NAV.length } as CSSProperties}
        >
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
