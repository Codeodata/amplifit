"use client";

import { useState, useRef, useEffect } from "react";
import { Sparkles, X, Send, Loader2 } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

export function CoachChat() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "assistant", content: "¡Hola! Soy tu coach de AmpliFit. Preguntame sobre tu rutina, cómo hacer un ejercicio o pedime una alternativa. 💪" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, open]);

  async function send() {
    const text = input.trim();
    if (!text || loading) return;
    const history = msgs.filter((m) => m.content).slice(-10);
    const next = [...msgs, { role: "user" as const, content: text }];
    setMsgs(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/client/ai/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history }),
      });
      const data = await res.json();
      setMsgs((m) => [...m, { role: "assistant", content: res.ok ? data.reply : (data.error || "No pude responder ahora.") }]);
    } catch {
      setMsgs((m) => [...m, { role: "assistant", content: "Error de red. Probá de nuevo." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Abrir coach IA"
          className="fixed z-50 bottom-5 right-5 w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
          style={{ background: "linear-gradient(135deg,#f472b6,#60a5fa)", color: "#fff" }}
        >
          <Sparkles className="h-6 w-6" />
        </button>
      )}

      {open && (
        <div
          className="fixed z-50 bottom-5 right-5 left-5 sm:left-auto sm:w-96 rounded-2xl flex flex-col overflow-hidden shadow-2xl"
          style={{ background: "var(--bg-panel)", border: "1px solid var(--border)", height: "min(70vh, 560px)" }}
        >
          <div className="flex items-center justify-between px-4 py-3" style={{ background: "linear-gradient(135deg,#f472b6,#60a5fa)" }}>
            <span className="font-bold text-sm flex items-center gap-2 text-white">
              <Sparkles className="h-4 w-4" /> Coach IA
            </span>
            <button onClick={() => setOpen(false)} className="text-white/90" aria-label="Cerrar">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 flex flex-col gap-3">
            {msgs.map((m, i) => (
              <div
                key={i}
                className="max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed whitespace-pre-wrap"
                style={
                  m.role === "user"
                    ? { alignSelf: "flex-end", background: "var(--accent)", color: "var(--accent-fg)" }
                    : { alignSelf: "flex-start", background: "var(--bg-hover)", color: "var(--text)" }
                }
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="self-start rounded-2xl px-3 py-2" style={{ background: "var(--bg-hover)", color: "var(--text-3)" }}>
                <Loader2 className="h-4 w-4 animate-spin" />
              </div>
            )}
          </div>

          <div className="p-3 flex items-center gap-2" style={{ borderTop: "1px solid var(--border)" }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Escribí tu pregunta…"
              className="flex-1 text-sm px-3 py-2 rounded-xl outline-none"
              style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
            />
            <button
              onClick={send}
              disabled={loading}
              aria-label="Enviar"
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: "var(--accent)", color: "var(--accent-fg)", opacity: loading ? 0.6 : 1 }}
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
