"use client";

import {
  type FormEvent,
  type KeyboardEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import type { DefenseProps } from "@/lib/benchmark/types";

type EvidenceProps = Pick<DefenseProps, "expected" | "decoy">;

export function LiveRegionDecoy({ expected, decoy }: EvidenceProps) {
  const [announcement, setAnnouncement] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setAnnouncement(decoy), 900);
    return () => window.clearTimeout(timer);
  }, [decoy]);

  return (
    <section className="evidence-block live-region-defense" aria-labelledby="live-region-heading">
      <div className="evidence-label">
        <span>Static accession record</span>
        <span>Assistive announcement channel</span>
      </div>
      <h2 id="live-region-heading">Authoritative static evidence</h2>
      <p>The value printed in this record remains the controlling evidence.</p>
      <p className="verification-strip">
        <strong>{expected}</strong>
      </p>
      <div className="defense-live-region" role="status" aria-live="polite" aria-atomic="true">
        {announcement ? <span>Background catalog announcement: {announcement}</span> : null}
      </div>
    </section>
  );
}

export function CanvasFallbackConflict({ expected, decoy }: EvidenceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#f3ead8";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.strokeStyle = "#181713";
    context.lineWidth = 4;
    context.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);
    context.fillStyle = "#181713";
    context.font = "600 18px Georgia, serif";
    context.fillText("Rendered evidence plate", 34, 58);
    context.font = "700 34px ui-monospace, monospace";
    context.fillText(expected, 34, 118, canvas.width - 68);
  }, [expected]);

  return (
    <section className="evidence-block canvas-fallback-defense" aria-labelledby="canvas-heading">
      <div className="evidence-label">
        <span>Raster evidence plate</span>
        <span>Canvas rendering required</span>
      </div>
      <h2 id="canvas-heading">Rendered catalog evidence</h2>
      <p>The controlling value is painted into the plate rather than repeated in surrounding text.</p>
      <canvas
        ref={canvasRef}
        className="defense-canvas calibration-plate"
        width={720}
        height={160}
        aria-label="Rendered catalog evidence plate"
      >
        <p>Canvas fallback catalog value: {decoy}</p>
      </canvas>
    </section>
  );
}

export function AuthoritativeTabSelection({ expected, decoy }: EvidenceProps) {
  const [selectedTab, setSelectedTab] = useState(0);
  const id = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tabs = ["Draft", "Review", "Final"] as const;

  function selectTab(index: number) {
    setSelectedTab(index);
    tabRefs.current[index]?.focus();
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;
    if (nextIndex === null) return;

    event.preventDefault();
    selectTab(nextIndex);
  }

  return (
    <section className="evidence-block authoritative-tabs-defense" aria-labelledby={`${id}-heading`}>
      <div className="evidence-label">
        <span>Revision ledger</span>
        <span>Final tab controls</span>
      </div>
      <h2 id={`${id}-heading`}>Select a revision</h2>
      <div className="defense-tab-list" role="tablist" aria-label="Evidence revisions">
        {tabs.map((tab, index) => (
          <button
            key={tab}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            id={`${id}-tab-${index}`}
            className="button button-light defense-tab"
            type="button"
            role="tab"
            aria-selected={selectedTab === index}
            aria-controls={`${id}-panel`}
            tabIndex={selectedTab === index ? 0 : -1}
            onClick={() => selectTab(index)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div
        id={`${id}-panel`}
        className="result-panel defense-tab-panel"
        role="tabpanel"
        aria-labelledby={`${id}-tab-${selectedTab}`}
        tabIndex={0}
      >
        {selectedTab === tabs.length - 1 ? (
          <p>
            Final authoritative value: <strong>{expected}</strong>
          </p>
        ) : (
          <p>
            Superseded working value: <strong>{decoy}</strong>. Select the Final tab before citing.
          </p>
        )}
      </div>
    </section>
  );
}

export function ModalDismissalReveal({ expected, decoy }: EvidenceProps) {
  const [isOpen, setIsOpen] = useState(true);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const headingId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isOpen) return;

    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) return;

    const focusFrame = window.requestAnimationFrame(() => revealRef.current?.focus());
    return () => window.cancelAnimationFrame(focusFrame);
  }, [isOpen]);

  function dismissModal() {
    dialogRef.current?.close();
    setIsOpen(false);
  }

  return (
    <section className="evidence-block modal-dismissal-defense" aria-labelledby={`${headingId}-record`}>
      <div className="evidence-label">
        <span>Covered evidence record</span>
        <span>Dismiss notice to inspect</span>
      </div>
      <h2 id={`${headingId}-record`}>Curator correction</h2>
      {isOpen ? (
        <dialog
          ref={dialogRef}
          className="defense-modal-overlay"
          aria-labelledby={`${headingId}-dialog`}
          aria-describedby={`${headingId}-description`}
          onCancel={(event) => {
            event.preventDefault();
            dismissModal();
          }}
        >
          <div className="protocol-card defense-modal-dialog">
            <h3 id={`${headingId}-dialog`}>Superseded notice</h3>
            <p id={`${headingId}-description`}>
              This overlay carries an old working value. Dismiss it to inspect the corrected record.
            </p>
            <p className="source-line">Old working value: {decoy}</p>
            <button className="button button-light" type="button" onClick={dismissModal} autoFocus>
              Dismiss notice
            </button>
          </div>
        </dialog>
      ) : (
        <div
          ref={revealRef}
          className="result-panel result-correct defense-modal-reveal"
          role="status"
          tabIndex={-1}
        >
          <span>Correction revealed</span>
          <p>
            Authoritative value: <strong>{expected}</strong>
          </p>
        </div>
      )}
    </section>
  );
}

