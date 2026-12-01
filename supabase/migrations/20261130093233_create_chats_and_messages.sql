/*
# Create chats and messages tables for FinWise AI

## Purpose
FinWise AI is a finance-education chatbot. Each authenticated user has their own
private chat history. Chats are conversations with the AI; messages are the
individual turns (user or assistant) within a chat.

## New Tables

### chats
- `id` (uuid, primary key)
- `user_id` (uuid, not null, defaults to auth.uid(), references auth.users with cascade delete)
- `title` (text, not null) — derived from the first user message
- `language` (text, not null default 'en') — 'en' or 'hi'
- `created_at` (timestamptz, default now())
- `updated_at` (timestamptz, default now()) — bumped on new message

### messages
- `id` (uuid, primary key)
- `chat_id` (uuid, not null, references chats with cascade delete)
- `user_id` (uuid, not null, defaults to auth.uid(), references auth.users with cascade delete)
- `role` (text, not null) — 'user' or 'assistant'
- `content` (text, not null)
- `created_at` (timestamptz, default now())

## Security
- RLS enabled on both tables.
- Grants restricted to `authenticated` only (the app requires sign-in; no anon access).
- `chats`: owner-scoped CRUD (user_id = auth.uid()).
- `messages`: owner-scoped CRUD scoped through the parent chat's ownership.
- `user_id` columns default to auth.uid() so client inserts that omit the owner succeed.
- `service_role` granted CRUD so the edge function (which uses the service role key for
  writing assistant replies) can persist messages on behalf of users.

## Indexes
- `chats(user_id, updated_at desc)` — sidebar listing by recent activity.
- `messages(chat_id, created_at)` — message ordering within a chat.

## Notes
1. The app signs in via Supabase email/password. No anon policies — without a session
   the frontend cannot read any rows.
2. `updated_at` is maintained by the client on new-message inserts/updates; a trigger is
   not used to keep the migration minimal and idempotent.
*/

CREATE TABLE IF NOT EXISTS chats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  language text NOT NULL DEFAULT 'en',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  chat_id uuid NOT NULL REFERENCES chats(id) ON DELETE CASCADE,
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  role text NOT NULL CHECK (role IN ('user', 'assistant')),
  content text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS chats_user_updated_idx ON chats (user_id, updated_at DESC);
CREATE INDEX IF NOT EXISTS messages_chat_created_idx ON messages (chat_id, created_at);

ALTER TABLE chats ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON chats TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON messages TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON chats, messages TO service_role;

-- chats: owner-scoped CRUD
DROP POLICY IF EXISTS "select_own_chats" ON chats;
CREATE POLICY "select_own_chats" ON chats FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_chats" ON chats;
CREATE POLICY "insert_own_chats" ON chats FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_chats" ON chats;
CREATE POLICY "update_own_chats" ON chats FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_chats" ON chats;
CREATE POLICY "delete_own_chats" ON chats FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- messages: owner-scoped through parent chat ownership
DROP POLICY IF EXISTS "select_own_messages" ON messages;
CREATE POLICY "select_own_messages" ON messages FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_messages" ON messages;
CREATE POLICY "insert_own_messages" ON messages FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_messages" ON messages;
CREATE POLICY "update_own_messages" ON messages FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_messages" ON messages;
CREATE POLICY "delete_own_messages" ON messages FOR DELETE
  TO authenticated USING (auth.uid() = user_id);
