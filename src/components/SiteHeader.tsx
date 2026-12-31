import Link from "next/link";
import Logo from "@/components/Logo";
import { SITE } from "@/lib/site";
import { button } from "@/lib/ui";

const NAV = [
  { href: "/about", label: "소개" },
  { href: "/stay", label: "독채 안내" },
  { href: "/guide", label: "이용안내" },
  { href: "/reviews", label: "후기" },
  { href: "/lookup", label: "예약 조회" },
];

// 데스크톱: 로고 | 메뉴 + 예약하기 한 줄. 모바일: 1줄 로고 + 예약하기, 2줄 메뉴(가로 스크롤)
export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-hanji/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-3">
        <Link href="/" aria-label={`${SITE.name} 홈`} className="whitespace-nowrap"><Logo /></Link>
        <div className="flex items-center gap-6 text-sm">
          <nav className="hidden items-center gap-6 md:flex">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="whitespace-nowrap py-2 hover:text-wood">{n.label}</Link>
            ))}
          </nav>
          <Link href="/reserve" className={`whitespace-nowrap ${button("secondary", "sm")}`}>예약하기</Link>
        </div>
      </div>
      {/* 모바일 메뉴: 각 항목에 위아래·좌우 여백을 줘서 손가락으로 누르는 영역을 40px 이상으로 */}
      <nav className="flex gap-1 overflow-x-auto whitespace-nowrap px-3 text-sm md:hidden">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} className="shrink-0 px-2 py-2.5 hover:text-wood">{n.label}</Link>
        ))}
      </nav>
    </header>
  );
}
