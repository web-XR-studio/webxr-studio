import Link from "next/link";
import type { Portfolio } from "@/db/schema";
import { SectionHeading, SlantPlane } from "@/components/ui/Section";
import { BoxLink } from "@/components/ui/SectionLink";

type Client = { id: number; name: string; industry: string };

/** 事例に登録された会社を、重複を除いて登録順に並べる。 */
function clientsFrom(items: Portfolio[]): Client[] {
  const seen = new Set<string>();
  const out: Client[] = [];
  for (const item of items) {
    const name = item.companyName?.trim();
    if (!name || seen.has(name)) continue;
    seen.add(name);
    out.push({ id: item.id, name, industry: item.industry?.trim() ?? "" });
  }
  return out;
}

/** 並べる社名の上限。3列で4段まで。 */
const MAX_TILES = 12;

/**
 * CLIENT — お取引先企業。
 *
 * 左に見出し・説明・事例への導線、右に社名を文字のロゴとして入れた白い
 * 枠を3列で並べる。社名は管理画面の事例から取るので、事例を足すと自動で
 * 増える。会社名の入った事例が1件も無ければセクションごと出さない。
 *
 * 動き: 見出しに続いてボタンが現れ、社名の枠の一覧が右から少し遅れて
 * 入ってくる。
 */
export function Clients({ items }: { items: Portfolio[] }) {
  const clients = clientsFrom(items).slice(0, MAX_TILES);
  if (clients.length === 0) return null;

  return (
    <section
      aria-labelledby="clients-title"
      data-reveal
      className="relative isolate overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      <SlantPlane side="right" />
      <div className="mx-auto grid w-full max-w-6xl gap-14 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="CLIENT"
            title="お取引先企業"
            titleId="clients-title"
            description="これまでにプロジェクトをご一緒したお客様の一部をご紹介します。"
          />
          <div className="rv-text mt-10 [--rv-delay:0.6s]">
            <BoxLink href="/case-study">CASE STUDY</BoxLink>
          </div>
        </div>

        <ul
          aria-label="お取引先企業の一覧"
          data-reveal
          className="rv-side grid grid-cols-2 gap-4 self-start sm:grid-cols-3 sm:gap-5"
        >
          {clients.map((c) => (
            <li key={c.id}>
              <Link
                href={`/case-study/${c.id}`}
                className="flex h-28 flex-col items-center justify-center gap-1.5 bg-card px-4 text-center shadow-card transition-opacity duration-300 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:h-32"
              >
                <span className="line-clamp-2 text-sm font-bold leading-snug tracking-[0.06em] text-ink">
                  {c.name}
                </span>
                {c.industry && (
                  <span className="line-clamp-1 text-[0.7rem] text-muted">
                    {c.industry}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
