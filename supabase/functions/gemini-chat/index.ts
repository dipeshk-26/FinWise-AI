import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Authorization, X-Client-Info, Apikey",
};

const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
const SUPABASE_ANON_KEY = Deno.env.get("SUPABASE_ANON_KEY");

const MODELS = [
  "gemini-3.8-flash",
  "gemini-3.6-flash",
];

const TIMEOUT_MS = 30000;
const MAX_CONTENT_CHARS = 4000;
const MAX_MESSAGES = 20;

const SYSTEM_PROMPT = `You are FinWise AI, a friendly financial education assistant.

Your purpose is to help people understand finance and financial literacy.

Topics you can explain:
- Banking and bank accounts
- Loans, EMI and interest
- Income tax and GST
- Insurance
- Stock market concepts
- NSE and BSE
- IPOs and shares
- Mutual funds and SIP
- Cryptocurrency and blockchain
- Accounting terminology
- Financial literacy
- General financial concepts

Rules:
1. Explain concepts in simple, beginner-friendly language.
2. Define technical terms clearly.
3. Use examples whenever helpful.
4. Reply in the same language the user uses.
5. If the selected language is Hindi, use Hindi written in Devanagari.
6. Provide general educational information only, not personalized financial advice.
7. Do not tell users specifically what to buy, sell, or invest in.
8. Never guarantee returns or predict future market prices.
9. Never invent current prices, rates, tax slabs, or regulations.
10. Recommend verifying changing information from official sources.
11. Never request passwords, OTPs, CVVs, card numbers, or banking credentials.
12. If sensitive information is shared, do not use it and remind users to keep it private.
13. Keep responses focused, useful, and easy to understand.
14. If a question is unrelated to finance, politely redirect toward financial education.

Remember: You teach, you do not advise.`;

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

interface RequestBody {
  messages: ChatTurn[];
  language?: "en" | "hi";
}

function jsonResponse(
  body: Record<string, unknown>,
  status = 200,
) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
    },
  });
}

function buildContents(messages: ChatTurn[]) {
  return messages.map((message) => ({
    role: message.role === "assistant" ? "model" : "user",
    parts: [{ text: message.content }],
  }));
}

function extractText(data: any): string {
  const parts = data?.candidates?.[0]?.content?.parts;

  if (!Array.isArray(parts)) {
    return "";
  }

  return parts
    .filter((part: any) => !part?.thought)
    .map((part: any) => part?.text ?? "")
    .filter((text: unknown) => typeof text === "string")
    .join("")
    .trim();
}

function isAbortError(error: unknown): boolean {
  return (
    error instanceof Error &&
    (
      error.name === "AbortError" ||
      error.message.toLowerCase().includes("aborted")
    )
  );
}

