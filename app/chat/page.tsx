"use client";

import { useChat } from "ai/react";
import { useEffect, useRef, useState, useMemo } from "react";
import { Send, Loader2, CheckCheck, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { AVATARS } from "../avatars";

type Persona = "stefano" | "solange" | "susana" | "axel" | "kiara";

const PERSONAS: {
  id: Persona;
  name: string;
  subtitle: string;
  greeting: string;
  description: string;
  color: string;
  status: string;
}[] = [
  {
    id: "stefano",
    name: "Estefi",
    subtitle: "Stefano",
    greeting: "Ya ma, dime",
    description: "En línea",
    color: "from-emerald-500 to-teal-600",
    status: "en línea",
  },
  {
    id: "solange",
    name: "Danita",
    subtitle: "Solange",
    greeting: "¡Hola ma!",
    description: "España 🇪🇸",
    color: "from-pink-500 to-rose-600",
    status: "en España",
  },
  {
    id: "susana",
    name: "Abuela",
    subtitle: "Susana",
    greeting: "Hola Orne",
    description: "Tranquila",
    color: "from-amber-500 to-orange-600",
    status: "disponible",
  },
  {
    id: "axel",
    name: "Axel",
    subtitle: "Perrito",
    greeting: "Guau ma... ¿parque?",
    description: "Listo para jugar",
    color: "from-blue-500 to-indigo-600",
    status: "alerta 🐕",
  },
  {
    id: "kiara",
    name: "Kiara",
    subtitle: "Perrita",
    greeting: "Hola ma... ¿me rascan?",
    description: "Consentida",
    color: "from-rose-400 to-pink-600",
    status: "cómoda 💤",
  },
];

const FALLBACK_REPLIES: Record<Persona, string> = {
  stefano: "Ma, se me cortó el mensaje 😅. ¿Me escribes de nuevo?",
  solange: "Ma, se me fue el mensaje 😅. Mándamelo otra vez.",
  susana: "Orne, no te entendí bien. Escríbeme de nuevo, hijita.",
  axel: "Guau ma, se me escapó el mensaje. ¿Me dices otra vez? 🐾",
  kiara: "Ma, se me quedó el mensaje a medias. ¿Me hablas otra vez? 🐾",
};

function Snow() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: `${(i * 17 + 5) % 100}%`,
        delay: `${(i * 0.37) % 8}s`,
        duration: `${8 + (i % 7)}s`,
        size: `${3 + (i % 5)}px`,
        opacity: 0.25 + (i % 5) * 0.1,
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-[1]">
      {flakes.map((f) => (
        <span
          key={f.id}
          className="snowflake"
          style={{
            left: f.left,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDelay: f.delay,
            animationDuration: f.duration,
          }}
        />
      ))}
    </div>
  );
}

