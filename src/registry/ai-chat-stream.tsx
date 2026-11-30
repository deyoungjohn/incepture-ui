"use client";

import { useState, type FormEvent } from "react";
import { ArrowUp, Loader2, Server } from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export interface AiChatStreamProps {
  endpoint?: string;
  title?: string;
}

export function AiChatStream({
  endpoint = "/api/demo/chat",
  title = "Streaming Assistant",
}: AiChatStreamProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hi! Send a message to test real chunked streaming from a Vercel Next.js Route Handler.",
    },
  ]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const prompt = input.trim();
    if (!prompt || streaming) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: prompt,
    };
    const botId = `a-${Date.now() + 1}`;

    setMessages((prev) => [...prev, userMsg, { id: botId, role: "assistant", content: "" }]);
    setInput("");
    setStreaming(true);

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      if (!res.ok || !res.body) {
        throw new Error(`Server returned ${res.status}`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setMessages((prev) =>
          prev.map((m) => (m.id === botId ? { ...m, content: m.content + chunk } : m))
        );
      }
    } catch {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === botId
            ? { ...m, content: "Could not reach the server route. Check your API endpoint." }
            : m
        )
      );
    } finally {
      setStreaming(false);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col overflow-hidden rounded-xl border border-stone-200 bg-white text-stone-900 shadow-sm dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100">
      <div className="flex items-center justify-between border-b border-stone-200 px-4 py-3 dark:border-stone-800">
        <div className="flex items-center gap-2">
          <Server className="h-4 w-4 text-orange-600 dark:text-orange-400" />
          <span className="text-sm font-medium">{title}</span>
        </div>
        <span className="font-mono text-[11px] text-stone-500">POST {endpoint}</span>
      </div>

      <div className="flex max-h-72 min-h-52 flex-col gap-3 overflow-y-auto p-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed ${
              msg.role === "user"
                ? "self-end bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-950"
                : "self-start border border-stone-200 bg-stone-50 text-stone-800 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-200"
            }`}
          >
            {msg.content || (
              <span className="inline-flex items-center gap-1.5 text-xs text-stone-500">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Streaming...
              </span>
            )}
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-stone-200 p-3 dark:border-stone-800"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything (e.g. 'How do I deploy SSR on Vercel?')"
          className="flex-1 rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-sm outline-none focus:border-stone-900 dark:border-stone-800 dark:bg-stone-950 dark:focus:border-stone-200"
        />
        <button
          type="submit"
          disabled={streaming || !input.trim()}
          aria-label="Send message"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-stone-900 text-stone-50 transition hover:bg-stone-800 disabled:opacity-40 dark:bg-stone-100 dark:text-stone-950"
        >
          {streaming ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <ArrowUp className="h-4 w-4" />
          )}
        </button>
      </form>
    </div>
  );
}
