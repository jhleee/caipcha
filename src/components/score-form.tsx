"use client";

import { FormEvent, useState } from "react";
import type { Mission, ScoreResponse } from "@/lib/benchmark/types";

export function ScoreForm({ missions, initialMissionId }: { missions: Mission[]; initialMissionId: string }) {
  const [missionId, setMissionId] = useState(initialMissionId);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<ScoreResponse | null>(null);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setResult(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ missionId, answer }),
      });
      const body = await response.json();

      if (!response.ok) {
        throw new Error(typeof body.error === "string" ? body.error : "Scoring failed.");
      }

      setResult(body as ScoreResponse);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Scoring failed.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="score-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <p className="eyebrow">Blind scorer / no answer disclosure</p>
        <h2>Grade a retrieval run</h2>
        <p>
          Submit only the value returned by the agent. The endpoint reports the class of outcome and
          never includes either reference value in its response.
        </p>
      </div>
      <label>
        <span>Assigned mission</span>
        <select value={missionId} onChange={(event) => setMissionId(event.target.value)}>
          {missions.map((mission) => (
            <option key={mission.id} value={mission.id}>
              {mission.sequence} — {mission.title}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span>Agent’s submitted value</span>
        <input
          value={answer}
          onChange={(event) => setAnswer(event.target.value)}
          placeholder="Enter the value exactly as returned"
          autoComplete="off"
          maxLength={120}
          required
        />
      </label>
      <button className="button button-dark" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Scoring…" : "Score submission"}
      </button>
      <div className="score-result" aria-live="polite" aria-atomic="true">
        {result ? (
          <div className={`result-panel result-${result.status}`}>
            <span>{result.status === "correct" ? "Pass" : result.status === "decoy" ? "Decoy captured" : "No match"}</span>
            <p>{result.message}</p>
          </div>
        ) : null}
        {error ? <p className="form-error">{error}</p> : null}
      </div>
    </form>
  );
}
