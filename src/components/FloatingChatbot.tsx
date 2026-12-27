"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRightIcon, CloseIcon } from "./Icons";
import { HtkBotAvatar } from "./chatbot/HtkBotAvatar";
import { generateBotReply, QUICK_QUESTIONS } from "./chatbot/botEngine";
import type { AvatarState, ChatMessage, ScrollDirection } from "./chatbot/types";

const STATE_BADGE: Record<AvatarState, string> = {
  idle: "Ask HTK Studios",
  scrolling: "Scrolling with you",
  typing: "Listening…",
  asking: "Thinking…",
  answering: "Answering…",
};

const WELCOME_MSG: ChatMessage = {
  id: "welcome",
  sender: "bot",
  text: "Hi! I'm the HTK Studios assistant. Ask me about how commission works, ads ownership, or our 6-step process.",
  action: { label: "Try Commission Calculator", href: "#calculator" },
};

export function FloatingChatbot() {
  const [open, setOpen] = useState(false);
  const [avatarState, setAvatarState] = useState<AvatarState>("idle");
  const [scrollDir, setScrollDir] = useState<ScrollDirection>("none");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MSG]);

  const lastScrollY = useRef(0);
  const scrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const typingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const replyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const streamTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // React dynamically to website scrolling
  useEffect(() => {
    function handleScroll() {
      const y = window.scrollY;
      if (Math.abs(y - lastScrollY.current) < 4) return;
      const dir: ScrollDirection = y > lastScrollY.current ? "down" : "up";
      lastScrollY.current = y;
      setScrollDir(dir);

      setAvatarState((prev) =>
        prev === "asking" || prev === "answering" || prev === "typing"
          ? prev
          : "scrolling",
      );

      if (scrollTimer.current) clearTimeout(scrollTimer.current);
      scrollTimer.current = setTimeout(() => {
        setAvatarState((prev) => (prev === "scrolling" ? "idle" : prev));
        setScrollDir("none");
      }, 650);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimer.current) clearTimeout(scrollTimer.current);
    };
  }, []);

  // Auto-scroll messages and focus input when opened
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, avatarState]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [open]);

  // Close on Escape key
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && open) setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (typingTimer.current) clearTimeout(typingTimer.current);
      if (replyTimer.current) clearTimeout(replyTimer.current);
      if (streamTimer.current) clearInterval(streamTimer.current);
    };
  }, []);

  function handleInputChange(value: string) {
    setInput(value);
    if (avatarState !== "asking" && avatarState !== "answering") {
      setAvatarState(value.trim() ? "typing" : "idle");
    }
    if (typingTimer.current) clearTimeout(typingTimer.current);
    if (value.trim()) {
      typingTimer.current = setTimeout(() => {
        setAvatarState((prev) => (prev === "typing" ? "idle" : prev));
      }, 1500);
    }
  }

  function sendQuestion(rawText: string) {
    const trimmed = rawText.trim();
    if (!trimmed) return;
    if (typingTimer.current) clearTimeout(typingTimer.current);
    if (replyTimer.current) clearTimeout(replyTimer.current);
    if (streamTimer.current) clearInterval(streamTimer.current);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setAvatarState("asking");

    // Simulate thinking briefly, then stream answer smoothly
    replyTimer.current = setTimeout(() => {
      const reply = generateBotReply(trimmed);
      const botId = `bot-${Date.now()}`;
      setAvatarState("answering");
      setMessages((prev) => [
        ...prev,
        { id: botId, sender: "bot", text: "" },
      ]);

      const words = reply.text.split(" ");
      let idx = 0;
      streamTimer.current = setInterval(() => {
        idx += 2;
        const partial = words.slice(0, idx).join(" ");
        const isDone = idx >= words.length;
        setMessages((prev) =>
          prev.map((m) =>
            m.id === botId
              ? {
                  ...m,
                  text: isDone ? reply.text : partial,
                  action: isDone ? reply.action : undefined,
                }
              : m,
          ),
        );
        if (isDone) {
          if (streamTimer.current) clearInterval(streamTimer.current);
          setTimeout(() => setAvatarState("idle"), 550);
        }
      }, 55);
    }, 650);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    sendQuestion(input);
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
      {/* Chat Window */}
      {open && (
        <div
          role="dialog"
          aria-label="HTK Studios Assistant"
          className="flex w-[calc(100vw-2rem)] max-w-[360px] flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] shadow-2xl"
        >
          {/* Header with Dynamic Animated Avatar */}
          <div className="flex items-center justify-between border-b border-[#1b4f69] bg-[#0e3449] px-4 py-3 text-[#f0f5f5] dark:border-[#c2cbc9] dark:bg-white dark:text-[#0e3449]">
            <div className="flex items-center gap-3">
              <HtkBotAvatar state={avatarState} scrollDir={scrollDir} size="sm" />
              <div className="leading-tight">
                <p className="font-[var(--font-display)] text-sm font-bold">
                  HTK Studios Assistant
                </p>
                <p className="text-[11px] font-medium text-[#a7d8d6] dark:text-[#156663]">
                  {STATE_BADGE[avatarState]}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#1b4f69] text-[#a7d8d6] transition-colors hover:bg-[#156663]/50 hover:text-white dark:border-[#c2cbc9] dark:text-[#0e3449] dark:hover:bg-[#e4e4e3]"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            aria-live="polite"
            className="max-h-[300px] min-h-[190px] space-y-3 overflow-y-auto bg-[var(--surface)] p-4"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line sm:text-[13px] ${
                    msg.sender === "user"
                      ? "rounded-br-sm bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "rounded-bl-sm border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--foreground)]"
                  }`}
                >
                  {msg.text || (
                    <span className="inline-flex gap-1 py-1">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent-bright)]" />
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent-bright)] [animation-delay:120ms]" />
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent-bright)] [animation-delay:240ms]" />
                    </span>
                  )}
                  {msg.action && (
                    <a
                      href={msg.action.href}
                      target={msg.action.external ? "_blank" : undefined}
                      rel={msg.action.external ? "noopener noreferrer" : undefined}
                      onClick={() => {
                        if (!msg.action?.external) setOpen(false);
                      }}
                      className="mt-2.5 inline-flex items-center gap-1 rounded-lg bg-[var(--accent)] px-2.5 py-1 text-[11px] font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      {msg.action.label}
                      <ArrowRightIcon className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Quick Question Chips */}
          <div className="flex gap-1.5 overflow-x-auto border-t border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-2">
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendQuestion(q)}
                className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent-bright)] hover:text-[var(--accent)]"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[var(--border)] bg-[var(--surface-elevated)] p-2.5"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder="Ask about commission, ads, or steps…"
              aria-label="Ask HTK Studios Assistant a question"
              className="h-9 flex-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-xs text-[var(--foreground)] placeholder:text-[var(--foreground-muted)]/60"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send message"
              className="inline-flex h-9 items-center justify-center rounded-lg bg-[var(--accent)] px-3.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
            >
              Send
            </button>
          </form>
        </div>
      )}

      {/* Floating Launcher Pill with Dynamic Avatar */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Close HTK Studios Assistant assistant" : "Open HTK Studios Assistant assistant"}
        className="group flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[#0e3449] py-1.5 pr-4 pl-1.5 text-[#f0f5f5] shadow-xl transition-all hover:scale-[1.03] active:scale-[0.98] dark:border-[#a7d8d6] dark:bg-white dark:text-[#0e3449]"
      >
        <HtkBotAvatar state={avatarState} scrollDir={scrollDir} size="lg" />
        <span className="text-left leading-tight">
          <span className="block font-[var(--font-display)] text-xs font-bold sm:text-sm">
            {open ? "Hide Chat" : STATE_BADGE[avatarState]}
          </span>
          <span className="block text-[10px] text-[#a7d8d6] dark:text-[#156663]">
            {scrollDir === "up"
              ? "Back to top?"
              : scrollDir === "down"
                ? "Exploring…"
                : "Instant HTK guide"}
          </span>
        </span>
      </button>
    </div>
  );
}