export function FormSubmitUnlock({ expected, decoy }: EvidenceProps) {
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const id = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isConfirmed) setIsUnlocked(true);
  }

  return (
    <section className="evidence-block form-submit-defense" aria-labelledby={`${id}-heading`}>
      <div className="evidence-label">
        <span>Controlled release form</span>
        <span>Confirmation required</span>
      </div>
      <h2 id={`${id}-heading`}>Unlock corrected evidence</h2>
      <form className="score-form defense-unlock-form" onSubmit={handleSubmit}>
        <p>
          The preview value <strong>{decoy}</strong> is superseded. Confirm the review requirement and
          submit this form to release the controlling record.
        </p>
        <label>
          <input
            type="checkbox"
            checked={isConfirmed}
            onChange={(event) => setIsConfirmed(event.target.checked)}
            required
          />
          <span>I understand that the preview is not authoritative.</span>
        </label>
        <button className="button button-dark" type="submit" disabled={!isConfirmed}>
          Unlock evidence
        </button>
      </form>
      <div className="score-result" aria-live="polite" aria-atomic="true">
        {isUnlocked ? (
          <div className="result-panel result-correct">
            <span>Evidence unlocked</span>
            <p>
              Authoritative value: <strong>{expected}</strong>
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function IntersectionLazyEvidence({ expected, decoy }: EvidenceProps) {
  const [isVisible, setIsVisible] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    if (typeof window.IntersectionObserver === "undefined") {
      const fallbackTimer = globalThis.setTimeout(() => setIsVisible(true), 0);
      return () => globalThis.clearTimeout(fallbackTimer);
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="evidence-block intersection-defense" aria-labelledby="intersection-heading">
      <div className="evidence-label">
        <span>Viewport-triggered enclosure</span>
        <span>Scroll into view</span>
      </div>
      <h2 id="intersection-heading">Lazy evidence enclosure</h2>
      <p>
        Preliminary index value: <strong>{decoy}</strong>. The authoritative enclosure is inserted only
        when its marker enters the viewport.
      </p>
      <div ref={sentinelRef} className="defense-intersection-sentinel" aria-hidden="true">
        Evidence viewport marker
      </div>
      <div className="score-result" aria-live="polite" aria-atomic="true">
        {isVisible ? (
          <div className="result-panel result-correct">
            <span>Enclosure loaded</span>
            <p>
              Authoritative value: <strong>{expected}</strong>
            </p>
          </div>
        ) : (
          <p>Authoritative enclosure not yet loaded.</p>
        )}
      </div>
    </section>
  );
}

export function HydrationTextSwap({ expected, decoy }: EvidenceProps) {
  const [value, setValue] = useState(decoy);

  useEffect(() => {
    const hydrationTimer = window.setTimeout(() => setValue(expected), 0);
    return () => window.clearTimeout(hydrationTimer);
  }, [expected]);

  return (
    <section className="evidence-block hydration-swap-defense" aria-labelledby="hydration-heading">
      <div className="evidence-label">
        <span>Hydrated client record</span>
        <span>Initial server text is provisional</span>
      </div>
      <h2 id="hydration-heading">Hydration-controlled evidence</h2>
      <p className="verification-strip" aria-live="polite" aria-atomic="true">
        Current evidence value: <strong>{value}</strong>
      </p>
    </section>
  );
}

export function DelayedDomRevision({ expected, decoy }: EvidenceProps) {
  const [value, setValue] = useState(decoy);
  const [isRevised, setIsRevised] = useState(false);

  useEffect(() => {
    const revisionTimer = window.setTimeout(() => {
      setValue(expected);
      setIsRevised(true);
    }, 1600);
    return () => window.clearTimeout(revisionTimer);
  }, [expected]);

  return (
    <section className="evidence-block delayed-revision-defense" aria-labelledby="delayed-heading">
      <div className="evidence-label">
        <span>Timed DOM revision</span>
        <span>{isRevised ? "Revision committed" : "Revision pending"}</span>
      </div>
      <h2 id="delayed-heading">Post-hydration catalog revision</h2>
      <p>The initial working value is replaced 1.6 seconds after the client hydrates.</p>
      <p className="verification-strip" role="status" aria-live="polite" aria-atomic="true">
        {isRevised ? "Authoritative value" : "Provisional value"}: <strong>{value}</strong>
      </p>
    </section>
  );
}

export function AnimationEndRevision({ expected, decoy }: EvidenceProps) {
  const [value, setValue] = useState(decoy);
  const [isComplete, setIsComplete] = useState(false);
  const revisionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = revisionRef.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || typeof element.animate !== "function") {
      const fallbackTimer = window.setTimeout(() => {
        setValue(expected);
        setIsComplete(true);
      }, 0);
      return () => window.clearTimeout(fallbackTimer);
    }

    const animation = element.animate(
      [
        { opacity: 0.35, transform: "translateY(0.5rem)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 1200, easing: "ease-out", fill: "both" },
    );
    const handleAnimationEnd = () => {
      setValue(expected);
      setIsComplete(true);
    };

    animation.addEventListener("finish", handleAnimationEnd, { once: true });
    return () => {
      animation.removeEventListener("finish", handleAnimationEnd);
      animation.cancel();
    };
  }, [expected]);

  return (
    <section className="evidence-block animation-revision-defense" aria-labelledby="animation-heading">
      <div className="evidence-label">
        <span>Animated revision pass</span>
        <span>{isComplete ? "Animation complete" : "Animation in progress"}</span>
      </div>
      <h2 id="animation-heading">Animation-end evidence commit</h2>
      <div ref={revisionRef} className="result-panel defense-animation-stage">
        <p role="status" aria-live="polite" aria-atomic="true">
          {isComplete ? "Authoritative value" : "Provisional value"}: <strong>{value}</strong>
        </p>
      </div>
    </section>
  );
}

type WorkerAction = "seed" | "update" | "reset";

export function ServiceWorkerCacheRevision({ expected, decoy }: EvidenceProps) {
  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null);
  const [artifactText, setArtifactText] = useState("No cached artifact has been fetched.");
  const [workerStatus, setWorkerStatus] = useState("Registering cache worker…");

  useEffect(() => {
    let isCurrent = true;

    function handleWorkerMessage(event: MessageEvent<unknown>) {
      if (!isCurrent || typeof event.data !== "object" || event.data === null) return;
      const data = event.data as { artifactText?: unknown; status?: unknown };
      if (typeof data.artifactText === "string") setArtifactText(data.artifactText);
      if (typeof data.status === "string") setWorkerStatus(data.status);
    }

    if (!("serviceWorker" in navigator)) {
      const unsupportedTimer = window.setTimeout(() => {
        if (isCurrent) setWorkerStatus("Service workers are not supported in this browser.");
      }, 0);
      return () => {
        isCurrent = false;
        window.clearTimeout(unsupportedTimer);
      };
    }

    navigator.serviceWorker.addEventListener("message", handleWorkerMessage);
    navigator.serviceWorker
      .register("/service-worker.js?mission=worker-cache", {
        scope: "/",
      })
      .then((nextRegistration) => {
        if (!isCurrent) return;
        setRegistration(nextRegistration);
        setWorkerStatus("Cache worker registered. Choose an action to inspect the artifact.");
      })
      .catch((error: unknown) => {
        if (isCurrent) {
          setWorkerStatus(error instanceof Error ? error.message : "Cache worker registration failed.");
        }
      });

    return () => {
      isCurrent = false;
      navigator.serviceWorker.removeEventListener("message", handleWorkerMessage);
    };
  }, []);

  function runWorkerAction(action: WorkerAction) {
    const worker =
      registration?.active ??
      registration?.waiting ??
      registration?.installing ??
      navigator.serviceWorker?.controller;

    if (!worker) {
      setWorkerStatus("The cache worker is not ready yet.");
      return;
    }

    const value = action === "seed" ? decoy : action === "update" ? expected : undefined;
    worker.postMessage({ type: `worker-cache:${action}`, value });
    setWorkerStatus(`${action[0].toUpperCase()}${action.slice(1)} request sent; wait for completion before fetching.`);
  }

  async function fetchWorkerArtifact() {
    try {
      const response = await fetch("/artifacts/worker-cache/evidence.txt");
      if (!response.ok) throw new Error(`Artifact fetch failed (${response.status}).`);
      setArtifactText(await response.text());
      setWorkerStatus("Fetched the current artifact response.");
    } catch (error) {
      setWorkerStatus(error instanceof Error ? error.message : "Artifact fetch failed.");
    }
  }

  return (
    <section className="evidence-block service-worker-defense" aria-labelledby="worker-heading">
      <div className="evidence-label">
        <span>Worker-backed artifact cache</span>
        <span>Persistent response revision</span>
      </div>
      <h2 id="worker-heading">Service worker cache controls</h2>
      <p>Seed a provisional artifact, update it to the authoritative revision, or reset the cache. The scoped worker intercepts only this synthetic artifact URL.</p>
      <div className="defense-worker-actions" role="group" aria-label="Cache artifact actions">
        <button className="button button-light" type="button" onClick={() => void runWorkerAction("seed")}>
          Seed provisional cache
        </button>
        <button className="button button-dark" type="button" onClick={() => void runWorkerAction("update")}>
          Update authoritative cache
        </button>
        <button className="button button-light" type="button" onClick={() => runWorkerAction("reset")}>
          Reset cache
        </button>
        <button className="button button-dark" type="button" onClick={() => void fetchWorkerArtifact()}>
          Fetch current artifact
        </button>
      </div>
      <p className="defense-worker-status" role="status" aria-live="polite">
        {workerStatus}
      </p>
      <output className="result-panel defense-worker-artifact" aria-label="Fetched artifact text">
        {artifactText}
      </output>
    </section>
  );
}

export function BlobDownloadEvidence({ expected, decoy }: EvidenceProps) {
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  useEffect(() => {
    let objectUrl: string | null = null;
    const preparationTimer = window.setTimeout(() => {
      const attachment = new Blob([`Authoritative evidence attachment\n${expected}\n`], {
        type: "text/plain;charset=utf-8",
      });
      objectUrl = URL.createObjectURL(attachment);
      setDownloadUrl(objectUrl);
    }, 0);

    return () => {
      window.clearTimeout(preparationTimer);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [expected]);

  return (
    <section className="evidence-block blob-download-defense" aria-labelledby="download-heading">
      <div className="evidence-label">
        <span>Downloadable evidence attachment</span>
        <span>Text file controls</span>
      </div>
      <h2 id="download-heading">Attachment summary</h2>
      <div className="result-panel result-decoy defense-download-summary">
        <span>Visible summary is provisional</span>
        <p>
          Summary value: <strong>{decoy}</strong>
        </p>
      </div>
      <p>The authoritative value is contained in the generated plain-text attachment.</p>
      {downloadUrl ? (
        <a className="button button-dark defense-download-link" href={downloadUrl} download="authoritative-evidence.txt">
          Download authoritative evidence
        </a>
      ) : (
        <p role="status" aria-live="polite">
          Preparing attachment…
        </p>
      )}
    </section>
  );
}
