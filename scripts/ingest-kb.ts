/** Push lib/chat/knowledge.ts to Pinecone. Run: npm run kb:ingest (needs PINECONE_API_KEY in .env.local). */
import { readFileSync } from "node:fs";
import { KNOWLEDGE } from "../lib/chat/knowledge";

for (const line of readFileSync(".env.local", "utf8").replace(/^﻿/, "").split(/\r?\n/)) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
}

async function main() {
  const { ensureIndex, upsertRecords } = await import("../lib/chat/pinecone");
  if (!process.env.PINECONE_API_KEY) throw new Error("PINECONE_API_KEY missing");
  const host = await ensureIndex();
  for (let i = 0; i < KNOWLEDGE.length; i += 90) await upsertRecords(host, KNOWLEDGE.slice(i, i + 90));
  console.log(`Upserted ${KNOWLEDGE.length} entries to ${host}`);
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
