"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { DEFAULT_THEME, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

/*
 * 配色テーマの切り替え。
 *
 * 状態の正本は <html data-theme>。React の state には持たず、属性の変化を
 * 購読して読むだけにしている。描画前にインラインスクリプトが属性を書き
 * 換えるので、サーバーの値（既定のライト）と食い違っても、表示は常に
 * 実際のテーマに合う。アイコンの出し分けも CSS（`light:` バリアント）で
 * 行うため、読み込み直後から正しい絵柄が出る。
 *
 * 切り替えはその場で行う（演出はつけない）。
 */

function readTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

function subscribe(onChange: () => void) {
  // この画面での切り替え（属性の変化）と、別タブでの切り替え（storage）の両方。
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  const onStorage = (e: StorageEvent) => {
    if (e.key !== THEME_STORAGE_KEY) return;
    if (e.newValue === "light" || e.newValue === "dark") applyTheme(e.newValue);
  };
  window.addEventListener("storage", onStorage);
  return () => {
    observer.disconnect();
    window.removeEventListener("storage", onStorage);
  };
}

/** 現在のテーマ。サーバーと初回の描画では既定値を返す。 */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, readTheme, () => DEFAULT_THEME);
}

/** テーマを切り替えて保存する。 */
function switchTheme(next: Theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // 保存できなくても、この表示中の切り替えはそのまま行う。
  }
  applyTheme(next);
}

/** ダーク表示中は太陽（＝押すと明るくなる）、ライト表示中は月。 */
function ThemeIcon({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("block h-[1.125rem] w-[1.125rem]", className)}>
      <Sun strokeWidth={1.6} className="h-full w-full light:hidden" />
      <Moon strokeWidth={1.6} className="hidden h-full w-full light:block" />
    </span>
  );
}

/** ヘッダーに置くアイコンのボタン。見た目（大きさ・色）は呼び出し側が決める。 */
export function ThemeToggle({ className }: { className?: string }) {
  const theme = useTheme();
  const next: Theme = theme === "dark" ? "light" : "dark";
  const label =
    next === "light" ? "ライトモードに切り替える" : "ダークモードに切り替える";

  return (
    <button
      type="button"
      onClick={() => switchTheme(next)}
      aria-label={label}
      title={label}
      className={cn(
        // display は呼び出し側で決める（狭い画面だけ・広い画面だけ出す使い方があり、
        // ここで inline-flex を付けると hidden を打ち消してしまう）。
        "items-center justify-center",
        className,
      )}
    >
      <ThemeIcon />
    </button>
  );
}

/**
 * モバイルメニュー用。ライト / ダークを並べ、いまのテーマを押下状態で示す。
 * 黒いメニューの上に置く前提の配色。
 */
export function ThemeSwitch({ className }: { className?: string }) {
  const theme = useTheme();
  const options = [
    { value: "light" as const, label: "LIGHT", Icon: Sun },
    { value: "dark" as const, label: "DARK", Icon: Moon },
  ];

  return (
    <div
      role="group"
      aria-label="配色テーマ"
      className={cn("inline-grid grid-cols-2 border border-white/25", className)}
    >
      {options.map(({ value, label, Icon }) => {
        const active = theme === value;
        return (
          <button
            key={value}
            type="button"
            aria-pressed={active}
            onClick={() => {
              if (!active) switchTheme(value);
            }}
            className={cn(
              "inline-flex h-10 items-center justify-center gap-2 px-5 font-display text-sm font-semibold tracking-[0.2em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
              active ? "bg-white text-[#111]" : "text-white/70 hover:text-white",
            )}
          >
            <Icon aria-hidden strokeWidth={1.6} className="h-4 w-4" />
            {label}
          </button>
        );
      })}
    </div>
  );
}
