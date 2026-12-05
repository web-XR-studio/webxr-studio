"use client";

import { Suspense, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CloudUpload } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { LineArrow } from "@/components/ui/SectionLink";
import { cn } from "@/lib/utils";
import { stagger } from "@/lib/motion";

type Status = "idle" | "sending" | "success" | "error";

/** 対応サービス。当社の4領域＋サイト運用まわりの相談を受けられるようにする。 */
const SERVICES = [
  "Web制作",
  "システム開発",
  "アプリ開発",
  "AI開発",
  "サイト利用",
  "その他・相談したい",
];

const MAX_FILE_BYTES = 50 * 1024 * 1024;

/** 送信してからの流れ。フォームの上に置き、送った後に何が起きるかを示す。 */
const FLOW: { title: string; body: string }[] = [
  { title: "フォームを送信", body: "必要事項をご入力のうえ、送信してください。" },
  { title: "担当者よりご連絡", body: "内容を確認し、担当者より折り返しご連絡いたします。" },
  { title: "ヒアリング・ご提案", body: "ご要望を詳しく伺い、進め方とお見積もりをご提案します。" },
];

/** 入力欄の見た目。角を丸めず、細い枠線とフォーカスの黒い線だけで示す。 */
const control =
  "w-full border border-line bg-background px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none focus:ring-1 focus:ring-ink";

/** ラベルと入力欄の組。 */
function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-xs font-bold tracking-[0.1em] text-ink"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

/**
 * useSearchParams はプリレンダリング時に Suspense 境界を必要とするため、
 * 中身を包んで公開する。呼び出し側は従来どおり `<Contact />` でよい。
 */
export function Contact(props: { showHeader?: boolean } = {}) {
  return (
    // fallback では ?service= を読めないため、未選択の状態を出しておく。
    <Suspense fallback={<ContactForm {...props} preselected="" />}>
      <ContactFormWithParams {...props} />
    </Suspense>
  );
}

/**
 * サービスページの「このサービスを相談する」から ?service= 付きで来たときは
 * 対応サービスを選択済みにする。既知の選択肢に一致するときだけ採用する。
 */
function ContactFormWithParams(props: { showHeader?: boolean }) {
  const requested = useSearchParams().get("service") ?? "";
  return (
    <ContactForm
      {...props}
      preselected={SERVICES.includes(requested) ? requested : ""}
    />
  );
}

