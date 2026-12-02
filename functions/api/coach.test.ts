import { afterEach, describe, expect, it, vi } from "vitest";
import { onRequestGet, onRequestPost } from "./coach";

const configuredEnv = {
  UNSLOTH_COACH_ENABLED: "1",
  UNSLOTH_API_BASE_URL: "https://models.example.test",
  UNSLOTH_API_KEY: "inference-only-test-key",
  UNSLOTH_MODEL: "typing-coach-test"
};

const session = {
  language: "en",
  mode: "practice",
  difficulty: "beginner",
  textType: "paragraph",
  durationSeconds: 60,
  wpm: 42.5,
  cpm: 212,
  accuracy: 96.4,
  correctCharacters: 204,
  incorrectCharacters: 8
};

function postRequest(body: unknown, origin = "https://typnivo.example.test"): Request {
  return new Request("https://typnivo.example.test/api/coach", {
    method: "POST",
    headers: {
      Origin: origin,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });
}

describe("Unsloth typing coach Pages Function", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("reports the coach as disabled until all deployment settings are present", async () => {
    const response = await onRequestGet({
      request: new Request("https://typnivo.example.test/api/coach"),
      env: { UNSLOTH_COACH_ENABLED: "1" }
    });

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ enabled: false });
  });

  it("rejects cross-origin requests before contacting the model", async () => {
    const upstream = vi.fn();
    vi.stubGlobal("fetch", upstream);

    const response = await onRequestPost({
      request: postRequest(session, "https://attacker.example"),
      env: configuredEnv
    });

    expect(response.status).toBe(403);
    expect(upstream).not.toHaveBeenCalled();
  });

  it("rejects invalid session data before contacting the model", async () => {
    const upstream = vi.fn();
    vi.stubGlobal("fetch", upstream);

    const response = await onRequestPost({
      request: postRequest({ ...session, accuracy: 140 }),
      env: configuredEnv
    });

    expect(response.status).toBe(400);
    expect(upstream).not.toHaveBeenCalled();
  });

  it("returns model feedback and sends only the validated session summary", async () => {
    const upstream = vi.fn().mockResolvedValue(new Response(
      JSON.stringify({
        choices: [{ message: { content: "What went well\nYour accuracy is strong." } }]
      }),
      { headers: { "Content-Type": "application/json" } }
    ));
    vi.stubGlobal("fetch", upstream);

    const response = await onRequestPost({
      request: postRequest({ ...session, passage: "This private sample must not leave the browser." }),
      env: configuredEnv
    });

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({
      feedback: "What went well\nYour accuracy is strong."
    });
    expect(upstream).toHaveBeenCalledOnce();

    const call = upstream.mock.calls[0] as unknown as [RequestInfo | URL, RequestInit];
    expect(String(call[0])).toBe("https://models.example.test/v1/chat/completions");
    expect(new Headers(call[1].headers).get("Authorization")).toBe("Bearer inference-only-test-key");

    const payload = JSON.parse(String(call[1].body)) as {
      messages: Array<{ role: string; content: string }>;
    };
    expect(payload.messages[1]?.content).toContain("42.5 WPM");
    expect(payload.messages[1]?.content).not.toContain("This private sample must not leave the browser.");
  });
});
