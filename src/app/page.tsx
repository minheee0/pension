import Link from "next/link";
import Photo from "@/components/Photo";
import HomeReviews from "@/components/reviews/HomeReviews";
import HomeSearch from "@/components/reserve/HomeSearch";
import { isPlaceholder } from "@/lib/legal";
import { SITE } from "@/lib/site";
import { textLink } from "@/lib/ui";

export const dynamic = "force-dynamic";   // 후기를 DB에서 읽어 오므로 매 요청마다 만든다

export default function Home() {
  return (
    <>
      {/* 첫 화면 "흰 비단": 옅은 無園 워터마크 · 세로쓰기 한 줄 소개 · 이름 + 붉은 도장 (globals.css 의 .silk) */}
      <section className="silk relative isolate overflow-hidden">
        <div className="relative mx-auto h-[600px] max-w-5xl px-5 md:h-[600px]">   {/* 첫 화면 높이: 폰·컴퓨터 600px (이전 470 / 420) */}
          {/* 워터마크: 폰은 세로로 크게 오른쪽에, 컴퓨터는 작게 이름 뒤에 겹친다 */}
          <span aria-hidden="true" className="pointer-events-none absolute -right-10 top-10 -z-10 select-none font-serif text-[250px] font-bold leading-none text-ink/[0.04] md:right-16 md:top-auto md:bottom-[72px] md:text-[180px]">
            <span className="md:hidden">無<br />園</span><span className="hidden md:inline">無園</span>
          </span>

          <p className="absolute left-7 top-11 font-serif text-[19px] font-light tracking-[0.35em] text-giwa [writing-mode:vertical-rl] md:left-16 md:top-14 md:text-[22px]">
            {SITE.tagline}
          </p>

          <h1 className="absolute bottom-[118px] right-7 flex items-end gap-2 md:bottom-[130px] md:right-24">
            <span className="pl-[0.18em] font-serif text-[46px] font-normal leading-none tracking-[0.18em] text-ink md:text-[64px]">{SITE.name}</span>
            <span aria-hidden="true" className="mb-1.5 inline-flex h-[22px] w-[22px] items-center justify-center rounded-[2px] bg-[#9b3a2c] text-center font-serif text-[8.5px] font-bold leading-[1.02] text-[#fbf3ec] md:mb-2 md:h-[26px] md:w-[26px] md:text-[10px]">無<br />園</span>
          </h1>
          <p className="absolute bottom-[94px] right-7 pl-[0.32em] font-serif text-[10.5px] font-light tracking-[0.32em] text-giwa md:bottom-[104px] md:right-24 md:text-xs">MUWON HANOK STAY</p>

          <p className="absolute bottom-8 left-7 text-[11px] tracking-[0.3em] text-giwa md:left-16 md:text-xs">
            {SITE.region ? `${SITE.region} · ` : ""}프라이빗 한옥 스테이
          </p>
        </div>
      </section>

      <section className="border-b border-line bg-[#fbfaf8]">
        <div className="mx-auto max-w-5xl px-5 py-5 md:py-6">
          <HomeSearch />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pt-20">
        <h2 className="font-serif text-3xl font-normal text-wood">우리만의 공간에서, 온전히 우리만의 시간</h2>
        {/* 상자 대신 위쪽 가는 선 하나로 구분 (여백 위주) */}
        <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {[
            ["프라이빗 독채", "방 2개와 통창 너머 풍경까지, 우리 일행만을 위한 공간."],
            ["한옥의 정취", "전통 한옥이 선사하는 고즈넉한 분위기를 느껴보세요."],
            ["자쿠지 · 다도방", "따뜻한 물에 몸을 담근 뒤, 싱잉볼 울림 속에 차 한 잔."],
            ["건식 사우나 · 바비큐", "사우나로 몸을 데우고, 바비큐장에서 즐기는 저녁."],
          ].map(([t, d]) => (
            <div key={t} className="border-t border-line pt-5">
              <h3 className="font-serif text-xl font-medium tracking-[0.05em]">{t}</h3>
              <p className="mt-2 text-sm text-giwa">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 grid max-w-5xl gap-8 px-5 md:grid-cols-2">
        <Photo label="거실" src="/images/stay/living.webp" className="aspect-[4/3]" />
        <div className="self-center">
          <h2 className="font-serif text-3xl font-normal text-wood">독채 안내</h2>
          <p className="mt-3 text-giwa">기준 {SITE.baseGuests}명, 최대 {SITE.maxGuests}명까지 머물 수 있습니다. 요금은 예약 달력에서 날짜별로 확인하실 수 있어요.</p>
          <Link href="/stay" className={`mt-5 inline-block ${textLink}`}>공간 자세히 보기 →</Link>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-5xl px-5">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-5 border-y border-line py-6 text-center md:grid-cols-4 md:py-8">
          {[["체크인", SITE.checkIn], ["체크아웃", SITE.checkOut], ["기준 / 최대", `${SITE.baseGuests}명 / ${SITE.maxGuests}명`], ["숙박 형태", "독채 (1팀)"]].map(([k, v]) => (
            <div key={k}><dt className="text-xs text-giwa">{k}</dt><dd className="font-serif text-xl font-medium">{v}</dd></div>
          ))}
        </dl>
      </section>

      <HomeReviews />

      {/* 주소가 정해지기 전("(입력 필요)")에는 오시는 길을 숨긴다. 자세한 안내는 소개 페이지 */}
      {!isPlaceholder(SITE.address) && (
        <section className="mx-auto mt-20 max-w-5xl px-5">
          <h2 className="font-serif text-3xl font-normal text-wood">오시는 길</h2>
          <p className="mt-3">{SITE.address}</p>
          {!isPlaceholder(SITE.phone) && <p className="text-giwa">{SITE.phone}</p>}
          <Link href="/about" className={`mt-3 inline-block ${textLink}`}>지도 보기 →</Link>
        </section>
      )}
    </>
  );
}
