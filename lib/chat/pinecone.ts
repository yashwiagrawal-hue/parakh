/**
 * Minimal Pinecone REST client (integrated embeddings: Pinecone embeds the text, so no extra embedding key).
 * Server-only by convention: PINECONE_API_KEY must never reach the browser. No "server-only" import so the
 * ingest script (tsx) can share it.
 */
const CONTROL = "https://api.pinecone.io";
const VERSION = "2025-04";
export const INDEX_NAME = process.env.PINECONE_INDEX || "parakh-kb";
export const NAMESPACE = "site";
const EMBED_MODEL = "llama-text-embed-v2";

export const pineconeEnabled = () => !!process.env.PINECONE_API_KEY;

function headers(extra: Record<string, string> = {}) {
  return { "Api-Key": process.env.PINECONE_API_KEY ?? "", "X-Pinecone-API-Version": VERSION, ...extra };
}

let hostCache: string | null = null;

export async function indexHost(): Promise<string | null> {
  if (hostCache) return hostCache;
  const r = await fetch(`${CONTROL}/indexes/${INDEX_NAME}`, { headers: headers(), cache: "no-store" });
  if (!r.ok) return null;
  hostCache = ((await r.json()) as { host: string }).host;
  return hostCache;
}

export async function ensureIndex(): Promise<string> {
  const existing = await indexHost();
  if (existing) return existing;
  const r = await fetch(`${CONTROL}/indexes/create-for-model`, {
    method: "POST",
    headers: headers({ "Content-Type": "application/json" }),
    body: JSON.stringify({
      name: INDEX_NAME,
      cloud: "aws",
      region: "us-east-1",
      embed: { model: EMBED_MODEL, field_map: { text: "text" } },
    }),
  });
  if (!r.ok && r.status !== 409) throw new Error(`create index failed: ${r.status} ${await r.text()}`);
  for (let i = 0; i < 30; i++) {
    const d = await fetch(`${CONTROL}/indexes/${INDEX_NAME}`, { headers: headers() });
    const j = (await d.json()) as { host?: string; status?: { ready?: boolean } };
    if (j.host && j.status?.ready) return (hostCache = j.host);
    await new Promise((res) => setTimeout(res, 2000));
  }
  throw new Error("index did not become ready in time");
}

export type Record_ = { id: string; category: string; title: string; text: string };

export async function upsertRecords(host: string, records: Record_[]) {
  const body = records.map((r) => JSON.stringify({ _id: r.id, text: `${r.title}. ${r.text}`, category: r.category, title: r.title, body: r.text })).join("\n");
  const r = await fetch(`https://${host}/records/namespaces/${NAMESPACE}/upsert`, {
    method: "POST",
    headers: headers({ "Content-Type": "application/x-ndjson" }),
    body,
  });
  if (!r.ok) throw new Error(`upsert failed: ${r.status} ${await r.text()}`);
}

export type Hit = { id: string; score: number; title: string; body: string; category: string };

export async function searchKb(query: string, topK = 4): Promise<Hit[] | null> {
  try {
    const host = await indexHost();
    if (!host) return null;
    const r = await fetch(`https://${host}/records/namespaces/${NAMESPACE}/search`, {
      method: "POST",
      headers: headers({ "Content-Type": "application/json" }),
      body: JSON.stringify({ query: { top_k: topK, inputs: { text: query } }, fields: ["title", "body", "category"] }),
      signal: AbortSignal.timeout(6000),
    });
    if (!r.ok) {
      console.error("[chat] pinecone search failed", r.status);
      return null;
    }
    const j = (await r.json()) as { result: { hits: { _id: string; _score: number; fields: { title: string; body: string; category: string } }[] } };
    return j.result.hits.map((h) => ({ id: h._id, score: h._score, ...h.fields }));
  } catch {
    console.error("[chat] pinecone search error");
    return null;
  }
}
