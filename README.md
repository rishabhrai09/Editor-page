# JavaScript Editor

A simple web editor to write JavaScript on the left and ask doubts on the right.

## Features

- Monaco code editor with syntax highlighting
- Run JavaScript and see console output
- Ask questions about your code (AI with OpenAI, or local fallback)

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## AI answers (OpenRouter)

Copy `.env.example` to `.env` and add your [OpenRouter](https://openrouter.ai/keys) API key:

```
OPENROUTER_API_KEY=sk-or-v1-your-key-here
AI_MODEL=openai/gpt-4o-mini
```

Restart `npm run dev`, then use **Ask** on the right panel.

## Deploy online (Vercel — free)

1. Push code to GitHub: [Editor-page](https://github.com/rishabhrai09/Editor-page)
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import `rishabhrai09/Editor-page`
3. Add environment variable:
   - `OPENROUTER_API_KEY` = your OpenRouter key
   - `AI_MODEL` = `openai/gpt-4o-mini` (optional)
4. Click **Deploy**

Your site will be live at a URL like `https://editor-page.vercel.app`.

Or deploy from terminal:

```bash
npx vercel
npx vercel --prod
```

Set `OPENROUTER_API_KEY` in the Vercel project **Settings → Environment Variables**.

## Scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run preview` — preview production build
