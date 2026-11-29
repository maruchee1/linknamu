"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/lib/links";

type LinkListProps = {
  links: LinkItem[];
};

export default function LinkList({ links }: LinkListProps) {
  // 서버에서 받기 전에는 비어 있어 모든 카드가 0회로 보인다.
  const [counts, setCounts] = useState<Record<string, number>>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져온다.
  useEffect(() => {
    let ignore = false;

    fetch("/api/clicks")
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { counts: Record<string, number> }) => {
        if (ignore) return;
        // 응답을 기다리는 사이 눌린 클릭이 덮어써지지 않도록 큰 값을 유지한다.
        setCounts((prev) => {
          const next = { ...data.counts };
          Object.entries(prev).forEach(([id, count]) => {
            next[id] = Math.max(next[id] ?? 0, count);
          });
          return next;
        });
      })
      .catch((error) => console.error("클릭 수 조회 실패:", error));

    return () => {
      ignore = true;
    };
  }, []);

  const handleClick = (id: string) => {
    // 화면은 바로 +1 하고, 저장은 뒤에서 처리한다.
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));

    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true, // 같은 탭에서 이동하더라도 요청이 끊기지 않게
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { id: string; count: number }) => {
        setCounts((prev) => ({
          ...prev,
          [data.id]: Math.max(prev[data.id] ?? 0, data.count),
        }));
      })
      .catch((error) => console.error("클릭 수 저장 실패:", error));
  };

  return (
    <ul className="mt-12 flex w-full flex-col gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            title={link.title}
            url={link.url}
            count={counts[link.id] ?? 0}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
