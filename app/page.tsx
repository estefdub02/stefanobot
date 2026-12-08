"use client";

import { useChat } from "ai/react";
import { useEffect, useRef, useState } from "react";
import { Send, Bot, User, Loader2 } from "lucide-react";

type Persona = "stefano" | "solange" | "susana";

const PERSONAS: {
  id: Persona;
  name: string;
  subtitle: string;
  greeting: string;
  description: string;
  color: string;
}[] = [
  {
    id: "stefano",
    name: "Stefano",
    subtitle: "Estefi",
    greeting: "Hola, soy Estefi",
    description: "Puedes hablarme de lo que quieras. Estoy aquí.",
    color: "from-emerald-500 to-teal-600",
  },
  {
    id: "solange",
    name: "Solange",
    subtitle: "Danita",
    greeting: "¡Hola! Soy Danita",
    description: "Extrovertida y alegre. Ahora en España 🇪🇸",
    color: "from-pink-500 to-rose-600",
  },
  {
    id: "susana",
    name: "Susana",
    subtitle: "Abuela",
    greeting: "Hola, soy la abuela",
    description: "Tranquila y a mi manera.",
    color: "from-amber-500 to-orange-600",
  },
];

export default function Home() {
  const [persona, setPersona] = useState<Persona>("stefano");
  const current = PERSONAS.find((p) => p.id === persona)!;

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

  return (
    <div className="flex flex-col h-screen max-w-3xl mx-auto">
      <header className="px-4 py-3 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur sticky top-0 z-10 space-y-3">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-full bg-gradient-to-br ${current.color} flex items-center justify-center shadow-lg`}
          >
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-semibold text-lg tracking-tight">
              {current.name}
              <span className="text-zinc-500 font-normal text-sm ml-1.5">
                ({current.subtitle})
              </span>
            </h1>
            <p className="text-xs text-zinc-400">Familia Urbina Justiniano</p>
          </div>
        </div>

        <div className="flex gap-2">
          {PERSONAS.map((p) => (
            <button
              key={p.id}
              onClick={() => switchPersona(p.id)}
              className={`flex-1 rounded-xl px-3 py-2 text-sm font-medium transition-all ${
                persona === p.id
                  ? `bg-gradient-to-r ${p.color} text-white shadow-md`
                  : "bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center px-4 animate-fade-in">
            <div
              className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${current.color} flex items-center justify-center mb-6 shadow-lg`}
            >
              <Bot className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-xl font-medium mb-2">{current.greeting}</h2>
            <p className="text-zinc-400 text-sm max-w-sm">{current.description}</p>
          </div>
        )}

        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-3 animate-slide-up ${
              m.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {m.role === "assistant" && (
              <div
                className={`w-8 h-8 rounded-full bg-gradient-to-br ${current.color} flex items-center justify-center flex-shrink-0 mt-1`}
              >
                <Bot className="w-4 h-4 text-white" />
              </div>
            )}

            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                m.role === "user"
                  ? "bg-zinc-700 text-white rounded-br-md"
                  : "bg-zinc-900 border border-zinc-800 text-zinc-100 rounded-bl-md"
              }`}
            >
              <div className="whitespace-pre-wrap">{m.content}</div>
            </div>

            {m.role === "user" && (
              <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0 mt-1">
                <User className="w-4 h-4 text-zinc-300" />
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-3 animate-slide-up">
            <div
              className={`w-8 h-8 rounded-full bg-gradient-to-br ${current.color} flex items-center justify-center flex-shrink-0`}
            >
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl rounded-bl-md px-4 py-3">
              <Loader2 className="w-4 h-4 animate-spin text-zinc-400" />
            </div>
          </div>
        )}

        {error && (
          <div className="text-center text-sm text-red-400 bg-red-950/30 border border-red-900/50 rounded-xl px-4 py-3 mx-2">
            <p className="font-medium mb-1">Error</p>
            <p className="text-xs text-red-300/90 break-words">{error.message}</p>
            <p className="text-[11px] text-zinc-500 mt-2">
              Si menciona API key: revisa Vercel → Settings → Environment Variables
              → OPENROUTER_API_KEY y haz Redeploy.
            </p>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="px-4 pb-6 pt-2">
        <form
          onSubmit={handleSubmit}
          className="relative flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-2xl px-4 py-2 focus-within:border-zinc-600 transition-colors"
        >
          <input
            ref={inputRef}
            className="flex-1 bg-transparent outline-none text-sm placeholder:text-zinc-500 py-2"
            value={input}
            onChange={handleInputChange}
            placeholder={`Escribe a ${current.name}...`}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className={`w-9 h-9 rounded-xl bg-gradient-to-br ${current.color} hover:opacity-90 disabled:opacity-40 flex items-center justify-center transition-opacity`}
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </form>
        <p className="text-center text-[11px] text-zinc-600 mt-3">
          Powered by OpenRouter · Modelo gratuito
        </p>
      </div>
    </div>
  );
}
