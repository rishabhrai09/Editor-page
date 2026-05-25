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

## Optional: AI answers

Create a `.env` file:

```
OPENAI_API_KEY=your-key-here
OPENAI_MODEL=gpt-4o-mini
```

Restart `npm run dev`.

## Scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run preview` — preview production build
