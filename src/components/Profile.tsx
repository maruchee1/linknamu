import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  imageUrl: string;
};

export default function Profile({ name, bio, imageUrl }: ProfileProps) {
  return (
    <section className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 따뜻한 색 그림자로 살짝 떠 보이게 */}
      <div className="rounded-full bg-white/70 p-1.5 shadow-[0_18px_40px_-12px_rgba(190,105,60,0.45),0_4px_10px_-4px_rgba(120,70,40,0.2)] dark:bg-white/15 dark:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)]">
        <Image
          src={imageUrl}
          alt={`${name} 프로필 사진`}
          width={144}
          height={144}
          priority
          className="h-32 w-32 rounded-full object-cover sm:h-36 sm:w-36"
        />
      </div>
      <h1 className="mt-7 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="text-balance mt-2.5 max-w-[18rem] break-keep text-[15px] leading-relaxed text-muted">
        {bio}
      </p>
    </section>
  );
}
