type Env = {
  UNSLOTH_COACH_ENABLED?: string;
  UNSLOTH_API_BASE_URL?: string;
  UNSLOTH_API_KEY?: string;
  UNSLOTH_MODEL?: string;
};

type PagesContext = {
  request: Request;
  env: Env;
};

type SessionStats = {
  language: string;
  mode: "practice" | "exam";
  difficulty: "beginner" | "intermediate" | "advanced";
  textType: "paragraph" | "sentence" | "words" | "numbers" | "punctuation" | "custom" | "trivia" | "internet" | "random";
  durationSeconds: number;
  wpm: number;
  cpm: number;
  accuracy: number;
  correctCharacters: number;
  incorrectCharacters: number;
};

const MAX_REQUEST_BYTES = 4_096;
const MAX_RESPONSE_BYTES = 32_768;
const MAX_FEEDBACK_CHARS = 2_400;

function json(data: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isConfigured(env: Env): boolean {
  return env.UNSLOTH_COACH_ENABLED === "1"
    && Boolean(env.UNSLOTH_API_BASE_URL)
    && Boolean(env.UNSLOTH_API_KEY)
    && Boolean(env.UNSLOTH_MODEL);
}

async function readStreamAtMost(
  stream: ReadableStream<Uint8Array> | null,
  maximum: number
): Promise<Uint8Array | null> {
  if (!stream) return new Uint8Array();
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    while (true) {
      const part = await reader.read();
      if (part.done) break;
      total += part.value.byteLength;
      if (total > maximum) {
        await reader.cancel();
        return null;
      }
      chunks.push(part.value);
    }
  } finally {
    reader.releaseLock();
  }

  const result = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    result.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return result;
}

function validateSession(value: unknown): SessionStats | null {
  if (!isRecord(value)) return null;

  const language = value.language;
  const mode = value.mode;
  const difficulty = value.difficulty;
  const textType = value.textType;
  const numericKeys = [
    "durationSeconds", "wpm", "cpm", "accuracy", "correctCharacters", "incorrectCharacters"
  ] as const;

  if (typeof language !== "string" || !/^[a-zA-Z0-9_-]{2,24}$/u.test(language)) return null;
  if (mode !== "practice" && mode !== "exam") return null;
  if (difficulty !== "beginner" && difficulty !== "intermediate" && difficulty !== "advanced") return null;

  const allowedTextTypes: SessionStats["textType"][] = [
    "paragraph", "sentence", "words", "numbers", "punctuation", "custom", "trivia", "internet", "random"
  ];
  if (typeof textType !== "string" || !allowedTextTypes.includes(textType as SessionStats["textType"])) return null;

  for (const key of numericKeys) {
    if (typeof value[key] !== "number" || !Number.isFinite(value[key])) return null;
  }

  const durationSeconds = value.durationSeconds as number;
  const wpm = value.wpm as number;
  const cpm = value.cpm as number;
  const accuracy = value.accuracy as number;
  const correctCharacters = value.correctCharacters as number;
  const incorrectCharacters = value.incorrectCharacters as number;

  if (durationSeconds < 1 || durationSeconds > 3_600) return null;
  if (wpm < 0 || wpm > 400 || cpm < 0 || cpm > 3_000) return null;
  if (accuracy < 0 || accuracy > 100) return null;
  if (correctCharacters < 0 || correctCharacters > 20_000 || incorrectCharacters < 0 || incorrectCharacters > 20_000) return null;

  return {
    language,
    mode,
    difficulty,
    textType: textType as SessionStats["textType"],
    durationSeconds: Math.round(durationSeconds),
    wpm,
    cpm,
    accuracy,
    correctCharacters: Math.round(correctCharacters),
    incorrectCharacters: Math.round(incorrectCharacters)
  };
}

function assistantText(payload: unknown): string | null {
  if (!isRecord(payload) || !Array.isArray(payload.choices)) return null;
  const firstChoice: unknown = payload.choices[0];
  if (!isRecord(firstChoice) || !isRecord(firstChoice.message)) return null;
  const content = firstChoice.message.content;
  if (typeof content !== "string") return null;
  const trimmed = content.trim();
  return trimmed ? trimmed.slice(0, MAX_FEEDBACK_CHARS) : null;
}

