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
      className="block w-full rounded-xl border-2 border-neutral-900 px-6 py-4 text-center font-medium transition hover:bg-neutral-900 hover:text-white active:scale-[0.98] dark:border-neutral-100 dark:hover:bg-neutral-100 dark:hover:text-neutral-900"
    >
      {title}
    </a>
  );
}
