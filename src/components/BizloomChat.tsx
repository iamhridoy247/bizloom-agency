"use client";

import { useEffect, useRef, useState } from "react";
import { LoaderCircle, MessageCircle, Send, X } from "lucide-react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type ChatResponse = {
  reply?: unknown;
  error?: unknown;
};

function isChatResponse(value: unknown): value is ChatResponse {
  return typeof value === "object" && value !== null;
}

export default function BizloomChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! I can help with Bizloom’s website launches, SEO, GEO, and video SEO services. What are you looking to grow?",
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const container = messagesContainerRef.current;
    container?.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
  }, [messages, isLoading]);

  const sendMessage = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const content = draft.trim();
    if (!content || isLoading) return;

    const updatedMessages = [
      ...messages,
      { role: "user" as const, content },
    ].slice(-20);
    setMessages(updatedMessages);
    setDraft("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });
      const result: unknown = await response.json();

      if (!response.ok || !isChatResponse(result)) {
        const errorMessage =
          isChatResponse(result) && typeof result.error === "string"
            ? result.error
            : "Chat is temporarily unavailable. Please try again shortly.";
        throw new Error(errorMessage);
      }

      if (typeof result.reply !== "string" || !result.reply.trim()) {
        throw new Error("Chat could not prepare a reply. Please try again.");
      }

      const reply = result.reply.trim();
      setMessages((current) => [
        ...current,
        { role: "assistant", content: reply },
      ]);
    } catch (error) {
      console.error("Bizloom chat failed:", error);
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            error instanceof Error
              ? error.message
              : "Chat is temporarily unavailable. Please try again shortly.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[60] font-sans sm:bottom-7 sm:right-7">
      {isOpen && (
        <section
          aria-labelledby="bizloom-chat-title"
          aria-modal="false"
          className="mb-3 flex h-[min(570px,calc(100dvh-6.5rem))] w-[calc(100vw-2.5rem)] max-w-[390px] flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0a0d14] shadow-2xl shadow-black/50"
          role="dialog"
        >
          <header className="flex items-center justify-between border-b border-white/10 bg-[#121824] px-4 py-3.5">
            <div>
              <h2
                className="font-grotesk text-sm font-bold text-white"
                id="bizloom-chat-title"
              >
                Bizloom assistant
              </h2>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Ask about websites, SEO, GEO, or video SEO
              </p>
            </div>
            <button
              aria-label="Close chat"
              className="rounded p-2 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
              onClick={() => setIsOpen(false)}
              type="button"
            >
              <X aria-hidden="true" size={18} />
            </button>
          </header>

          <div
            aria-live="polite"
            className="chat-scrollbar min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-4"
            data-lenis-prevent
            ref={messagesContainerRef}
            role="log"
          >
            {messages.map((message, index) => (
              <div
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                key={`${message.role}-${index}`}
              >
                <p
                  className={`max-w-[85%] whitespace-pre-wrap rounded-lg px-3 py-2.5 text-sm leading-6 ${
                    message.role === "user"
                      ? "bg-[#00d9e6] text-[#061018]"
                      : "border border-white/10 bg-[#121824] text-slate-200"
                  }`}
                >
                  {message.content}
                </p>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <p className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#121824] px-3 py-2.5 text-sm text-slate-400">
                  <LoaderCircle aria-hidden="true" className="animate-spin" size={15} />
                  Thinking…
                </p>
              </div>
            )}
          </div>

          <form
            className="flex items-center gap-2 border-t border-white/10 p-3"
            onSubmit={sendMessage}
          >
            <label className="sr-only" htmlFor="bizloom-chat-input">
              Your message
            </label>
            <input
              autoComplete="off"
              className="min-w-0 flex-1 rounded-md border border-white/10 bg-[#121824] px-3 py-2.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-[#00d9e6]"
              id="bizloom-chat-input"
              maxLength={2000}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Type your question…"
              ref={inputRef}
              value={draft}
            />
            <button
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#00d9e6] text-[#061018] transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40"
              disabled={!draft.trim() || isLoading}
              type="submit"
            >
              <Send aria-hidden="true" size={16} />
            </button>
          </form>
        </section>
      )}

      <button
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close Bizloom chat" : "Open Bizloom chat"}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#00d9e6] text-[#061018] shadow-lg shadow-cyan-950/40 transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00d9e6]"
        onClick={() => setIsOpen((open) => !open)}
        type="button"
      >
        {isOpen ? (
          <X aria-hidden="true" size={22} />
        ) : (
          <MessageCircle aria-hidden="true" size={23} />
        )}
      </button>
    </div>
  );
}
