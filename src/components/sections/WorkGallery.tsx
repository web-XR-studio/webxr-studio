"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * 制作物のギャラリー。左右の矢印で送り、下のサムネイルからも直接選べる。
 *
 * 既定の表示枠は高さを固定し、比率の違う画像（横長のFigma画面と縦長のLP）を
 * 同じ高さに揃える。枠をクリックするとモーダルで原寸を開き、そこでは
 * ホイールでカーソル基点の拡大縮小、ドラッグで移動、ダブルクリックで
 * 等倍と2倍の切り替えができる。拡大・移動はその場で反映する（補間や
 * 慣性の動きは付けない）。
 */

const MIN_SCALE = 0.2;
const MAX_SCALE = 8;

function Viewer({
  items,
  index,
  onIndexChange,
  onClose,
}: {
  items: { label: string; value: string }[];
  index: number;
  onIndexChange: (i: number) => void;
  onClose: () => void;
}) {
  // 表示上の倍率だけ state で持つ（ヘッダーの % 表示用）。実際の変形は
  // ref に持った値から直接 style を書き換える — ドラッグのたびに React の
  // 再描画を挟むとカクつくため。
  const [shownScale, setShownScale] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  // 描画している倍率と位置。
  const view = useRef({ scale: 1, x: 0, y: 0 });
  const dragFrom = useRef<{ x: number; y: number } | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const total = items.length;
  const current = items[index] ?? items[0];
  const src = current.value;
  const label = current.label;

  /** ref の値をそのまま DOM へ書き出す。CSS transition は使わない。 */
  const paint = useCallback(() => {
    const el = imgRef.current;
    if (!el) return;
    const { scale, x, y } = view.current;
    el.style.transform = `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), 0) scale(${scale})`;
  }, []);

  /** 倍率と位置を置き換えて、すぐに描き直す。 */
  const apply = useCallback(
    (next: { scale: number; x: number; y: number }) => {
      view.current = next;
      paint();
      setShownScale(next.scale);
    },
    [paint],
  );

  const setScaleAt = useCallback(
    (next: number, originX?: number, originY?: number) => {
      const v = view.current;
      const clamped = Math.min(MAX_SCALE, Math.max(MIN_SCALE, next));
      let { x, y } = v;
      if (originX !== undefined && originY !== undefined) {
        // カーソル位置を基点に拡大する。基点と画像中心の相対距離を倍率比で伸ばす。
        const k = clamped / v.scale;
        x = originX - (originX - v.x) * k;
        y = originY - (originY - v.y) * k;
      }
      apply({ scale: clamped, x, y });
    },
    [apply],
  );

  /**
   * 等倍で表示したときの初期位置。
   *
   * 画像はステージ中央を基準に置いているので、縦長の画像だと真ん中から
   * 始まってしまい、上端（サイトのヘッダーなど）が画面の外に出る。画像が
   * ステージより高いぶんだけ下へずらし、上端を合わせる。収まる画像は
   * 中央のままでよいので 0。
   */
  const initialView = useCallback(() => {
    const stage = stageRef.current;
    const img = imgRef.current;
    if (!stage || !img) return { scale: 1, x: 0, y: 0 };
    const overflow = img.offsetHeight - stage.clientHeight;
    return { scale: 1, x: 0, y: overflow > 0 ? overflow / 2 : 0 };
  }, []);

  const reset = useCallback(() => {
    apply(initialView());
  }, [apply, initialView]);

  // 画像を切り替えたら倍率と位置を初期化する。
  useEffect(() => {
    reset();
  }, [src, reset]);

  // 端で止めず循環させる。
  const go = useCallback(
    (d: number) => onIndexChange((index + d + total) % total),
    [index, total, onIndexChange],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, go]);

  // ホイールで拡大縮小。ページスクロールに流さないよう passive: false で登録する。
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      // ステージ中心を原点とした座標。ここを基点に拡大するとカーソル下の
      // 位置が動かず、狙った場所を寄って見られる。
      const ox = e.clientX - (r.left + r.width / 2);
      const oy = e.clientY - (r.top + r.height / 2);
      // deltaY の大きさに比例させ、細かいホイールでも同じ割合で効くようにする。
      const factor = Math.exp(-e.deltaY * 0.0016);
      setScaleAt(view.current.scale * factor, ox, oy);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [setScaleAt]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${label}（拡大表示）`}
      className="fixed inset-0 z-50 flex flex-col bg-black/90"
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 text-white sm:px-6">
        <p className="truncate text-sm font-semibold">{label}</p>
        <div className="flex items-center gap-2">
          <span className="hidden text-xs text-white/70 sm:inline">
            ホイールで拡大縮小 / ドラッグで移動
          </span>
          <span className="min-w-14 text-center text-xs tabular-nums text-white/80">
            {Math.round(shownScale * 100)}%
          </span>
          <button
            type="button"
            onClick={reset}
            className="border border-white/30 px-3 py-1.5 text-xs hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
          >
            リセット
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="閉じる"
            className="inline-flex h-9 w-9 items-center justify-center hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
          >
            <X aria-hidden strokeWidth={2} className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={stageRef}
        className={cn(
          "relative flex-1 overflow-hidden",
          isDragging ? "cursor-grabbing" : "cursor-grab",
        )}
        onPointerDown={(e) => {
          // ボタン上での押下ではドラッグを始めない。ここで setPointerCapture を
          // 呼ぶとポインタを奪ってしまい、送りボタンの click が発火しなくなる。
          if ((e.target as HTMLElement).closest("button")) return;
          dragFrom.current = {
            x: e.clientX - view.current.x,
            y: e.clientY - view.current.y,
          };
          setIsDragging(true);
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const d = dragFrom.current;
          if (!d) return;
          // React の再描画を挟まず直接書き換える。これが追従の要。
          view.current.x = e.clientX - d.x;
          view.current.y = e.clientY - d.y;
          paint();
        }}
        onPointerUp={() => {
          if (!dragFrom.current) return;
          dragFrom.current = null;
          setIsDragging(false);
        }}
        onPointerCancel={() => {
          dragFrom.current = null;
          setIsDragging(false);
        }}
        onDoubleClick={(e) => {
          if ((e.target as HTMLElement).closest("button")) return;
          const r = e.currentTarget.getBoundingClientRect();
          const ox = e.clientX - (r.left + r.width / 2);
          const oy = e.clientY - (r.top + r.height / 2);
          // ダブルクリックで等倍と2倍を往復する。
          if (view.current.scale > 1.01) reset();
          else setScaleAt(2, ox, oy);
        }}
      >
        {/* 画像は中央を基準に拡大し、ドラッグ量ぶん平行移動する。
            原寸を見るための表示なので next/image の最適化は通さない。 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          // 切り替えのたびに要素を作り直し、前の画像の寸法を引きずらない。
          key={src}
          ref={imgRef}
          src={src}
          alt={label}
          draggable={false}
          // 読み込みが終わるまで高さが 0 なので、初期位置は決められない。
          // 実寸が入った時点で上端合わせをやり直す。
          onLoad={reset}
          style={{
            transform: "translate3d(-50%, -50%, 0) scale(1)",
            willChange: "transform",
          }}
          className="absolute left-1/2 top-1/2 max-h-none max-w-none select-none"
          // 初期表示で画面に収まるよう、幅の上限だけ与える。
          width={1000}
        />

        {/* 画像送り。拡大中も常に見えるよう、ステージに固定して重ねる。 */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="前の画像"
              className="absolute left-4 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-black/60 text-white hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronLeft aria-hidden strokeWidth={2.5} className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="次の画像"
              className="absolute right-4 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-black/60 text-white hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronRight aria-hidden strokeWidth={2.5} className="h-6 w-6" />
            </button>

            <p className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 bg-black/60 px-4 py-1.5 text-sm text-white">
              {index + 1} / {total}　{label}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export function WorkGallery({
  items,
}: {
  items: { label: string; value: string }[];
}) {
  const [active, setActive] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  if (items.length === 0) return null;

  const total = items.length;
  const current = items[active] ?? items[0];
  // 端で止めず循環させる。
  const go = (d: number) => setActive((i) => (i + d + total) % total);

  return (
    <div>
      <p className="text-xs font-bold tracking-[0.12em] text-ink">制作物</p>

      {/* メイン表示。高さを固定し、比率の違う画像を同じ枠に収める。 */}
      <div className="relative mt-3">
        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label={`${current.label}を拡大表示`}
          className="block h-[24rem] w-full cursor-zoom-in overflow-hidden border border-line bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:h-[30rem]"
        >
          <Image
            key={current.value}
            src={current.value}
            alt={current.label}
            width={1000}
            height={7182}
            sizes="(min-width: 768px) 48rem, 100vw"
            className="h-full w-full object-contain"
          />
        </button>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="前の画像"
              className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-black/50 text-white hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronLeft aria-hidden strokeWidth={2.5} className="h-[22px] w-[22px]" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="次の画像"
              className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-black/50 text-white hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronRight aria-hidden strokeWidth={2.5} className="h-[22px] w-[22px]" />
            </button>
          </>
        )}
      </div>

      {/* サムネイル一覧。中央にカウンタを置く。 */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <ul className="flex flex-wrap items-center justify-center gap-2">
          {items.map((it, i) => (
            <li key={it.value}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={it.label}
                aria-current={i === active}
                className={cn(
                  "block h-14 w-20 overflow-hidden border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                  i === active
                    ? "border-ink"
                    : "border-line opacity-60 hover:opacity-100",
                )}
              >
                <Image
                  src={it.value}
                  alt=""
                  aria-hidden
                  width={160}
                  height={112}
                  className="h-full w-full object-cover object-top"
                />
              </button>
            </li>
          ))}
        </ul>

        <p className="font-display text-sm font-bold tracking-[0.12em] text-ink-soft">
          {active + 1} / {total}
        </p>
      </div>

      {/* 画像の名前は出さない。何の画面かは絵を見れば分かるうえ、
          事例ごとに付け方が揃わないため。 */}
      <div className="mt-3 flex flex-wrap items-center justify-end gap-3">
        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-ink underline underline-offset-4 hover:no-underline"
        >
          拡大して見る
          <ZoomIn aria-hidden strokeWidth={2.4} className="h-4 w-4 shrink-0" />
        </button>
      </div>

      {zoomOpen && (
        <Viewer
          items={items}
          index={active}
          onIndexChange={setActive}
          onClose={() => setZoomOpen(false)}
        />
      )}
    </div>
  );
}
