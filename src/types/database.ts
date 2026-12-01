export interface Chat {
  id: string;
  user_id: string;
  title: string;
  language: "en" | "hi";
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: string;
  chat_id: string;
  user_id: string;
  role: "user" | "assistant";
  content: string;
  created_at: string;
}

export interface ChatWithLastMessage extends Chat {
  last_message?: string;
  last_message_at?: string;
}
