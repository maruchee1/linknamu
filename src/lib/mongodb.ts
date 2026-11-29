import { MongoClient, type Collection } from "mongodb";

type ClickDoc = {
  _id: string; // 링크 id
  count: number;
};

// 개발 모드의 HMR이나 서버리스 재사용 시 연결을 매번 새로 만들지 않도록 전역에 캐시한다.
const globalForMongo = globalThis as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClient(): Promise<MongoClient> {
  if (!globalForMongo._mongoClientPromise) {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다.");
    }
    const promise = new MongoClient(uri).connect();
    // 연결에 실패하면 캐시를 비워 다음 요청에서 다시 시도한다.
    promise.catch(() => {
      if (globalForMongo._mongoClientPromise === promise) {
        globalForMongo._mongoClientPromise = undefined;
      }
    });
    globalForMongo._mongoClientPromise = promise;
  }
  return globalForMongo._mongoClientPromise;
}

/** 클릭 수 컬렉션. DB 이름은 MONGODB_URI에 지정된 것을 따른다. */
export async function getClicksCollection(): Promise<Collection<ClickDoc>> {
  const client = await getClient();
  return client.db().collection<ClickDoc>("clicks");
}
