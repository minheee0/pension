import type { Metadata } from "next";
import Link from "next/link";
import Photo from "@/components/Photo";
import { Bullets, PageShell, Section } from "@/components/PageLayout";
import Video from "@/components/Video";
import { SHOW_PLACEHOLDERS, SITE } from "@/lib/site";
import { button } from "@/lib/ui";

export const metadata: Metadata = { title: "독채 안내" };

const TOUR_VIDEO: string | undefined = undefined;   // 예: "/videos/tour.mp4"

export default function Stay() {
  return (
    <PageShell title="독채 안내" lead={`기준 ${SITE.baseGuests}명 · 최대 ${SITE.maxGuests}명 · 한 팀 전용`}>
      <div className="mt-8 grid gap-3 md:grid-cols-3">
        <Photo label="거실" src="/images/stay/living.webp" priority sizes="(max-width: 768px) 100vw, 512px" className="aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto" />
        <Photo label="창호" src="/images/stay/changho.webp" sizes="(max-width: 768px) 100vw, 256px" className="aspect-[4/3]" />
        <Photo label="창밖 풍경" src="/images/stay/view.webp" sizes="(max-width: 768px) 100vw, 256px" className="aspect-[4/3]" />
      </div>
      {/* 아직 사진이 없는 곳: 사진을 public/images/stay 에 넣고 src="/images/stay/파일명" 을 붙이면 자리표시가 사진으로 바뀐다 */}
      <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
        <Photo label="자쿠지" className="aspect-[4/3]" />
        <Photo label="다도방 · 싱잉볼" className="aspect-[4/3]" />
        <Photo label="족욕 · 반신욕 욕실" className="aspect-[4/3]" />
        <Photo label="건식 사우나" className="aspect-[4/3]" />
        <Photo label="바비큐장" className="aspect-[4/3]" />
        <Photo label="마당" className="aspect-[4/3]" />
      </div>

      {/* 영상 자리: 영상 파일을 public/videos 에 넣고 TOUR_VIDEO 에 경로를 적으면 재생 화면으로 바뀐다.
          영상이 없으면 배포 사이트에서는 이 섹션 전체를 숨긴다 */}
      {(TOUR_VIDEO || SHOW_PLACEHOLDERS) && (
        <Section title="영상으로 둘러보기">
          <Video label="독채 둘러보기" src={TOUR_VIDEO} poster="/images/stay/living.webp" className="aspect-video" />
        </Section>
      )}

      <div className="grid gap-x-8 md:grid-cols-2">
        <Section title="공간 구성">
          <Bullets items={[
            `방 2개 · 침구 최대 ${SITE.maxGuests}인분`,
            "바깥 풍경이 트인 통창 거실",
            "방 안 욕실: 족욕 · 반신욕 공간",
            "자쿠지 · 옆 다도방 (싱잉볼)",
            "건식 사우나",
            "전용 마당 · 바비큐장",
          ]} />
        </Section>
        <Section title="편의시설">
          <Bullets items={[
            "냉난방 (에어컨 · 보일러)",
            "무료 Wi-Fi",
            "냉장고 · 식기",
            "욕실: 수건 · 샴푸 · 바디워시 · 드라이기",
            "전용 주차 공간",
          ]} />
        </Section>
      </div>

      <Section title="요리는 바비큐장에서">
        <p>한옥을 오래 아름답게 지키기 위해 본채 안에서는 요리를 할 수 없습니다. 바비큐와 모든 요리는 바비큐장에서 해 주세요.</p>
      </Section>

      <Section title="요금">
        <p>
          평일·주말·성수기에 따라 요금이 달라져 예약 달력에서 날짜별로 확인하실 수 있습니다.
          기준 {SITE.baseGuests}명 초과 시 1인당 {SITE.extraPersonFee.toLocaleString()}원이 추가됩니다. (36개월 미만 제외)
        </p>
      </Section>

      <Section title="무료로 이용할 수 있어요">
        <p>아래 시설은 추가 요금 없이 머무는 동안 자유롭게 이용하실 수 있습니다.</p>
        <Bullets items={[
          "자쿠지: 따뜻한 물에서 여행의 피로를 풀어 보세요",
          "다도방: 자쿠지 옆 조용한 방에서 차 한 잔과 싱잉볼의 울림을",
          "족욕 · 반신욕: 방 안 욕실에서 편하게 몸을 데워 보세요",
          "건식 사우나: 예열이 필요하니 이용 전에 미리 말씀해 주세요",
          "바비큐장: 바비큐와 요리는 모두 이곳에서 할 수 있어요",
        ]} />
      </Section>

      <Link href="/reserve" className={`mt-12 ${button("primary", "md")}`}>예약 가능일 보기</Link>
    </PageShell>
  );
}
