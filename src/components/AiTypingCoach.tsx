import { useEffect, useState } from "react";

type CoachSession = {
  language: string;
  mode: "practice" | "exam";
  difficulty: "beginner" | "intermediate" | "advanced";
  textType: string;
  durationSeconds: number;
  wpm: number;
  cpm: number;
  accuracy: number;
  correctCharacters: number;
  incorrectCharacters: number;
};

type AiTypingCoachProps = {
  session: CoachSession;
};

type CoachStatus = "idle" | "loading" | "done" | "error";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export default function AiTypingCoach({ session }: AiTypingCoachProps) {
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [status, setStatus] = useState<CoachStatus>("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/coach", {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: controller.signal
    })
      .then(async (response) => {
        if (!response.ok) return false;
        const payload: unknown = await response.json();
        return isRecord(payload) && payload.enabled === true;
      })
      .then(setEnabled)
      .catch(() => {
        if (!controller.signal.aborted) setEnabled(false);
      });
    return () => controller.abort();
  }, []);

  async function requestFeedback(): Promise<void> {
    if (!enabled || status === "loading") return;
    setStatus("loading");
    setFeedback("");
    try {
      const response = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(session)
      });
      const payload: unknown = await response.json();
      if (!response.ok || !isRecord(payload) || typeof payload.feedback !== "string") {
        setStatus("error");
        return;
      }
      setFeedback(payload.feedback);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="ai-typing-coach" aria-labelledby="ai-coach-title">
      <div className="ai-coach-topline">
        <span className="ai-coach-kicker">OPTIONAL SESSION REVIEW</span>
        <span className="ai-coach-engine">UNSLOTH · LOCAL MODEL</span>
      </div>
      <div className="ai-coach-main">
        <div className="ai-coach-copy">
          <h3 id="ai-coach-title">A little guidance for your next round.</h3>
          <p>Get one practical improvement focus and a short drill based on this session's results.</p>
        </div>
        {enabled === true ? (
          <button className="button button-secondary ai-coach-button" type="button" onClick={requestFeedback} disabled={status === "loading"}>
            {status === "loading" ? "Preparing feedback…" : status === "done" ? "Refresh feedback" : "Get session feedback"}
            <span aria-hidden="true">↗</span>
          </button>
        ) : (
          <span className="ai-coach-unavailable">{enabled === false ? "Not connected on this deployment" : "Checking coach connection…"}</span>
        )}
      </div>
      <p className="ai-coach-privacy">Only session statistics and practice settings are sent when you request feedback. Your passage and typed text are never sent.</p>
      {status === "error" ? <p className="ai-coach-error" role="status">The coach could not respond just now. Your result is saved locally; you can try again.</p> : null}
      {status === "done" ? <div className="ai-coach-feedback" aria-live="polite">{feedback}</div> : null}
      {enabled === false ? <p className="ai-coach-setup-note">The optional Unsloth model connection needs to be configured by the site owner. Typing practice works normally without it.</p> : null}
    </section>
  );
}
