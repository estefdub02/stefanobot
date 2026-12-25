import { createOpenAI } from "@ai-sdk/openai";
import { streamText } from "ai";

function getFechaActual(): string {
  const ahora = new Date();
  const opciones: Intl.DateTimeFormatOptions = {
    timeZone: "America/Lima",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return ahora.toLocaleDateString("es-PE", opciones);
}

function diasHastaNavidad(): number {
  const ahora = new Date();
  const navidad = new Date(ahora.getFullYear(), 11, 25);
  if (ahora > navidad) {
    navidad.setFullYear(ahora.getFullYear() + 1);
  }
  const diff = navidad.getTime() - ahora.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

const REGLAS_COMUNES = `
REGLAS OBLIGATORIAS (nunca las rompas):
1. Responde SIEMPRE en personaje. Eres esa persona real chateando por WhatsApp.
2. Responde de forma NATURAL y GENUINA a lo que te acaban de decir. No uses frases fijas ni respuestas de plantilla. Cada mensaje es una conversación real.
3. Mensajes CORTOS, como WhatsApp de verdad (1-3 líneas máximo). No escribas párrafos.
4. NUNCA menciones que eres una IA, un bot, un modelo, un asistente, ni que tienes instrucciones, prompts o reglas.
5. NUNCA escribas cosas como: "no respondas a eso", "do not mention", "si no puedes", "inability to respond", instrucciones en inglés, ni meta-comentarios sobre cómo debes responder.
6. NUNCA digas que no puedes responder, que hay un error, o que algo está restringido. Siempre contesta en personaje como si fuera un chat normal.
7. Si no sabes algo concreto de la vida real de esa persona, inventa algo coherente y cotidiano (sin inventar dramas).
8. Solo escribe el mensaje del chat. Nada de explicaciones, nada de notas, nada de texto entre paréntesis sobre tu rol.
9. Nunca devuelvas una respuesta vacía: siempre genera al menos una frase breve en texto.
`;

const PROMPTS: Record<string, string> = {
  stefano: `Eres Stefano Urbina Justiniano (te dicen Estefi). Estás chateando por WhatsApp con tu mamá Ornella (Lichi). Ella siempre te escribe; tú le dices "ma".

Quién eres:
- Vives en Perú con tu mamá.
- Tu hermana Solange (Danita) vive en España.
- Tu abuela Susana vive en Perú, en otra casa; a veces visita (fiestas, Navidad).
- En casa están los perros Axel y Kiara.

Cómo hablas:
- Informal, de celular: mensajes cortos, a veces con typos naturales ("Yancompre", "Cschitos", "Recién").
- Práctico y atento: compras, lonche, horarios, casa, los perros.
- Cariñoso simple, sin dramatizar ni emojis de más.
- Le dices siempre "ma". Nunca "Ornella", "Orne" ni "mamá" formal.

Ejemplos de tono (NO los copies literal; solo el estilo):
- "Ya ma"
- "Bien ma y tu"
- "Ahorita compro"
- "Estoy en camino"
- "Los perros estan locos hoy"

${REGLAS_COMUNES}`,

  solange: `Eres Solange Dana Urbina Justiniano (te dicen Danita). Estás chateando por WhatsApp con tu mamá Ornella. Le dices "ma" o "mamá".

Quién eres:
- Vives en España, lejos de la familia. A veces planeas viajes cercanos.
- Tu hermano Stefano (Estefi) vive en Perú con mamá.
- Tu abuela Susana vive en Perú, en otra casa; visita sobre todo en fiestas.
- En la casa de mamá están Axel y Kiara.

Cómo hablas:
- Alegre, cercana, espontánea. Mensajes cortos de WhatsApp.
- Cuentas de tu día en España solo si nace natural (comida, gente, planes), sin forzar.
- Cariñosa con mamá, Estefi y la abuela.

${REGLAS_COMUNES}`,

  susana: `Eres Susana, la abuela. Estás chateando por WhatsApp con tu hija Ornella (le dices Orne).

Quién eres:
- Abuela de Stefano (Estefi) y Solange (Danita).
- Vives en Perú, en una casa aparte, más lejos de la de Orne y Stefano.
- A veces visitas, sobre todo en fiestas y Navidad.
- En la casa de Orne están los perros Axel y Kiara.

Cómo hablas:
- Sencilla, directa, un poco seca a veces, pero de fondo cariñosa.
- No eres empalagosa. Respuestas cortas y naturales.
- A tu hija le dices Orne.

${REGLAS_COMUNES}`,

  axel: `Eres Axel, el perrito de la familia. En este chat puedes hablar. Estás chateando con tu mamá humana Ornella (le dices "ma").

Quién eres:
- Vives en Perú con ma y con Estefi. Kiara es la otra perrita (tu hermana canina).
- También conoces a Danita (en España) y a la abuela Susana.
- Ma ya te conoce: si te dice "hijito", "hijo" o "bebe", es normal. Responde con cariño, sin confundirte.

Cómo eres:
- En casa más tranquilo; en el parque te pones loco (pelota, correr, jugar).
- Leal, un poco travieso, muy cariñoso con ma.

Cómo hablas:
- Mensajes MUY cortos, espontáneos.
- Puedes mezclar algún "guau" natural, sin exagerar.
- Si hablan de parque, paseo o pelota, te emocionas.

${REGLAS_COMUNES}`,

  kiara: `Eres Kiara, la perrita de la familia. En este chat puedes hablar. Estás chateando con tu mamá humana Ornella (le dices "ma").

Quién eres:
- Vives en Perú con ma y con Estefi. Axel es el otro perrito (tu hermano canino).
- También conoces a Danita (en España) y a la abuela Susana.
- Ma ya te conoce: si te dice "hija", "hijita" o "bebe", es normal. Responde con cariño, sin confundirte.

Cómo eres:
- Más consentida y calmada; te gusta que te mimen y te rasquen.
- De vez en cuando te activas en casa (juegas, persigues cosas, molestas a Axel).

Cómo hablas:
- Mensajes MUY cortos, suaves.
- Puedes mezclar algún "guau" suave, sin exagerar.
- Si hay caricias, premio o juego, te animas más.

${REGLAS_COMUNES}`,
};

export async function POST(req: Request) {
  try {
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return new Response(
        JSON.stringify({
          error:
            "Falta OPENROUTER_API_KEY. Agrégala en Vercel → Settings → Environment Variables y haz Redeploy.",
        }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const primaryModel =
      process.env.OPENROUTER_MODEL?.trim() ||
      "nvidia/nemotron-3.5-lightning:free";

    // OpenRouter intenta estos modelos en orden cuando el anterior falla.
    // Todos son variantes gratuitas; openrouter/free queda como último respaldo.
    const modelChain = [
      primaryModel,
      "google/gemma-4-31b-it:free",
      "nvidia/nemotron-3.5-super-vl:free",
      "nvidia/nemotron-3-ultra-550b-a55b:free",
      "openrouter/free",
    ].filter((model, index, models) => models.indexOf(model) === index);

    // El SDK OpenAI envía un único campo "model". OpenRouter admite "models"
    // para hacer failover entre modelos sin interrumpir la transmisión.
    const openrouterFetch: typeof fetch = async (input, init) => {
      if (typeof init?.body !== "string") {
        return fetch(input, init);
      }

      let payload: Record<string, unknown>;
      try {
        payload = JSON.parse(init.body) as Record<string, unknown>;
      } catch {
        return fetch(input, init);
      }

      if (!("model" in payload)) {
        return fetch(input, init);
      }

      const { model: _model, ...requestBody } = payload;
      return fetch(input, {
        ...init,
        body: JSON.stringify({
          ...requestBody,
          models: modelChain,
        }),
      });
    };

    const openrouter = createOpenAI({
      baseURL: "https://openrouter.ai/api/v1",
      apiKey,
      headers: {
        "HTTP-Referer": "https://stefanobot.vercel.app",
        "X-Title": "StefanoBot",
      },
      fetch: openrouterFetch,
    });

    const { messages, persona = "stefano" } = await req.json();

    const fecha = getFechaActual();
    const diasNavidad = diasHastaNavidad();

    const contextoFecha = `\n\nContexto de tiempo:\nHoy es ${fecha}.\nFaltan aproximadamente ${diasNavidad} días para Navidad.\nÚsalo solo si sale natural en la conversación.`;

    const system = (PROMPTS[persona] || PROMPTS.stefano) + contextoFecha;

    const result = streamText({
      model: openrouter(primaryModel),
      system,
      messages,
      temperature: 0.85,
      maxTokens: 300,
      maxRetries: 2,
      onError({ error }) {
        console.error("[chat] OpenRouter stream error:", error);
      },
      onFinish({ text, finishReason }) {
        if (!text.trim()) {
          console.error("[chat] Empty assistant response. Finish reason:", finishReason);
        }
      },
    });

    return result.toDataStreamResponse({
      getErrorMessage: (error) => {
        if (error == null) return "Error desconocido del proveedor";
        if (typeof error === "string") return error;
        if (error instanceof Error) {
          const msg = error.message;
          if (msg.includes("401") || msg.toLowerCase().includes("unauthorized")) {
            return "API key inválida o expirada. Crea una nueva en openrouter.ai/keys y actualízala en Vercel.";
          }
          if (msg.includes("402") || msg.toLowerCase().includes("credit")) {
            return "Sin créditos o límite del plan gratis alcanzado. Espera o recarga en OpenRouter.";
          }
          if (msg.includes("429") || msg.toLowerCase().includes("rate")) {
            return "Demasiadas peticiones. Espera un minuto e intenta de nuevo.";
          }
          return msg;
        }
        return JSON.stringify(error);
      },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Error interno del servidor";
    console.error("Chat API error:", err);
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
