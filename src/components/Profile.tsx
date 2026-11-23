type ProfileProps = {
  name: string;
  bio: string;
};

export default function Profile({ name, bio }: ProfileProps) {
  return (
    <section className="flex flex-col items-center text-center">
      {/* 더미 프로필 사진: 실제 사진으로 교체 예정 */}
      <div
        role="img"
        aria-label={`${name} 프로필 사진`}
        className="flex h-36 w-36 items-center justify-center overflow-hidden rounded-full border-2 border-neutral-900 bg-neutral-200 dark:border-neutral-100 dark:bg-neutral-800"
      >
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="mt-6 h-28 w-28 text-neutral-400 dark:text-neutral-600"
        >
          <circle cx="12" cy="8" r="4.5" />
          <path d="M3 22c0-5 4-8.5 9-8.5s9 3.5 9 8.5z" />
        </svg>
      </div>
      <h1 className="mt-6 text-xl font-bold">{name}</h1>
      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
        {bio}
      </p>
    </section>
  );
}