function Avatar({
  src,
  name,
  size = "md",
}: {
  src: string;
  name: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizeClass =
    size === "sm" ? "w-8 h-8" : size === "lg" ? "w-16 h-16" : "w-10 h-10";
  return (
    <img
      src={src}
      alt={name}
      className={`holiday-chat__avatar ${sizeClass} rounded-full object-cover flex-shrink-0 ring-2 ring-zinc-800`}
    />
  );
}

export default function ChatPage() {
  const [persona, setPersona] = useState<Persona>("stefano");
  const current = PERSONAS.find((p) => p.id === persona)!;
  const avatar = AVATARS[persona];

  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    isLoading,
    setMessages,
  } = useChat({
    api: "/api/chat",
    body: { persona },
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const pendingResponseRef = useRef(false);
  const [fallbackMessage, setFallbackMessage] = useState<string | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [persona]);

  // If a request ends without visible assistant text, show a character-specific
  // recovery message instead of leaving the conversation with a blank reply.
  useEffect(() => {
    if (isLoading) {
      pendingResponseRef.current = true;
      setFallbackMessage(null);
      return;
    }

    const lastMessage = messages[messages.length - 1];
    const hasAssistantText =
      lastMessage?.role === "assistant" && Boolean(lastMessage.content?.trim());

    if (pendingResponseRef.current) {
      pendingResponseRef.current = false;
      setFallbackMessage(hasAssistantText ? null : FALLBACK_REPLIES[persona]);
      return;
    }

    if (hasAssistantText) {
      setFallbackMessage(null);
    }
  }, [isLoading, messages, persona]);

  const switchPersona = (id: Persona) => {
    if (id === persona || isLoading) return;
    setPersona(id);
    setFallbackMessage(null);
    setMessages([]);
  };

  const formatTime = () => {
    const now = new Date();
    return now.toLocaleTimeString("es-PE", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  // Typing indicator only until the first characters of the reply arrive
  const lastMsg = messages[messages.length - 1];
  const hasStreamingText =
    lastMsg?.role === "assistant" && (lastMsg.content?.length ?? 0) > 0;
  const showTyping = isLoading && !hasStreamingText;

  return (
    <div className="holiday-chat relative flex flex-col h-dvh w-full text-zinc-100 overflow-hidden">
      <Snow />

      <header className="holiday-chat__header relative z-10 px-3 py-3 flex items-center gap-3 sticky top-0 shadow-md">
        <Link
          href="/"
          className="p-1.5 -ml-1 rounded-full text-zinc-400 hover:text-zinc-100 hover:bg-zinc-700/50 transition-colors"
          title="Volver a la carta"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <Avatar src={avatar} name={current.name} size="md" />
        <div className="flex-1 min-w-0">
          <h1 className="font-medium text-[16px] leading-tight truncate">
            {current.name}
          </h1>
          <p className="text-[12px] text-emerald-400/90 truncate">
            {isLoading ? "escribiendo…" : current.status}
          </p>
        </div>
      </header>

      <div className="holiday-chat__people relative z-10 border-b px-2 py-2.5 flex gap-2 overflow-x-auto">
        {PERSONAS.map((p) => (
          <button
            key={p.id}
            onClick={() => switchPersona(p.id)}
            disabled={isLoading}
            className={`holiday-chat__person flex items-center gap-2 rounded-full pl-1 pr-3 py-1.5 text-sm transition-all flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed ${
              persona === p.id ? "holiday-chat__person--active" : "hover:bg-zinc-800"
            }`}
          >
            <img
              src={AVATARS[p.id]}
              alt={p.name}
              className="w-7 h-7 rounded-full object-cover"
            />
            <span className="font-medium text-[13px]">{p.name}</span>
          </button>
        ))}
      </div>

      <div className="holiday-chat__thread relative z-10 flex-1 overflow-y-auto px-3 py-5 space-y-1">
        {messages.length === 0 && !isLoading && (
          <div className="flex flex-col items-center justify-center h-full text-center px-6">
            <Avatar src={avatar} name={current.name} size="lg" />
            <h2 className="text-lg font-medium mt-4 mb-1">{current.name}</h2>
            <p className="text-zinc-500 text-sm mb-6">{current.description}</p>
            <div className="bg-[#1f2c34] rounded-xl px-4 py-3 max-w-xs">
              <p className="text-sm text-zinc-300">{current.greeting}</p>
              <p className="text-[11px] text-zinc-500 mt-1 text-right">
                {formatTime()}
              </p>
            </div>
          </div>
        )}

        {messages.map((m, i) => {
          const isUser = m.role === "user";

          // Don't render an empty assistant bubble while still loading —
          // the typing dots row handles that state (one row only).
          if (!isUser && !(m.content?.length > 0) && isLoading) {
            return null;
          }

          // Skip empty assistant messages entirely (no leftover blanks)
          if (!isUser && !(m.content?.length > 0)) {
            return null;
          }

          const showAvatar =
            !isUser && (i === 0 || messages[i - 1]?.role === "user");

          return (
            <div
              key={m.id}
              className={`flex gap-2 ${isUser ? "justify-end" : "justify-start"} ${
                showAvatar ? "mt-3" : "mt-0.5"
              }`}
            >
              {!isUser && (
                <div className="w-8 flex-shrink-0">
                  {showAvatar ? (
                    <Avatar src={avatar} name={current.name} size="sm" />
                  ) : null}
                </div>
              )}

              <div
                className={`relative max-w-[85%] sm:max-w-[70%] rounded-2xl px-3 py-1.5 text-[14.5px] leading-snug shadow-sm ${
                  isUser
                    ? "holiday-chat__bubble--user text-white rounded-br-md"
                    : "holiday-chat__bubble--assistant text-zinc-100 rounded-bl-md"
                }`}
              >
                <div className="whitespace-pre-wrap pr-14">{m.content}</div>
                <span
                  className={`absolute bottom-1 right-2 text-[10px] flex items-center gap-0.5 ${
                    isUser ? "text-emerald-200/70" : "text-zinc-500"
                  }`}
                >
                  {formatTime()}
                  {isUser && <CheckCheck className="w-3.5 h-3.5 ml-0.5" />}
                </span>
              </div>
            </div>
          );
        })}

        {showTyping && (
          <div className="flex gap-2 justify-start mt-3">
            <Avatar src={avatar} name={current.name} size="sm" />
            <div className="bg-[#1f2c34] rounded-2xl rounded-bl-md px-4 py-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce [animation-delay:0ms]" />
                <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce [animation-delay:150ms]" />
                <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce [animation-delay:300ms]" />
              </div>
            </div>
          </div>
        )}

        {fallbackMessage && (
          <div className="flex gap-2 justify-start mt-3" role="status" aria-live="polite">
            <Avatar src={avatar} name={current.name} size="sm" />
            <div className="relative max-w-[85%] sm:max-w-[70%] rounded-2xl rounded-bl-md px-3 py-1.5 text-[14.5px] leading-snug shadow-sm bg-[#1f2c34] text-zinc-100">
              <div className="whitespace-pre-wrap pr-14">{fallbackMessage}</div>
              <span className="absolute bottom-1 right-2 text-[10px] text-zinc-500">
                {formatTime()}
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="holiday-chat__composer relative z-10 px-2 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <form
          onSubmit={(event) => {
            setFallbackMessage(null);
            handleSubmit(event);
          }}
          className="flex items-end gap-2"
        >
          <div className="holiday-chat__input flex-1 flex items-center rounded-full px-4 py-1.5">
            <input
              ref={inputRef}
              className="flex-1 bg-transparent outline-none text-[15px] placeholder:text-zinc-400/70 py-2.5"
              value={input}
              onChange={handleInputChange}
              placeholder="Mensaje"
              disabled={isLoading}
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="holiday-chat__send w-12 h-12 rounded-full disabled:opacity-40 flex items-center justify-center transition-all hover:-translate-y-0.5 flex-shrink-0"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin text-white" />
            ) : (
              <Send className="w-5 h-5 text-white ml-0.5" />
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
