import { NextResponse } from "next/server";
import { links } from "@/lib/links";
import { getClicksCollection } from "@/lib/mongodb";

// 항상 최신 클릭 수를 돌려주도록 캐시하지 않는다.
export const dynamic = "force-dynamic";

const linkIds = new Set(links.map((link) => link.id));

/** 모든 링크의 클릭 수를 한 번에 반환: { counts: { [id]: number } } */
export async function GET() {
  try {
    const collection = await getClicksCollection();
    const docs = await collection
      .find({ _id: { $in: Array.from(linkIds) } })
      .toArray();

    const counts: Record<string, number> = {};
    links.forEach((link) => {
      counts[link.id] = 0;
    });
    docs.forEach((doc) => {
      counts[doc._id] = doc.count;
    });

    return NextResponse.json({ counts });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return NextResponse.json(
      { error: "클릭 수를 불러오지 못했습니다." },
      { status: 500 },
    );
  }
}

/** 링크 하나의 클릭 수를 1 증가: body { id } → { id, count } */
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  // 등록된 링크만 집계해 임의의 키가 DB에 쌓이지 않게 한다.
  if (typeof id !== "string" || !linkIds.has(id)) {
    return NextResponse.json(
      { error: "알 수 없는 링크입니다." },
      { status: 400 },
    );
  }

  try {
    const collection = await getClicksCollection();
    const doc = await collection.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return NextResponse.json({ id, count: doc?.count ?? 1 });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return NextResponse.json(
      { error: "클릭 수를 저장하지 못했습니다." },
      { status: 500 },
    );
  }
}
