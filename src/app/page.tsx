import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";
import { links } from "@/lib/links";

const profile = {
  name: "마루치",
  bio: "풀스택 개발자 : 요즘에는 AI 개발에 관심이 많아요",
  imageUrl: "/profile.png",
};

export default function Home() {
  return (
    <div className="relative min-h-dvh overflow-hidden">
      {/* 글래스 카드 뒤에서 비치는 장식용 빛 번짐 */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[var(--glow-b)] blur-3xl" />
        <div className="absolute -right-28 top-[38%] h-80 w-80 rounded-full bg-[var(--glow-a)] blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[var(--glow-b)] blur-3xl" />
      </div>

      <main className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col items-center px-7 pb-20 pt-20 sm:px-8 sm:pt-28">
        <Profile
          name={profile.name}
          bio={profile.bio}
          imageUrl={profile.imageUrl}
        />
        <LinkList links={links} />
      </main>
    </div>
  );
}
