# StefanoBot

Chatbot que actúa como **Stefano Urbina Justiniano**.

- Next.js 15 + Vercel AI SDK
- Modelo gratuito de OpenRouter
- Diseño moderno y responsive

## Despliegue en Vercel (recomendado)

1. Ve a [vercel.com](https://vercel.com) e inicia sesión con GitHub.
2. Importa el repositorio `estefdub02/stefanobot`.
3. En **Environment Variables** agrega:

   ```
   OPENROUTER_API_KEY = tu_api_key_de_openrouter
   ```

   (Opcional) Puedes cambiar el modelo:
   ```
   OPENROUTER_MODEL = google/gemma-4-31b-it:free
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

## Personalidad del bot

- Sarcástico, serio y reservado
- Callado por naturaleza
- Más relajado con la familia
- Se queja del calor y suda mucho
- Un poco desordenado

## Modelos gratuitos recomendados (OpenRouter)

- `google/gemma-4-31b-it:free` (por defecto)
- `nvidia/nemotron-3.5-lightning:free`
- `baidu/ernie-5.5-flash-preview:free`
- `openrouter/free` (elige automáticamente uno gratis)
