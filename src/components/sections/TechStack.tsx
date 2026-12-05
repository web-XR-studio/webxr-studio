import { Section } from "@/components/ui/Section";
import { TechChip } from "@/components/ui/TechIcon";
import { stagger } from "@/lib/motion";

/**
 * TECHNOLOGY — 扱う技術を、領域ごとにまとめて並べる。
 *
 * ロゴ（simple-icons）はサーバーで描く。クライアントに読み込むとアイコン集
 * ごと送ることになり非常に重い。
 *
 * 領域ごとの行は、画面に入ると1行ずつ下から現れる。
 */
const GROUPS: { en: string; label: string; items: string[] }[] = [
  {
    en: "WEB",
    label: "Web制作",
    items: [
      "HTML5",
      "CSS3",
      "SCSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Vue.js",
      "Nuxt.js",
      "WordPress",
      "Shopify",
      "Webflow",
      "STUDIO",
      "Figma",
      "Adobe XD",
    ],
  },
  {
    en: "SYSTEM",
    label: "システム開発",
    items: [
      "PHP",
      "Laravel",
      "Java",
      "Spring Boot",
      "C#",
      ".NET",
      "Python",
      "Django",
      "Ruby on Rails",
      "Node.js",
      "NestJS",
      "PostgreSQL",
      "MySQL",
      "Redis",
      "Docker",
      "Kubernetes",
      "AWS",
      "Azure",
      "Google Cloud",
    ],
  },
  {
    en: "APP",
    label: "アプリ開発",
    items: [
      "Swift",
      "Kotlin",
      "Flutter",
      "React Native",
      "Dart",
      "Firebase",
      "Supabase",
      "GraphQL",
      "REST API",
    ],
  },
  {
    en: "AI",
    label: "AI開発",
    items: [
      "OpenAI",
      "Claude",
      "Gemini",
      "LangChain",
      "LangGraph",
      "LlamaIndex",
      "MCP",
      "FastAPI",
      "TensorFlow",
      "PyTorch",
      "Hugging Face",
      "Pinecone",
      "Weaviate",
      "ChromaDB",
      "Azure AI",
      "Vertex AI",
    ],
  },
];

export function TechStack() {
  return (
    <Section
      id="technology"
      tone="muted"
      eyebrow="TECHNOLOGY"
      title="対応技術"
      description="Web・システム・アプリ・AIで扱う主な技術です。プロジェクトの目的や規模に合わせて、最適な組み合わせを選びます。"
    >
      <div className="space-y-10">
        {GROUPS.map((g) => (
          <div
            key={g.en}
            data-reveal
            className="rv-up grid gap-4 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-10"
            style={stagger(0, { base: 0.3 })}
          >
            <h3 className="flex items-baseline gap-3 border-t border-ink pt-4 lg:block">
              <span
                lang="en"
                className="block font-display text-xl font-bold tracking-[0.2em] text-ink"
              >
                {g.en}
              </span>
              <span className="block text-xs font-bold tracking-[0.1em] text-ink-soft lg:mt-1">
                {g.label}
              </span>
            </h3>
            <ul
              aria-label={`${g.label}で扱う技術`}
              className="flex flex-wrap gap-2.5 border-line lg:border-t lg:pt-4"
            >
              {g.items.map((t) => (
                <TechChip key={t} name={t} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
