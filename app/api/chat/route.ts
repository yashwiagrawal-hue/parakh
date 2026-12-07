import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { z } from "zod";
import { aiEnabled } from "@/lib/ai/claude";
import { assistantChat, searchKb } from "@/lib/chat/pinecone";
import { guardAiRequest } from "@/lib/server/guard";

export const dynamic = "force-dynamic";

const body = z
  .object({
    messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(1000) })).min(1).max(12),
  })
  .strict();

/** Below this Pinecone score the question is treated as off-topic (on-topic ≈ 0.24+, off-topic ≈ 0.13). */
const MIN_SCORE = 0.18;

const SYSTEM = `You are Parakh's website assistant. Parakh turns WhatsApp jewellery enquiries into trusted quotes for Indian jewellers.
You talk to (a) jewellers deciding whether to use Parakh and (b) customers who received a Parakh quote link.
Rules:
- Answer ONLY from the CONTEXT below. If it does not cover the question, say you don't have that information and suggest they click "Get Started Free" to try it. Never invent features, prices, discounts or contact details.
- Never calculate or quote a price for a specific piece yourself, and never give gold rate or investment advice. You may explain how a quote is calculated and repeat worked examples from the context.
- Mark features as "coming soon" when the context says they are not available yet.
- Reply in the user's language (English, Hinglish, Hindi or Marathi). Be warm and brief: under 90 words, no markdown headings, short bullets only when listing steps.`;

const FALLBACK = "I can help with questions about how Parakh works, quotes, pricing, IBJA comparison, rate locks and getting started. Could you ask about one of those?";

export async function POST(req: Request) {
  const blocked = guardAiRequest(req, 20);
  if (blocked) return NextResponse.json({ error: blocked }, { status: 429 });
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success || parsed.data.messages.at(-1)?.role !== "user") {
    return NextResponse.json({ error: "Send a short question and try again." }, { status: 400 });
  }
  const messages = parsed.data.messages;

  // 1. Pinecone Assistant: answers from the documents uploaded to the "parakh" assistant.
  const fromAssistant = await assistantChat(messages);
  if (fromAssistant) return NextResponse.json(fromAssistant);

  // 2. Fallback: our own knowledge base in the Pinecone index (below).

  // Search with the last user message plus the one before it, so follow-ups like "and the advance?" keep their topic.
  const recentUser = messages.filter((m) => m.role === "user").slice(-2).map((m) => m.content).join(" ");
  const hits = await searchKb(recentUser, 4);
  if (!hits) return NextResponse.json({ reply: "The assistant is unavailable right now. Please try again in a moment.", sources: [] }, { status: 503 });

  const relevant = hits.filter((h) => h.score >= MIN_SCORE);
  if (relevant.length === 0) return NextResponse.json({ reply: FALLBACK, sources: [] });
  const sources = relevant.slice(0, 3).map((h) => h.title);

  if (aiEnabled()) {
    try {
      const context = relevant.map((h, i) => `[${i + 1}] ${h.title}\n${h.body}`).join("\n\n");
      const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY, timeout: 15000, maxRetries: 1 });
      const msg = await client.messages.create({
        model: process.env.ANTHROPIC_MODEL || "claude-haiku-5-5",
        max_tokens: 400,
        system: `${SYSTEM}\n\nCONTEXT:\n${context}`,
        messages,
      });
      const block = msg.content.find((b) => b.type === "text");
      if (block && block.type === "text" && block.text.trim()) return NextResponse.json({ reply: block.text.trim(), sources });
    } catch (e) {
      console.error("[chat] claude failed", e instanceof Anthropic.APIError ? e.status : "network/timeout");
    }
  }

  // No Claude key (or it failed): answer straight from the best matching knowledge-base entry.
  return NextResponse.json({ reply: relevant[0].body, sources: [relevant[0].title] });
}
