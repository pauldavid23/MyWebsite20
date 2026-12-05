"use client";

import { useChat } from "@ai-sdk/react";
import { ArrowUp, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const suggestions = [
  "What do you do at Macquarie?",
  "What cloud platforms have you worked with?",
  "Tell me about your automation work.",
];

export default function DigitalTwin() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const { messages, sendMessage, status, error } = useChat();
  const bottomRef = useRef<HTMLDivElement>(null);
  const busy = status === "submitted" || status === "streaming";
  const lastText = messages.at(-1)?.role === "assistant" && messages.at(-1)?.parts.some((p) => p.type === "text" && p.text);
  const asked = messages.flatMap((m) => (m.role === "user" ? m.parts.map((p) => (p.type === "text" ? p.text : "")) : []));
  const remaining = suggestions.filter((s) => !asked.includes(s));
  // Keep greeting the visitor until they actually send a message.
  const greet = !open && messages.length === 0;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status]);

  function send(text: string) {
    if (!text.trim() || busy) return;
    sendMessage({ text });
    setInput("");
  }

  return (
    <>
      {open && (
        <div className="fixed inset-x-4 bottom-24 z-50 flex h-[min(600px,calc(100dvh-8rem))] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d1b2c]/95 shadow-2xl shadow-black/50 backdrop-blur-xl sm:inset-x-auto sm:right-6 sm:w-[400px]">
          <header className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
            <div className="relative">
              <Image src="/profile.jpg" alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
              <span className="absolute right-0 bottom-0 size-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0d1b2c]" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-white">Paul&apos;s Digital Twin</p>
              <p className="text-xs text-slate-400">AI assistant · Ask about my career</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="size-5" />
            </button>
          </header>

          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 text-sm leading-relaxed [scrollbar-color:rgb(255_255_255/0.15)_transparent] [scrollbar-width:thin]">
            <p className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white/[0.06] px-4 py-2.5 text-slate-200">
              Hi! I&apos;m Paul&apos;s AI twin. Ask me anything about my experience, skills or certifications.
            </p>

            {messages.map((m) => {
              const text = m.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
              if (!text) return null;
              return (
                <p
                  key={m.id}
                  className={
                    m.role === "user"
                      ? "ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-sky-500 px-4 py-2.5 break-words whitespace-pre-wrap text-white"
                      : "max-w-[85%] rounded-2xl rounded-tl-sm bg-white/[0.06] px-4 py-2.5 break-words whitespace-pre-wrap text-slate-200"
                  }
                >
                  {text}
                </p>
              );
            })}

            {busy && !lastText && (
              <div className="flex w-fit gap-1 rounded-2xl rounded-tl-sm bg-white/[0.06] px-4 py-3.5">
                {[0, 150, 300].map((d) => (
                  <span key={d} className="size-1.5 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: `${d}ms` }} />
                ))}
              </div>
            )}

            {!busy && remaining.length > 0 && (
              <div className="flex flex-col items-start gap-2">
                {remaining.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="rounded-full border border-sky-400/30 px-3.5 py-1.5 text-left text-xs text-sky-300 transition hover:bg-sky-400/10"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {error && <p className="text-xs text-rose-300">Sorry, something went wrong. Please try again.</p>}
            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-white/10 p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about my career…"
              aria-label="Message"
              className="flex-1 rounded-xl bg-white/[0.06] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:ring-2 focus:ring-sky-400/50 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || busy}
              aria-label="Send"
              className="flex size-10 items-center justify-center rounded-xl bg-sky-500 text-white transition hover:bg-sky-400 disabled:opacity-40"
            >
              <ArrowUp className="size-4" />
            </button>
          </form>
        </div>
      )}

      <div className="fixed right-6 bottom-6 z-50 flex items-end gap-3">
        {greet && (
          <button
            onClick={() => setOpen(true)}
            className="mb-2 hidden max-w-56 rounded-2xl rounded-br-sm bg-white px-4 py-2.5 text-left text-sm text-ink shadow-xl motion-safe:animate-[fade-up_0.4s_ease-out_1s_both] sm:block"
          >
            Hi! I&apos;m Paul 👋 Ask me anything about my career.
          </button>
        )}
        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close chat" : "Chat with my Digital Twin"}
          className="relative size-16 rounded-full shadow-xl shadow-black/40 ring-2 ring-sky-400 transition hover:-translate-y-0.5"
        >
          {open ? (
            <span className="flex size-full items-center justify-center rounded-full bg-sky-500 text-white">
              <X className="size-6" />
            </span>
          ) : (
            <Image src="/profile.jpg" alt="" width={64} height={64} className="size-full rounded-full object-cover" />
          )}
          {greet && (
            <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-red-500 text-[11px] font-bold text-white ring-2 ring-[#0f2236]">
              1
            </span>
          )}
        </button>
      </div>
    </>
  );
}
