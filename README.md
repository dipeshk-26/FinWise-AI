# FinWise AI

**Understand Finance. Make Smarter Decisions.**

FinWise AI is an AI-powered financial education chatbot. Ask questions about banking, loans and
EMI, income tax and GST, insurance, the stock market (NSE/BSE), IPOs, mutual funds and SIP,
cryptocurrency and blockchain, accounting terminology, and general financial literacy — and get
clear, beginner-friendly answers in English or Hindi.

> ⚠️ FinWise AI provides **general financial education only**. It is **not** a personal finance
> management app and does **not** give personalized financial, investment, tax, or legal advice.
> Always verify current rates and rules with official sources (RBI, SEBI, Income Tax Department,
> GST Council, etc.) before making financial decisions.

---

## Features

- **Real AI chat** powered by Google Gemini, proxied through a secure backend so the API key
  never reaches the browser.
- **English & Hindi** language toggle — the assistant replies in the selected language.
- **Chat history** saved per account, with new chat, select, delete, and clear options.
- **Copy AI responses** with one click.
- **Suggested questions** and **finance category quick-access cards** on the welcome screen.
- **Typing indicator** and loading states, plus clear error handling.
- **About, FAQ, and Contact** pages, a disclaimer section, and a professional footer.
- **Private chats** — every conversation is protected by Supabase row-level security so only the
  owner can read or modify it.
- **Premium dark fintech UI** — black / navy / purple gradients, smooth animations, fully
  responsive across mobile, tablet, and desktop.

## How it stays safe and honest

The system prompt instructs the AI to:

- Explain concepts in simple language with examples.
- Never guarantee financial returns or predict future prices/rates.
- Never invent current market prices, tax slabs, or regulations.
- Recommend verifying current rules and rates with official sources.
- Never request passwords, OTPs, card details, or banking credentials.
- Make clear the information is educational, not personalized advice.

## Tech stack

| Layer        | Technology                                  |
| ------------ | ------------------------------------------- |
| Frontend     | React + TypeScript + Tailwind CSS + Vite     |
| AI           | Google Gemini (`gemini-2.0-flash`)           |
| Backend      | Supabase Edge Function (Deno) — Gemini proxy |
| Database     | Supabase (PostgreSQL) with row-level security|
| Auth         | Supabase email/password (JWT + bcrypt)       |

> The original brief listed Node/Express + MongoDB + manual JWT/bcrypt. This implementation uses
> the equivalent managed stack that Bolt provides out of the box: a Supabase Edge Function
> replaces the Express server, Postgres replaces MongoDB, and Supabase Auth handles JWT sessions
> and bcrypt-style password hashing. Functionally, every requested capability is covered.

## Project structure

```
.
├── src/
│   ├── components/        # UI components (chat, sidebar, auth, footer, etc.)
│   ├── context/           # Auth context provider
│   ├── data/              # Finance categories, suggested questions, FAQs
│   ├── lib/               # Supabase client + Gemini fetch helper
│   ├── pages/             # About, FAQ, Contact
│   ├── types/             # Shared TypeScript types
│   ├── App.tsx            # Routing + auth gate
│   ├── main.tsx           # React entry point
│   └── index.css          # Tailwind + theme styles
├── supabase/
│   ├── config.toml        # Edge function config
│   └── functions/
│       └── gemini-chat/   # Gemini proxy + system prompt (server-side key)
├── .env.example
├── README.md
└── package.json
```

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env` and fill in your Supabase project URL and anon key. In Bolt, these
are already provisioned for you.

Then add your **Gemini API key** as a backend secret (it must NOT be in the frontend `.env`):

- In Bolt: set it as an edge function secret named `GEMINI_API_KEY`.
- With the Supabase CLI elsewhere: `supabase secrets set GEMINI_API_KEY=your_key`.

Get a key from Google AI Studio: https://aistudio.google.com/app/apikey

### 3. Run the development server

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

## Deployment

### Frontend (Vercel)

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
- Environment variables: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`

### Backend (Supabase / Render equivalent)

The Gemini proxy is a Supabase Edge Function deployed automatically. There is no separate
long-running server to host — the function runs on Supabase's edge network. To redeploy after
changes, use the Supabase MCP deploy tool or `supabase functions deploy gemini-chat`.

If you prefer a standalone Node/Express deployment on Render, the edge function in
`supabase/functions/gemini-chat/index.ts` is a direct reference implementation you can port.

## Database schema

Two tables, both with row-level security scoped to the authenticated owner:

- `chats` — `id`, `user_id`, `title`, `language`, `created_at`, `updated_at`
- `messages` — `id`, `chat_id`, `user_id`, `role` (`user` | `assistant`), `content`, `created_at`

## Disclaimer

FinWise AI is for educational purposes only and does not constitute financial advice. Never share
passwords, OTPs, card details, or banking credentials with this chatbot.