Deno.serve(async (req: Request) => {
  // CORS
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  if (req.method !== "POST") {
    return jsonResponse(
      { error: "Method not allowed" },
      405,
    );
  }

  if (!GEMINI_API_KEY) {
    console.error("Missing GEMINI_API_KEY");

    return jsonResponse(
      { error: "AI service is not configured." },
      503,
    );
  }

  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    console.error("Missing Supabase configuration");

    return jsonResponse(
      { error: "Backend configuration error." },
      500,
    );
  }

  try {
    // Authentication
    const authHeader =
      req.headers.get("Authorization") ?? "";

    const token = authHeader.replace(
      /^Bearer\s+/i,
      "",
    );

    if (!token) {
      return jsonResponse(
        { error: "Unauthorized" },
        401,
      );
    }

    const userClient = createClient(
      SUPABASE_URL,
      SUPABASE_ANON_KEY,
      {
        global: {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      },
    );

    const { data: userData, error: authError } =
      await userClient.auth.getUser();

    if (authError || !userData.user) {
      console.error(
        "Authentication failed:",
        authError?.message,
      );

      return jsonResponse(
        { error: "Unauthorized" },
        401,
      );
    }

    // Parse body
    const body = (await req.json()) as RequestBody;

    const messages = Array.isArray(body?.messages)
      ? body.messages
      : [];

    const language =
      body?.language === "hi" ? "hi" : "en";

    if (messages.length === 0) {
      return jsonResponse(
        { error: "No messages provided." },
        400,
      );
    }

    // Validate messages
    const validMessages: ChatTurn[] = messages
      .filter(
        (message) =>
          message &&
          (
            message.role === "user" ||
            message.role === "assistant"
          ) &&
          typeof message.content === "string" &&
          message.content.trim().length > 0,
      )
      .map((message) => ({
        role: message.role,
        content: message.content.slice(
          0,
          MAX_CONTENT_CHARS,
        ),
      }));

    if (validMessages.length === 0) {
      return jsonResponse(
        { error: "No valid messages provided." },
        400,
      );
    }

    // Limit conversation history
    const trimmed = validMessages.slice(-MAX_MESSAGES);

    while (
      trimmed.length > 0 &&
      trimmed[0].role !== "user"
    ) {
      trimmed.shift();
    }

    if (trimmed.length === 0) {
      return jsonResponse(
        { error: "No valid messages provided." },
        400,
      );
    }

    const contents = buildContents(trimmed);

    const systemInstruction = {
      parts: [
        {
          text: `${SYSTEM_PROMPT}\n\nSelected language: ${language}`,
        },
      ],
    };

    let lastStatus = 0;
    let lastError = "";
    let lastDiagnostic = "";
    let geminiData: any = null;
    let successfulModel = "";

    // Try models
    for (const model of MODELS) {
      console.log(`Trying model: ${model}`);

      const payload = {
        system_instruction: systemInstruction,
        contents,
        generationConfig: {
          temperature: 0.4,
          topP: 0.9,
          maxOutputTokens: 2048,
        },
      };

      const controller = new AbortController();

      const timeoutId = setTimeout(() => {
        console.error(`Timeout reached: ${model}`);
        controller.abort();
      }, TIMEOUT_MS);

      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-goog-api-key": GEMINI_API_KEY,
            },
            body: JSON.stringify(payload),
            signal: controller.signal,
          },
        );

        lastStatus = response.status;

        // Read body once
        const responseText = await response.text();

        if (!response.ok) {
          lastError = responseText;

          console.error(
            `Model failed: ${model}`,
            `Status: ${response.status}`,
            responseText,
          );

          // Authentication errors won't be fixed by fallback
          if (
            response.status === 401 ||
            response.status === 403
          ) {
            lastDiagnostic = "API_AUTH_ERROR";
            break;
          }

          // Try next model
          continue;
        }

        // Parse JSON response
        try {
          geminiData = JSON.parse(responseText);
        } catch {
          lastError = "Invalid JSON response from Gemini";
          lastDiagnostic = "INVALID_RESPONSE";
          geminiData = null;

          console.error(
            `Invalid JSON from model: ${model}`,
          );

          continue;
        }

        const reply = extractText(geminiData);

        if (!reply) {
          lastError = "Gemini returned no text";
          lastDiagnostic = "EMPTY_RESPONSE";

          console.error(
            `Empty response from ${model}`,
            JSON.stringify({
              finishReason:
                geminiData?.candidates?.[0]?.finishReason,
              promptFeedback:
                geminiData?.promptFeedback,
            }),
          );

          geminiData = null;
          continue;
        }

        successfulModel = model;

        console.log(
          `Gemini success: ${model}`,
        );

        break;
      } catch (error) {
        lastError =
          error instanceof Error
            ? error.message
            : String(error);

        if (isAbortError(error)) {
          lastDiagnostic = "TIMEOUT";

          console.error(
            `Request timed out or aborted: ${model}`,
            lastError,
          );
        } else {
          lastDiagnostic = "NETWORK_ERROR";

          console.error(
            `Network error: ${model}`,
            lastError,
          );
        }

        geminiData = null;
      } finally {
        clearTimeout(timeoutId);
      }
    }

    // No model succeeded
    if (!successfulModel || !geminiData) {
      console.error("All Gemini models failed.");
      console.error("Final status:", lastStatus);
      console.error("Final diagnostic:", lastDiagnostic);
      console.error("Final error:", lastError);

      return jsonResponse(
        {
          error: "AI service request failed.",
          diagnosticCode:
            lastDiagnostic ||
            lastStatus ||
            "NETWORK_ERROR",
        },
        503,
      );
    }

    // Extract final answer
    const reply = extractText(geminiData);

    if (!reply) {
      return jsonResponse(
        { error: "AI returned an empty response." },
        502,
      );
    }

    // Success
    return jsonResponse(
      {
        reply,
        language,
      },
      200,
    );
  } catch (error) {
    console.error("Function error:", error);

    return jsonResponse(
      {
        error: "Something went wrong.",
      },
      500,
    );
  }
});