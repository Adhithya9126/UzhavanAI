# AgriSmart

AgriSmart is a React and TypeScript demonstration app for exploring crop-planning ideas, sample farm charts, and an optional Gemini-powered chat.

## Requirements

- Node.js 22 or newer
- npm

## Run locally

```bash
npm ci
npm run dev
```

Vite prints the local development URL after startup.

## Checks

```bash
npm run check
```

This runs ESLint, TypeScript, the focused crop-planning tests, and a production build. CI runs the same command for pushes and pull requests.

## Optional Gemini chat

The chat feature requires a Gemini API key that you provide in the app. It is kept in the current browser session and sent directly to Google's Gemini API. Do not use this direct-browser setup in a public production deployment: client-side API keys can be exposed. A production app should call Gemini through a server-side proxy with appropriate authentication, rate limiting, and secret management.

To select a different Gemini model, copy `.env.example` to `.env.local` and set `VITE_GEMINI_MODEL`. Never put an API key in a `VITE_` environment variable because Vite embeds those values into client code.

## Demo limitations

- Crop suggestions use a small illustrative rule set and estimated USD-per-hectare costs; they are not validated agronomic, financial, or market advice.
- The dashboard uses sample data and is not connected to weather, farm records, or live crop alerts.
- The resource catalogue is illustrative; download links and tools are not configured.
- The contact page has no support channel or message-delivery backend.

Use locally verified agricultural guidance for real planting, pesticide, financial, and safety decisions.