function ContactForm({
  /** /contact では PageHero が同じ見出しを出すため抑制する。 */
  showHeader = true,
  /** 「対応サービス」の初期選択値。 */
  preselected,
}: {
  showHeader?: boolean;
  preselected: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");
  const [file, setFile] = useState<{ name: string; data: string } | null>(null);
  const [dragOver, setDragOver] = useState(false);
  // 添付についての指摘。フォーム全体のエラーとは分けて、添付欄の
  // 直下に出す。
  const [fileError, setFileError] = useState("");
  /** 完了モーダルを閉じる。 */
  function closeSuccess() {
    setStatus("idle");
  }
  const editorRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  async function onPickFile(f: File | undefined) {
    if (!f) return setFile(null);
    if (f.size > MAX_FILE_BYTES) {
      // 実際の容量を添えて、どれだけ超えているかを分かるようにする。
      const mb = (f.size / 1024 / 1024).toFixed(1);
      setFileError(
        `このファイルは ${mb}MB です。50MB 以内のファイルを添付してください。`,
      );
      return setFile(null);
    }
    setFileError("");
    const data = await new Promise<string>((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result));
      r.onerror = reject;
      r.readAsDataURL(f);
    });
    setFile({ name: f.name, data });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");

    const form = e.currentTarget;
    const fd = new FormData(form);
    const html = editorRef.current?.innerHTML ?? "";
    const plain = html
      .replace(/<[^>]*>/g, "")
      .replace(/&nbsp;/g, " ")
      .trim();

    if (plain.length < 10) {
      setStatus("error");
      setError("内容は10文字以上で入力してください。");
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          company: fd.get("company"),
          email: fd.get("email"),
          phone: fd.get("phone"),
          service: fd.get("service"),
          message: html,
          attachmentName: file?.name ?? "",
          attachmentData: file?.data ?? "",
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "送信に失敗しました。");
      }
      setStatus("success");
      form.reset();
      if (editorRef.current) editorRef.current.innerHTML = "";
      setFile(null);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "送信に失敗しました。");
    }
  }

  return (
    <Section
      id="contact"
      align="center"
      plane="left"
      eyebrow={showHeader ? "CONTACT" : undefined}
      title={showHeader ? "お問い合わせ" : undefined}
      description={
        showHeader
          ? "ご相談・お見積もりは無料です。お気軽にご連絡ください。"
          : undefined
      }
    >
      <div className="mx-auto max-w-3xl text-left">
        <p className="rv-text jp-phrase text-sm leading-[2.1] text-ink-soft">
          プロジェクトのご相談、技術的なお悩み、既存システムの改善など、どんな内容でもお気軽にどうぞ。担当者より折り返しご連絡いたします。
        </p>

        {/* お問い合わせの流れ。 */}
        <ol className="mt-10 grid gap-4 sm:grid-cols-3">
          {FLOW.map((f, i) => (
            <li
              key={f.title}
              className="rv-up bg-card px-6 py-6 shadow-card"
              style={stagger(i, { base: 0.6 })}
            >
              <p
                lang="en"
                className="flex items-baseline gap-2 font-display font-bold text-ink"
              >
                <span className="text-xs tracking-[0.22em] text-muted">STEP</span>
                <span className="text-2xl leading-none tracking-[0.06em]">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </p>
              <p className="mt-3 text-sm font-bold tracking-[0.06em] text-ink">
                {f.title}
              </p>
              <p className="mt-2 text-xs leading-[1.9] text-ink-soft">{f.body}</p>
            </li>
          ))}
        </ol>

        <form
          ref={formRef}
          onSubmit={onSubmit}
          data-reveal
          className="rv-up mt-10 bg-card p-6 shadow-card [--rv-delay:0.3s] sm:p-12"
        >
          <fieldset className="space-y-6 border-0 p-0">
            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="お名前（必須）" htmlFor="name">
                <input
                  id="name"
                  name="name"
                  required
                  placeholder="山田 太郎"
                  autoComplete="name"
                  className={control}
                />
              </Field>
              <Field label="会社名" htmlFor="company">
                <input
                  id="company"
                  name="company"
                  placeholder="株式会社サンプル"
                  autoComplete="organization"
                  className={control}
                />
              </Field>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="メールアドレス（必須）" htmlFor="email">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  autoComplete="email"
                  className={control}
                />
              </Field>
              <Field label="電話番号" htmlFor="phone">
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="03-1234-5678"
                  autoComplete="tel"
                  className={control}
                />
              </Field>
            </div>

            <Field label="対応サービス（必須）" htmlFor="service">
              <select
                id="service"
                name="service"
                required
                // defaultValue は初回のみ効くため、?service= が変わったら key で
                // 作り直して選択状態を追従させる。
                key={preselected}
                defaultValue={preselected}
                // #service で飛んできたとき、上のラベルも見えるように。
                className={cn(control, "scroll-mt-10")}
              >
                <option value="" disabled>
                  選択してください
                </option>
                {SERVICES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </Field>

            <div>
              <label
                htmlFor="message-editor"
                className="mb-2 block text-xs font-bold tracking-[0.1em] text-ink"
              >
                内容（必須・10文字以上）
              </label>

              {/* contentEditable のエディタ。Enter だけを受け付け、改行として
                <br> を挿入する。太字などの書式ショートカット（Ctrl+B 等）は
                無効化し、本文は書式なしのテキストとして扱う。 */}
              <div
                id="message-editor"
                ref={editorRef}
                contentEditable
                role="textbox"
                aria-multiline="true"
                aria-label="内容"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    document.execCommand("insertLineBreak");
                    return;
                  }
                  // ブラウザ既定の書式ショートカットを塞ぐ。
                  if (
                    (e.ctrlKey || e.metaKey) &&
                    ["b", "i", "u"].includes(e.key.toLowerCase())
                  ) {
                    e.preventDefault();
                  }
                }}
                onPaste={(e) => {
                  // 貼り付けは書式を落として本文だけ受け取る。
                  e.preventDefault();
                  const text = e.clipboardData.getData("text/plain");
                  document.execCommand("insertText", false, text);
                }}
                // 枠線・フォーカス表現は他の入力欄（control）に合わせる。
                // 高さと行間だけ本文向けに広げている。
                className={cn(
                  control,
                  "min-h-56 overflow-y-auto leading-relaxed [&:empty]:before:text-muted/70 [&:empty]:before:content-['ご相談内容をご記入ください。']",
                )}
              />
            </div>

            <div>
              <p className="mb-2 block text-xs font-bold tracking-[0.1em] text-ink">
                添付ファイル
              </p>
              {/* 枠ごと落とせるようにする。仕様書やスクリーンショットを
                  そのまま渡せるほうが、相談の往復が減る。 */}
              <label
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOver(false);
                  onPickFile(e.dataTransfer.files?.[0]);
                }}
                className={cn(
                  "flex cursor-pointer flex-col items-center justify-center border border-dashed px-4 py-8 text-center",
                  dragOver
                    ? "border-ink bg-surface"
                    : "border-line bg-background hover:border-ink",
                )}
              >
                {file ? (
                  <>
                    <p className="text-sm font-medium text-ink">{file.name}</p>
                    <p className="mt-1 text-xs text-muted">
                      クリックで選び直す
                    </p>
                  </>
                ) : (
                  <>
                    <CloudUpload
                      aria-hidden
                      strokeWidth={1.75}
                      className="h-7 w-7 text-muted"
                    />
                    <p className="mt-2 text-sm text-ink-soft">
                      ファイルをドラッグ、またはクリックして選択
                    </p>
                    <p className="mt-1 text-xs text-muted">50MB まで</p>
                  </>
                )}
                <input
                  id="attachment"
                  type="file"
                  className="hidden"
                  onChange={(e) => onPickFile(e.target.files?.[0])}
                />
              </label>
              {/* 添付についての指摘はこの欄の直下に出す。送信ボタン付近だと
                  どの入力が悪いのか分かりにくいため。 */}
              {fileError && (
                <p
                  role="alert"
                  className="mt-2 border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
                >
                  {fileError}
                </p>
              )}
              {file && (
                <button
                  type="button"
                  onClick={() => {
                    setFile(null);
                    setFileError("");
                  }}
                  className="mt-2 text-xs text-muted underline-offset-4 hover:text-red-600 hover:underline"
                >
                  添付を取り消す
                </button>
              )}
            </div>

            {/* 送信できたことはモーダルで伝えるので、ここには出さない。
                失敗だけを入力欄のそばに残す。 */}
            {error && (
              <p className="border border-red-200 bg-red-50 px-4 py-3.5 text-sm font-medium text-red-700">
                {error}
              </p>
            )}

            {/* 入力の終わりに置き、右へ寄せる。読み進めた先に次の動作が
                あるほうが迷わない。 */}
            <div className="flex justify-end border-t border-line pt-6">
              {/* サイト共通の黒い四角のボタン（BoxLink）と同じ見た目。 */}
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-fill inline-flex min-h-[3.25rem] w-full items-center justify-between gap-6 bg-btn px-6 py-3 text-sm font-bold tracking-[0.2em] text-on-btn shadow-btn focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink disabled:pointer-events-none disabled:opacity-50 sm:w-auto sm:min-w-[13rem]"
              >
                {status === "sending" ? "送信中..." : "送信する"}
                <LineArrow className="btn-arrow" />
              </button>
            </div>
          </fieldset>
        </form>
      </div>

      {/* 送信できたことを伝えるモーダル。入力欄のそばに小さく出すより、
          手が離れたことがはっきり分かる。 */}
      {status === "success" && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="送信完了"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-5"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeSuccess();
          }}
        >
          <div className="w-full max-w-sm bg-card p-8 text-center shadow-card">
            <div className="mx-auto flex h-16 w-16 items-center justify-center bg-mark">
              <svg
                viewBox="0 0 24 24"
                aria-hidden
                className="h-8 w-8 text-[#111]"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="square"
              >
                <path d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="mt-5 text-lg font-bold tracking-[0.1em] text-ink">送信しました</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              お問い合わせありがとうございます。
              <br />
              担当者より折り返しご連絡いたします。
            </p>
            <button
              type="button"
              onClick={closeSuccess}
              className="btn-fill mt-6 w-full bg-btn px-6 py-3 text-sm font-bold tracking-[0.2em] text-on-btn focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              閉じる
            </button>
          </div>
        </div>
      )}
    </Section>
  );
}
