# namma-chat-assistant-frontend

The React frontend for Namma Chat Assistant, a web chat interface for sending prompts to the Namma Chat backend and displaying assistant responses.

## Status

**Development is pending.** The project is currently under active development and may change as features and integrations are completed.

## Features

- Conversation interface with session-based chat history
- Chat search, renaming, deletion, and new-chat controls
- Responsive sidebar and mobile drawer layout
- Light and dark themes
- Markdown, code highlighting, and math rendering
- Response copy, share, regenerate, and feedback actions
- Stop-generation and loading/error states
- Assistant API integration through `VITE_CHAT_API_BASE_URL`

> File attachments, account logout, and some settings are currently preview UI and are not fully connected.

## Tech stack

- React 19
- Vite 8
- React Router
- Axios
- Lucide React
- React Markdown with GFM, KaTeX, and syntax highlighting
- Sonner
- ESLint

## Local development

Requirements: Node.js 22 or later.

```bash
npm ci
npm run dev
```

Create a `.env` file in the project root if needed:

```env
VITE_CHAT_API_BASE_URL=https://namma-chat-assistant-production.up.railway.app
```

The frontend sends chat requests to `POST /api/chat/` on the configured API base URL.

## Available scripts

- `npm run dev` - start the Vite development server
- `npm run build` - create a production build
- `npm run preview` - preview the production build
- `npm run lint` - run ESLint

## Production build

```bash
npm run build
```

The generated static site is written to `dist/`.

## Docker

The included Dockerfile builds the Vite application and serves it with Nginx.

```bash
docker build \
  --build-arg VITE_CHAT_API_BASE_URL=https://namma-chat-assistant-production.up.railway.app \
  -t namma-chat-assistant-frontend .

docker run --rm -p 8080:8080 namma-chat-assistant-frontend
```