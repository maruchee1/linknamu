type LinkCardProps = {
  title: string;
  url: string;
};

export default function LinkCard({ title, url }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full rounded-2xl border border-white/60 bg-white/40 px-6 py-[18px] text-center text-[15px] font-semibold tracking-tight shadow-[0_8px_28px_-14px_rgba(170,95,55,0.4)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/55 hover:shadow-[0_14px_32px_-14px_rgba(170,95,55,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e9a07a] active:translate-y-0 active:scale-[0.99] motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-white/10 dark:bg-white/[0.07] dark:shadow-[0_8px_28px_-14px_rgba(0,0,0,0.6)] dark:hover:bg-white/[0.12]"
    >
      {title}
    </a>
  );
}
