"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { MessageCircle, Send, Sparkles, X } from "lucide-react";
import { API_BASE_URL } from "@/lib/api";
import ChatMessage, { ChatMessageData } from "./chat-message";

const MAX_INPUT_LENGTH = 500;
const MAX_HISTORY = 12;

const WELCOME_MESSAGE: ChatMessageData = {
  id: "welcome",
  role: "assistant",
  welcome: true,
  content:
    "Hi! I'm PixelMart AI Assistant. Ask me about products, request recommendations, or ask me anything about programming, technology, English learning and more.",
};

let messageCounter = 0;
const nextMessageId = () => {
  messageCounter += 1;
  return `msg-${messageCounter}`;
};

export default function AiChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessageData[]>([]);
  const [loading, setLoading] = useState(false);
  const inFlightRef = useRef(false);
  const openedOnceRef = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const toggleOpen = () => {
    const next = !open;
    setOpen(next);

    if (next && !openedOnceRef.current) {
      openedOnceRef.current = true;
      setMessages([{ ...WELCOME_MESSAGE, id: nextMessageId() }]);
    }

    if (next) {
      window.setTimeout(() => inputRef.current?.focus(), 50);
    }
  };

  const closeChat = () => setOpen(false);

  // Close with the Escape key while the panel is open.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Scroll to the newest message.
  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const content = input.trim();
    if (!content || inFlightRef.current) return;

    inFlightRef.current = true;
    setLoading(true);
    setInput("");

    const userMessage: ChatMessageData = {
      id: nextMessageId(),
      role: "user",
      content,
    };
    const history = [...messages, userMessage]
      .filter(
        (message) =>
          !message.welcome &&
          !message.error &&
          (message.role === "user" || message.role === "assistant")
      )
      .slice(-MAX_HISTORY)
      .map((message) => ({ role: message.role, content: message.content }));

    setMessages((current) => [...current, userMessage]);

    try {
      const response = await fetch(`${API_BASE_URL}/api/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.message || "AI chat is temporarily unavailable."
        );
      }

      const data = result?.data ?? {};
      const assistantMessage: ChatMessageData = {
        id: nextMessageId(),
        role: "assistant",
        content:
          typeof data.reply === "string" && data.reply
            ? data.reply
            : "I couldn't produce an answer. Please try again.",
        products: Array.isArray(data.products) ? data.products : [],
      };

      setMessages((current) => [...current, assistantMessage]);
    } catch (requestError) {
      const errorMessage: ChatMessageData = {
        id: nextMessageId(),
        role: "assistant",
        error: true,
        content:
          requestError instanceof Error
            ? requestError.message
            : "AI chat is temporarily unavailable.",
      };

      setMessages((current) => [...current, errorMessage]);
    } finally {
      inFlightRef.current = false;
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const sendDisabled = loading || !input.trim();

  return (
    <>
      {/* Floating action button */}
      {!open && (
        <button
          type="button"
          onClick={toggleOpen}
          aria-label="Open PixelMart AI Assistant"
          className="fixed bottom-5 right-5 z-50 flex size-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-900/25 transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:bottom-6 sm:right-6"
        >
          <MessageCircle className="size-6" aria-hidden="true" />
        </button>
      )}

      {/* Chat panel */}
      {open && (
        <section
          aria-label="PixelMart AI Assistant chat"
          className="fixed bottom-4 right-4 z-50 flex h-[min(72vh,560px)] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border bg-white shadow-2xl shadow-slate-900/20 sm:right-6"
        >
          {/* Header */}
          <header className="flex items-center gap-3 bg-blue-600 px-4 py-3 text-white">
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/20"
            >
              <Sparkles className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-sm font-semibold">
                PixelMart AI Assistant
              </h2>
              <p className="flex items-center gap-1.5 text-xs text-blue-100">
                <span
                  aria-hidden="true"
                  className="inline-block size-2 rounded-full bg-green-400 animate-pulse"
                />
                Online
              </p>
            </div>
            <button
              type="button"
              onClick={closeChat}
              aria-label="Close chat"
              className="flex size-8 items-center justify-center rounded-full transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </header>

          {/* Messages */}
          <div
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            className="flex-1 space-y-3 overflow-y-auto bg-slate-50 px-3 py-4"
          >
            <div role="list" className="space-y-3">
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
            </div>

            {loading && (
              <div className="flex justify-start" role="status">
                <span className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border bg-white px-4 py-3">
                  <span
                    aria-hidden="true"
                    className="size-1.5 animate-bounce rounded-full bg-blue-400 [animation-delay:0ms]"
                  />
                  <span
                    aria-hidden="true"
                    className="size-1.5 animate-bounce rounded-full bg-blue-400 [animation-delay:150ms]"
                  />
                  <span
                    aria-hidden="true"
                    className="size-1.5 animate-bounce rounded-full bg-blue-400 [animation-delay:300ms]"
                  />
                  <span className="sr-only">Assistant is typing…</span>
                </span>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={send}
            className="flex items-center gap-2 border-t bg-white px-3 py-3"
          >
            <label htmlFor="ai-chat-input" className="sr-only">
              Type your message
            </label>
            <input
              id="ai-chat-input"
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              type="text"
              maxLength={MAX_INPUT_LENGTH}
              placeholder="Ask about products or anything else…"
              autoComplete="off"
              className="min-w-0 flex-1 rounded-full border bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
            <button
              type="submit"
              disabled={sendDisabled}
              aria-label="Send message"
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="size-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
