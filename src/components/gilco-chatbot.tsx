"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { getGilcoReply, type GilcoAction } from "@/lib/gilco-brain";
import { SITE } from "@/lib/data";

type Msg = { role: "user" | "bot"; text: string; actions?: GilcoAction[] };

const WELCOME =
  "Hello, welcome to GILCOLINA ENTERPRISE. How can I help you today?";

const QUICK = [
  "What services do you offer?",
  "How do I place an order?",
  "Where are you located?",
  "How can I contact you?",
  "Show me CCTV products",
  "Take me to the shop",
];

export function GilcoChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([]);
  const endRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ role: "bot", text: WELCOME }]);
    }
  }, [open, messages.length]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const pushBot = useCallback((text: string, actions?: GilcoAction[]) => {
    setMessages((m) => [...m, { role: "bot", text, actions }]);
  }, []);

  const handleSend = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      setMessages((m) => [...m, { role: "user", text: trimmed }]);

      const lower = trimmed.toLowerCase();
      if (lower.includes("take me to the shop")) {
        pushBot("Opening the shop for you.");
        router.push("/shop");
        return;
      }
      if (lower.includes("show me cctv") || lower.includes("cctv product")) {
        pushBot(
          "Opening the shop with the CCTV filter. You can change the filter anytime.",
          [{ label: "Open shop (CCTV)", href: "/shop?category=cctv" }],
        );
        router.push("/shop?category=cctv");
        return;
      }

      const reply = getGilcoReply(trimmed);
      pushBot(reply.text, reply.actions);
    },
    [pushBot, router],
  );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
    setInput("");
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-5 right-5 z-[95] flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand-green to-brand-green-dark text-white shadow-lg shadow-brand-green/35 transition hover:scale-105 hover:shadow-xl md:bottom-6 md:right-6"
        aria-expanded={open}
        aria-label={open ? "Close GILCO assistant" : "Open GILCO assistant"}
      >
        {open ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageCircle className="h-7 w-7" />
        )}
      </button>

      {open ? (
        <div
          className="fixed bottom-[5.25rem] right-5 z-[95] flex w-[min(100vw-2rem,22rem)] flex-col overflow-hidden rounded-2xl border border-brand-green/20 bg-white shadow-2xl shadow-neutral-900/15 md:bottom-[5.5rem] md:right-6 md:w-[22rem]"
          role="dialog"
          aria-label="GILCO assistant"
        >
          <div className="flex items-center gap-2 border-b border-neutral-100 bg-gradient-to-r from-emerald-50/90 to-sky-50/80 px-3 py-2.5">
            <div className="relative h-9 w-9 overflow-hidden rounded-full border border-white bg-white shadow-sm">
              <Image
                src="/images/sublogo.png"
                alt=""
                width={36}
                height={36}
                className="object-contain p-0.5"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-neutral-900">GILCO</p>
              <p className="truncate text-xs text-neutral-500">
                {SITE.shortName} assistant
              </p>
            </div>
          </div>

          <div className="max-h-[min(52vh,360px)] space-y-3 overflow-y-auto px-3 py-3">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[92%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-brand-green text-white"
                      : "bg-neutral-100 text-neutral-800"
                  }`}
                >
                  {msg.text}
                  {msg.actions?.length ? (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {msg.actions.map((a) => (
                        <Link
                          key={a.href + a.label}
                          href={a.href}
                          className="inline-block rounded-lg bg-white/90 px-2 py-1 text-xs font-semibold text-brand-green-dark ring-1 ring-brand-green/30 hover:bg-white"
                          onClick={() => setOpen(false)}
                        >
                          {a.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="border-t border-neutral-100 bg-neutral-50/80 px-2 py-2">
            <p className="mb-1.5 px-1 text-[10px] font-medium uppercase tracking-wide text-neutral-400">
              Quick questions
            </p>
            <div className="mb-2 flex flex-wrap gap-1">
              {QUICK.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleSend(q)}
                  className="rounded-full border border-brand-green/20 bg-white px-2 py-1 text-left text-[11px] font-medium text-neutral-700 transition hover:border-brand-green hover:bg-emerald-50"
                >
                  {q}
                </button>
              ))}
            </div>
            <form onSubmit={onSubmit} className="flex gap-1.5">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message..."
                className="min-w-0 flex-1 rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm outline-none ring-brand-blue/20 focus:border-brand-blue focus:ring-2"
              />
              <button
                type="submit"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-green text-white transition hover:bg-brand-green-dark"
                aria-label="Send"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
            <p className="mt-1.5 px-1 text-[10px] text-neutral-400">
              Demo assistant. Not connected to live AI.
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
