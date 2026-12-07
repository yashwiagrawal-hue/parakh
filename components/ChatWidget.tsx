"use client";

import { MessageCircle, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };

/** The reasons people come to Parakh, as one-tap questions. */
const STARTERS = [
  "What is Parakh?",
  "How does a quote work?",
  "How much does it cost?",
  "What is IBJA and rate lock?",
  "Can it read Hinglish enquiries?",
  "How do I get started?",
];

const GREETING: Msg = {
  role: "assistant",
  content: "Namaste! I'm the Parakh assistant. Ask me how quotes, IBJA comparison and rate locks work, or pick a question below.",
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [msgs, busy, open]);

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: q }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    try {
      // The greeting is UI-only; the API wants the conversation to start with the user.
      const history = next.slice(1).slice(-10);
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: history }) });
      const j = (await r.json().catch(() => ({}))) as { reply?: string; error?: string };
      setMsgs([...next, { role: "assistant", content: j.reply ?? j.error ?? "Something went wrong. Please try again." }]);
    } catch {
      setMsgs([...next, { role: "assistant", content: "I couldn't reach the server. Check your connection and try again." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Chat with Parakh assistant"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-medium text-on-forest shadow-lift transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <MessageCircle aria-hidden size={18} /> Ask Parakh
        </button>
      )}

      {open && (
        <section
          role="dialog"
          aria-label="Parakh assistant"
          className="fixed inset-x-3 bottom-3 z-50 flex h-[min(34rem,calc(100dvh-1.5rem))] flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-lift sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[22rem]"
        >
          <header className="flex items-center justify-between bg-forest px-4 py-3 text-on-forest">
            <div>
              <p className="font-serif text-lg leading-none">Parakh assistant</p>
              <p className="mt-1 text-xs text-on-forest/80">Ask about quotes, pricing and rate locks</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-md p-1.5 hover:bg-white/10">
              <X aria-hidden size={18} />
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <p
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.role === "user" ? "bg-forest text-on-forest" : "bg-gold-tint text-ink"
                  }`}
                >
                  {m.content.replace(/\*\*/g, "")}
                </p>
              </div>
            ))}
            {busy && <p className="text-sm text-muted">Typing…</p>}
            {msgs.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {STARTERS.map((s) => (
                  <button key={s} onClick={() => send(s)} className="rounded-full border border-line px-3 py-1.5 text-xs hover:bg-gold-tint">
                    {s}
                  </button>
                ))}
              </div>
            )}
            <div ref={end} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex gap-2 border-t border-line p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={500}
              placeholder="Type your question…"
              aria-label="Your question"
              className="min-w-0 flex-1 rounded-lg border border-line bg-white px-3 py-2 text-sm"
            />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send" className="btn min-h-10 px-3 disabled:opacity-50">
              <Send aria-hidden size={16} />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
