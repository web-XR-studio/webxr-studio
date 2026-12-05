import Image from "next/image";
import { SectionHeading, SlantPlane } from "@/components/ui/Section";
import { BoxLink } from "@/components/ui/SectionLink";
import tokyoNight from "@/assets/photos/tokyo-night.webp";
import tokyoDay from "@/assets/photos/tokyo-day.webp";

/**
 * 写真の帯。左に打ち合わせの写真（右端を斜めに切る）、右に一段下げて
 * 東京の街並み（左端を斜めに切る）を画面の端まで置き、その間に見出しと
 * 文章を挟む。街並みは配色テーマに合わせて昼と夜を差し替える。
 */
export function PhotoBand() {
  return (
    <section
      aria-labelledby="photo-band-title"
      className="relative isolate overflow-hidden py-24 sm:py-32"
    >
      <SlantPlane side="center" />
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,36%)_minmax(0,1fr)_minmax(0,30%)] lg:gap-0">
        <div className="relative h-64 w-[88%] cut-r sm:h-80 lg:h-[22rem] lg:w-full">
          <Image
            src="/about/fv-team.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 36vw, 88vw"
            className="object-cover object-[30%_50%]"
          />
        </div>

        <div className="px-5 sm:px-8 lg:px-10 lg:pt-14 xl:px-14">
          <SectionHeading
            eyebrow="ONE TEAM"
            title="ひとつの窓口、多様な専門性"
            titleId="photo-band-title"
            description="Web・システム・アプリ・AI。それぞれの専門性を掛け合わせ、企画から設計・開発・運用まで、ひとつの窓口で一貫してお応えします。"
          />
          <p
            lang="en"
            className="mt-10 font-display text-lg font-bold leading-[1.6] tracking-[0.2em] text-ink sm:text-xl"
          >
            One Partner,
            <br />
            Multiple Expertise.
          </p>
          <div className="mt-10">
            <BoxLink href="/service">SERVICE</BoxLink>
          </div>
        </div>

        <div className="relative ml-auto h-64 w-[88%] cut-l sm:h-80 lg:mt-56 lg:h-[22rem] lg:w-full">
          <Image
            src={tokyoDay}
            alt=""
            fill
            sizes="(min-width: 1024px) 30vw, 88vw"
            placeholder="blur"
            className="object-cover dark:hidden"
          />
          <Image
            src={tokyoNight}
            alt=""
            fill
            sizes="(min-width: 1024px) 30vw, 88vw"
            placeholder="blur"
            className="hidden object-cover dark:block"
          />
        </div>
      </div>
    </section>
  );
}
