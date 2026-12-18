"use client";

import { useChat } from "ai/react";
import { useEffect, useRef, useState } from "react";
import { Send, Loader2, CheckCheck } from "lucide-react";
import Link from "next/link";
import { AVATARS } from "./avatars";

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
      className={`${sizeClass} rounded-full object-cover flex-shrink-0 ring-2 ring-zinc-800`}
    />
  );
}

export default function Home() {
  const [persona, setPersona] = useState<Persona>("stefano");
  const current = PERSONAS.find((p) => p.id === persona)!;
  const avatar = AVATARS[persona];

  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    isLoading,
    error,
    setMessages,
  } = useChat({
    api: "/api/chat",
    body: { persona },
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [persona]);

  const switchPersona = (id: Persona) => {
    if (id === persona) return;
    setPersona(id);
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

  return (
    <div className="flex flex-col h-full w-full max-w-2xl mx-auto bg-[#0b141a] text-zinc-100">
      {/* Header estilo WhatsApp */}
      <header className="bg-[#1f2c34] px-3 py-2.5 flex items-center gap-3 sticky top-0 z-10 shadow-md">
        <Avatar src={avatar} name={current.name} size="md" />
        <div className="flex-1 min-w-0">
          <h1 className="font-medium text-[16px] leading-tight truncate">
            {current.name}
          </h1>
          <p className="text-[12px] text-emerald-400/90 truncate">
            {current.status}
          </p>
        </div>
        <Link
          href="/navidad"
          title="Carta de Navidad 2026"
          className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-red-700 to-red-900 hover:from-red-600 hover:to-red-800 border border-amber-400/40 px-3 py-1.5 text-[12px] font-medium text-amber-100 shadow-md transition-all flex-shrink-0"
        >
          <span className="text-base leading-none">🎄</span>
          <span className="hidden sm:inline">Navidad</span>
        </Link>
      </header>

      {/* Selector de chats */}
      <div className="bg-[#111b21] border-b border-zinc-800/80 px-2 py-2 flex gap-1.5 overflow-x-auto">
        {PERSONAS.map((p) => (
          <button
            key={p.id}
            onClick={() => switchPersona(p.id)}
            className={`flex items-center gap-2 rounded-full pl-1 pr-3 py-1 text-sm transition-all flex-shrink-0 ${
              persona === p.id
                ? "bg-[#00a884]/20 text-[#00a884] ring-1 ring-[#00a884]/40"
                : "bg-zinc-800/60 text-zinc-400 hover:bg-zinc-800"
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

      {/* Área de mensajes estilo chat */}
      <div
        className="flex-1 overflow-y-auto px-3 py-4 space-y-1"
        style={{
          backgroundColor: "#0b141a",
        }}
      >
        {messages.length === 0 && (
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
            <Link
              href="/navidad"
              className="mt-8 inline-flex items-center gap-2 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-red-950/80 to-stone-900/80 px-4 py-3 text-left shadow-lg hover:border-amber-400/50 transition-colors max-w-xs w-full"
            >
              <span className="text-2xl">🎄</span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-amber-100">Carta de Navidad 2026</p>
                <p className="text-[11px] text-amber-200/60 truncate">
                  Para Ornella · Se abre el 25 de diciembre
                </p>
              </div>
            </Link>
          </div>
        )}

        {messages.map((m, i) => {
          const isUser = m.role === "user";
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
                className={`relative max-w-[78%] rounded-2xl px-3 py-1.5 text-[14.5px] leading-snug shadow-sm ${
                  isUser
                    ? "bg-[#005c4b] text-white rounded-br-md"
                    : "bg-[#1f2c34] text-zinc-100 rounded-bl-md"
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

        {isLoading && (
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

        {error && (
          <div className="text-center text-sm text-red-400 bg-red-950/40 border border-red-900/50 rounded-xl px-4 py-3 mx-2 mt-4">
            <p className="font-medium mb-1">Error</p>
            <p className="text-xs text-red-300/90 break-words">{error.message}</p>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input estilo WhatsApp */}
      <div className="bg-[#1f2c34] px-2 py-2">
        <form onSubmit={handleSubmit} className="flex items-end gap-2">
          <div className="flex-1 flex items-center bg-[#2a3942] rounded-full px-4 py-1">
            <input
              ref={inputRef}
              className="flex-1 bg-transparent outline-none text-[15px] placeholder:text-zinc-500 py-2"
              value={input}
              onChange={handleInputChange}
              placeholder="Mensaje"
              disabled={isLoading}
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="w-12 h-12 rounded-full bg-[#00a884] hover:bg-[#06cf9c] disabled:opacity-40 flex items-center justify-center transition-colors flex-shrink-0"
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
