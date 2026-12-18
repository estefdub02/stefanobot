# StefanoBot

Chat familiar estilo WhatsApp con varios personajes:

- **Estefi** (Stefano) — el hijo
- **Danita** (Solange) — la hermana en España
- **Abuela** (Susana)
- **Axel** — perrito tranquilo en casa, loco y juguetón en el parque
- **Kiara** — perrita consentida y más calmada, que se activa en casa de vez en cuando

- Next.js 15 + Vercel AI SDK
- Modelos gratuitos de OpenRouter
- Diseño moderno estilo WhatsApp

## Despliegue en Vercel (recomendado)

1. Ve a [vercel.com](https://vercel.com) e inicia sesión con GitHub.
2. Importa el repositorio `estefdub02/stefanobot`.
3. En **Environment Variables** agrega:

   ```
   OPENROUTER_API_KEY = tu_api_key_de_openrouter
   ```

   (Opcional) Puedes cambiar el modelo:
   ```
   OPENROUTER_MODEL = openrouter/free
   ```

4. Haz clic en **Deploy**.

### Cómo obtener la API key de OpenRouter (gratis)

1. Entra a [https://openrouter.ai](https://openrouter.ai)
2. Crea una cuenta
3. Ve a **Keys** → Create Key
4. Copia la key y pégala en Vercel

## Desarrollo local

```bash
npm install
cp .env.example .env.local
# Edita .env.local y pon tu OPENROUTER_API_KEY
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

## Personajes

| Chat   | Descripción                                      |
|--------|--------------------------------------------------|
| Estefi | Sarcástico, serio, reservado, mensajes cortos    |
| Danita | Extrovertida, en España                          |
| Abuela | Tranquila, a veces seca, amorosa a su manera     |
| Axel   | Perrito juguetón en el parque, más calmado en casa |
| Kiara  | Perrita consentida, activa de vez en cuando      |

## Modelos gratuitos recomendados (OpenRouter)

- `openrouter/free` ← **por defecto** (elige uno gratis disponible)
- `google/gemma-4-31b-it:free`
- `nvidia/nemotron-3.5-lightning:free`
- `z-ai/glm-5.3:free`
