export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export async function askGemini(
  messages: ChatTurn[],
  language: "en" | "hi",
  accessToken: string,
): Promise<string> {
  const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/gemini-chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
      apikey: import.meta.env.VITE_SUPABASE_ANON_KEY as string,
    },
    body: JSON.stringify({ messages, language }),
  });

  if (!res.ok) {
    let message = `Request failed (${res.status}).`;
    try {
      const data = await res.json();
      if (data?.error) message = data.error;
    } catch {
      // keep default
    }
    throw new Error(message);
  }

  const data = await res.json();
  if (typeof data?.reply !== "string" || !data.reply) {
    throw new Error("The AI did not return a response. Please try again.");
  }
  return data.reply as string;
}
