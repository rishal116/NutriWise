"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Send, X, MessageCircle } from "lucide-react";

import type { ChatMessagePayload } from "@/socket/video.socket";
import { CHAT_MAX_LENGTH } from "@/lib/webrtc/config";

interface ChatPanelProps {
  messages: ChatMessagePayload[];
  selfId: string | undefined;
  participantName: string;
  onSend: (text: string) => void;
  onClose: () => void;
}

const formatTime = (iso: string): string =>
  new Date(iso).toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

const ChatPanel = ({
  messages,
  selfId,
  participantName,
  onSend,
  onClose,
}: ChatPanelProps) => {
  const [draft, setDraft] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = draft.trim();

    if (!message) return;

    onSend(message);
    setDraft("");
  };

  return (
    <aside className="absolute inset-x-0 bottom-0 z-40 flex h-[min(75dvh,680px)] flex-col overflow-hidden rounded-t-2xl border border-white/10 bg-[#171717] shadow-2xl md:static md:h-full md:w-80 lg:w-96 md:shrink-0 md:rounded-none md:border-y-0 md:border-l md:border-r-0">
      <header className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
            <MessageCircle size={19} />
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">In-call chat</h2>
            <p className="mt-0.5 text-xs text-neutral-500">
              {messages.length} {messages.length === 1 ? "message" : "messages"}
            </p>
          </div>
        </div>

        <button
          type="button"
          aria-label="Close chat"
          onClick={onClose}
          className="flex h-9 w-9 items-center justify-center rounded-xl text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white"
        >
          <X size={19} />
        </button>
      </header>

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain px-4 py-5">
        {messages.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-800 text-neutral-500">
              <MessageCircle size={25} />
            </div>

            <h3 className="text-sm font-medium text-neutral-200">
              No messages yet
            </h3>

            <p className="mt-1 max-w-52 text-xs leading-relaxed text-neutral-500">
              Send a message to start the conversation.
            </p>
          </div>
        ) : (
          messages.map((message) => {
            const mine = message.senderId === selfId;

            return (
              <div
                key={message.id}
                className={`flex w-full flex-col ${
                  mine ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] break-words rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    mine
                      ? "rounded-br-md bg-emerald-600 text-white"
                      : "rounded-bl-md border border-white/5 bg-neutral-800 text-neutral-100"
                  }`}
                >
                  {message.text}
                </div>

                <span className="mt-1 px-1 text-[10px] text-neutral-500">
                  {mine ? "You" : participantName} ·{" "}
                  {formatTime(message.sentAt)}
                </span>
              </div>
            );
          })
        )}

        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={handleSubmit}
        className="shrink-0 border-t border-white/10 bg-[#171717] p-3 pb-[max(12px,env(safe-area-inset-bottom))]"
      >
        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-neutral-900 p-1.5 transition-colors focus-within:border-emerald-500/50">
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={CHAT_MAX_LENGTH}
            placeholder="Type a message..."
            aria-label="Type a message"
            className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-neutral-500"
          />

          <button
            type="submit"
            aria-label="Send message"
            disabled={!draft.trim()}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white transition-colors hover:bg-emerald-500 disabled:cursor-not-allowed disabled:bg-neutral-800 disabled:text-neutral-500"
          >
            <Send size={16} />
          </button>
        </div>

        <p className="mt-2 px-1 text-[10px] text-neutral-600">
          Messages are visible only during this call.
        </p>
      </form>
    </aside>
  );
};

export default ChatPanel;
