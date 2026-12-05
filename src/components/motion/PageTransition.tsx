"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

/** The third band (0.2s delay + 0.45s) has covered the screen. */
const COVER_MS = 700;
/** The bands have wiped off again. */
const REVEAL_MS = 700;
/** If the next page never arrives, uncover anyway. */
const GIVE_UP_MS = 8000;

type State = "idle" | "cover" | "reveal";

/**
 * ページ切り替えの帯（globals.css の `.page-cover`）。
 *
 * 公開サイト内の別ページへのリンクが押されたら、遷移をいったん止めて
 * 斜めの帯3本で画面を覆い、覆い終わってから次のページへ進む。次の
 * ページが表示されたら（パスが変わったら）帯を右へ抜く。
 *
 * クリックは document の capture で先に受け取り、preventDefault する。
 * next/link はすでに止められたクリックでは遷移しないので、Link にも
 * 素の <a> にも同じように効く（Link の onClick 自体は通常どおり動く —
 * スマホのメニューはそこで閉じる）。同じページ内の移動（#…・?…）、
 * 新しいタブ・修飾キー付きのクリック、外部リンク、tel: などは止めない。
 * 「アニメーションを減らす」設定のときも止めずに、そのまま遷移する。
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [state, setState] = useState<State>("idle");
  const uncover = useRef<(path: string) => void>(() => {});

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    // The path the cover left from while it is up; null otherwise.
    let leaving: string | null = null;
    let timers: number[] = [];
    const clear = () => {
      timers.forEach((t) => window.clearTimeout(t));
      timers = [];
    };
    const after = (ms: number, fn: () => void) => {
      timers.push(window.setTimeout(fn, ms));
    };

    const finish = () => {
      clear();
      leaving = null;
      setState("reveal");
      after(REVEAL_MS, () => setState("idle"));
    };
    uncover.current = (path) => {
      if (leaving !== null && path !== leaving) finish();
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (reduce.matches) return;
      const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!(a instanceof HTMLAnchorElement) || !a.closest(".site")) return;
      if ((a.target && a.target !== "_self") || a.hasAttribute("download")) {
        return;
      }
      const url = new URL(a.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;

      e.preventDefault();
      if (leaving !== null) return; // already on the way out
      const href = url.pathname + url.search + url.hash;
      leaving = window.location.pathname;
      clear();
      setState("cover");
      router.prefetch(href);
      after(COVER_MS, () => router.push(href));
      after(GIVE_UP_MS, finish);
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clear();
    };
  }, [router]);

  useEffect(() => {
    uncover.current(pathname);
  }, [pathname]);

  return (
    <div aria-hidden className="page-cover" data-state={state}>
      <span />
      <span />
      <span />
    </div>
  );
}