export async function onRequestGet({ env }: PagesContext): Promise<Response> {
  return json({ enabled: isConfigured(env) });
}

export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  const origin = request.headers.get("Origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return json({ error: "This request is not allowed." }, 403);
  }
  if (!request.headers.get("Content-Type")?.toLowerCase().includes("application/json")) {
    return json({ error: "Send a JSON request." }, 415);
  }
  if (!isConfigured(env)) {
    return json({ error: "The typing coach is not configured on this deployment." }, 503);
  }

  const contentLength = Number(request.headers.get("Content-Length") || 0);
  if (contentLength > MAX_REQUEST_BYTES) {
    return json({ error: "The session summary is too large." }, 413);
  }

  const bodyBytes = await readStreamAtMost(request.body, MAX_REQUEST_BYTES);
  if (bodyBytes === null) {
    return json({ error: "The session summary is too large." }, 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(new TextDecoder().decode(bodyBytes));
  } catch {
    return json({ error: "The session summary could not be read." }, 400);
  }

  const session = validateSession(body);
  if (!session) {
    return json({ error: "The session summary is invalid." }, 400);
  }

  let base: URL;
  try {
    base = new URL(env.UNSLOTH_API_BASE_URL || "");
  } catch {
    return json({ error: "The typing coach endpoint is not configured correctly." }, 503);
  }
  if (base.protocol !== "https:" || base.username || base.password || base.pathname !== "/" || base.search || base.hash) {
    return json({ error: "The typing coach endpoint must be a secure HTTPS origin." }, 503);
  }

  const endpoint = new URL("/v1/chat/completions", base.origin);
  const prompt = [
    "Coach this completed typing session using only these measurements.",
    "Language code: " + session.language,
    "Session mode: " + session.mode,
    "Difficulty: " + session.difficulty,
    "Text format: " + session.textType,
    "Duration: " + session.durationSeconds + " seconds",
    "Speed: " + session.wpm.toFixed(1) + " WPM",
    "Character rate: " + Math.round(session.cpm) + " CPM",
    "Accuracy: " + session.accuracy.toFixed(1) + "%",
    "Correct characters: " + session.correctCharacters,
    "Incorrect characters: " + session.incorrectCharacters,
    "",
    "Give brief, supportive feedback with three compact headings: What went well, One focus, A 3-minute drill.",
    "Make the drill specific to the pattern suggested by the measurements. If accuracy is below 95%, prioritize accuracy before speed.",
    "Do not claim to know which keys or words were missed. Do not assess official exam readiness or claim official scoring.",
    "Keep the entire response under 130 words."
  ].join("\n");

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 45_000);

  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + env.UNSLOTH_API_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: env.UNSLOTH_MODEL,
        messages: [
          {
            role: "system",
            content: "You are Typnivo's calm, practical typing coach. Be specific, encouraging and honest. Use only the supplied session summary."
          },
          { role: "user", content: prompt }
        ],
        temperature: 0.35,
        max_tokens: 220,
        stream: false
      }),
      signal: controller.signal
    });

    if (!upstream.ok) {
      return json({ error: "The local AI coach could not complete this request. Try again shortly." }, 502);
    }

    const responseBytes = await readStreamAtMost(upstream.body, MAX_RESPONSE_BYTES);
    if (responseBytes === null) {
      return json({ error: "The AI coach returned an oversized response." }, 502);
    }

    let payload: unknown;
    try {
      payload = JSON.parse(new TextDecoder().decode(responseBytes));
    } catch {
      return json({ error: "The AI coach returned an unreadable response." }, 502);
    }

    const feedback = assistantText(payload);
    if (!feedback) {
      return json({ error: "The AI coach did not return feedback. Try again shortly." }, 502);
    }
    return json({ feedback });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      return json({ error: "The AI coach took too long to respond. Try again shortly." }, 504);
    }
    return json({ error: "The AI coach is temporarily unavailable." }, 502);
  } finally {
    clearTimeout(timeout);
  }
}
