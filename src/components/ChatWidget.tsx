"use client";

import { useEffect, useRef, useState } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  suggestedOptions?: string[];
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! I am the LabelRollGuide.com AI Advisor. Tell me your thermal printer model or label size and I will help you check roll compatibility, core size, and cost per 1,000 labels.",
      suggestedOptions: [
        "Which 4x6 rolls fit a Zebra ZD421?",
        "Cost per 1,000 labels: roll vs fanfold",
        "Direct thermal vs thermal transfer for barcodes",
      ],
    },
  ]);

  const visitorIdRef = useRef<string>("lrg-visitor");
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("lrg_visitor_id");
      if (stored) {
        visitorIdRef.current = stored;
      } else {
        const id = "lrg-" + Math.random().toString(36).slice(2, 10);
        localStorage.setItem("lrg_visitor_id", id);
        visitorIdRef.current = id;
      }
    } catch {
      // ignore storage errors
    }

    const onOpen = (e: Event) => {
      const custom = e as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom.detail?.prompt) {
        setInput(custom.detail.prompt);
      }
    };

    window.addEventListener(OPEN_CHAT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  async function sendMessage(text?: string) {
    const msg = (text ?? input).trim();
    if (!msg || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: msg }]);
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorIdRef.current,
          session_id: sessionId,
          page_url: typeof window !== "undefined" ? window.location.href : "",
          message: msg,
        }),
      });
      const data = await res.json();
      if (data.session_id && !sessionId) setSessionId(data.session_id);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.reply ||
            "I can help you verify printer roll compatibility, core size, and cost per 1,000 labels.",
          suggestedOptions: Array.isArray(data.suggested_options) ? data.suggested_options : [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection hiccup — please try again in a moment or use the Printer Roll Finder on our homepage.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="flex h-[480px] w-[340px] flex-col overflow-hidden rounded-2xl border border-[#cbd5e1] bg-white shadow-2xl sm:w-[375px]">
          <div className="flex items-center justify-between bg-[#0f2a4a] px-4 py-3 text-white">
            <div>
              <p className="text-sm font-bold">LabelRollGuide AI Advisor</p>
              <p className="text-[11px] text-[#cbd5e1]">Roll Compatibility &amp; Cost Helper (EN)</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-1 text-xs font-semibold text-white/80 hover:bg-white/10 hover:text-white"
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-[#f8fafc] p-4 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#0f2a4a] text-white"
                      : "border border-[#e2e8f0] bg-white text-[#0f172a]"
                  }`}
                >
                  {m.content}
                </div>
                {m.role === "assistant" && m.suggestedOptions && m.suggestedOptions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.suggestedOptions.map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => sendMessage(opt)}
                        className="rounded-full border border-[#cbd5e1] bg-white px-2.5 py-1 text-[11px] font-medium text-[#0f2a4a] transition hover:border-[#d97706] hover:text-[#d97706]"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="inline-block rounded-xl border border-[#e2e8f0] bg-white px-3 py-2 text-xs text-[#475569]">
                Checking printer specs...
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 border-t border-[#e2e8f0] bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Zebra, Rollo, Dymo, 4x6 rolls..."
              className="flex-1 rounded-lg border border-[#cbd5e1] px-3 py-2 text-sm text-[#0f172a] outline-none focus:border-[#0f2a4a]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-lg bg-[#d97706] px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-[#b45309] disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-[#0f2a4a] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#091d36]"
          aria-label="Open LabelRollGuide AI Advisor"
        >
          <span>Label Roll Advisor</span>
        </button>
      )}
    </div>
  );
}
