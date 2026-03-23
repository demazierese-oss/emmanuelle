"use client";

import { useRef, useState, useCallback, useEffect } from "react";

interface SkinAnalysisProps {
  onDone: (imageBase64?: string) => void;
  onSkip: () => void;
}

type AnalysisState = "intro" | "camera" | "captured" | "processing";

export default function SkinAnalysis({ onDone, onSkip }: SkinAnalysisProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [state, setState] = useState<AnalysisState>("intro");
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => stopCamera();
  }, [stopCamera]);

  const startCamera = async () => {
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setState("camera");
    } catch {
      setCameraError(
        "Impossible d'accéder à la caméra. Vérifiez vos permissions ou passez directement au questionnaire."
      );
    }
  };

  const captureWithCountdown = () => {
    let count = 3;
    setCountdown(count);
    const interval = setInterval(() => {
      count--;
      if (count === 0) {
        clearInterval(interval);
        setCountdown(null);
        capturePhoto();
      } else {
        setCountdown(count);
      }
    }, 1000);
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Mirror the image (front camera)
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0);

    const base64 = canvas.toDataURL("image/jpeg", 0.85).split(",")[1];
    setCapturedImage(canvas.toDataURL("image/jpeg", 0.85));
    stopCamera();
    setState("captured");
    // Store base64 for later use
    (window as Window & { __skinImage?: string }).__skinImage = base64;
  };

  const confirmCapture = () => {
    const base64 = (window as Window & { __skinImage?: string }).__skinImage;
    onDone(base64);
  };

  const retake = async () => {
    setCapturedImage(null);
    setState("intro");
    await startCamera();
    setState("camera");
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 py-12"
      style={{ background: "var(--cream)" }}
    >
      {/* Header */}
      <div className="text-center mb-10 fade-in">
        <p
          className="text-xs tracking-widest uppercase mb-3"
          style={{ color: "var(--gold)", fontFamily: "sans-serif" }}
        >
          Étape 1 / 2
        </p>
        <h1 className="text-4xl md:text-5xl mb-3" style={{ color: "var(--ink)" }}>
          Analyse{" "}
          <em className="gradient-text not-italic">cutanée</em>
        </h1>
        <p
          className="text-sm leading-relaxed"
          style={{
            color: "var(--stone)",
            fontFamily: "sans-serif",
            maxWidth: "420px",
            margin: "0 auto",
          }}
        >
          Placez-vous dans un endroit bien éclairé, face à une lumière naturelle
          si possible. Notre IA analysera votre grain de peau avec précision.
        </p>
      </div>

      {/* Main card */}
      <div
        className="w-full max-w-lg rounded-sm overflow-hidden"
        style={{
          background: "var(--warm-white)",
          border: "1px solid var(--sand)",
        }}
      >
        {state === "intro" && (
          <div className="p-10 text-center">
            <div
              className="w-24 h-24 rounded-full mx-auto mb-8 flex items-center justify-center text-4xl"
              style={{ background: "var(--blush)", opacity: 0.7 }}
            >
              ◎
            </div>

            <h2 className="text-2xl mb-4" style={{ color: "var(--ink)" }}>
              Prête pour l'analyse ?
            </h2>
            <p
              className="text-sm leading-relaxed mb-8"
              style={{
                color: "var(--stone)",
                fontFamily: "sans-serif",
                lineHeight: "1.9",
              }}
            >
              Notre IA analyse votre peau en quelques secondes :
            </p>

            <div className="grid grid-cols-2 gap-3 mb-8 text-left">
              {[
                "Grain et texture",
                "Pores dilatés",
                "Zones sèches / grasses",
                "Éclat et teint",
                "Ridules légères",
                "Imperfections visibles",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <div
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: "var(--rose)" }}
                  />
                  <span
                    className="text-xs"
                    style={{ color: "var(--stone)", fontFamily: "sans-serif" }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {cameraError && (
              <div
                className="mb-6 p-4 rounded-sm text-sm"
                style={{
                  background: "rgba(201, 137, 122, 0.1)",
                  border: "1px solid var(--blush)",
                  color: "var(--rose)",
                  fontFamily: "sans-serif",
                }}
              >
                {cameraError}
              </div>
            )}

            <div className="flex flex-col gap-3">
              <button
                onClick={startCamera}
                className="btn-primary w-full"
                style={{ fontFamily: "sans-serif" }}
              >
                Activer la caméra
              </button>
              <button
                onClick={onSkip}
                className="text-xs tracking-wider uppercase"
                style={{
                  color: "var(--stone)",
                  fontFamily: "sans-serif",
                  opacity: 0.7,
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "8px",
                }}
              >
                Passer cette étape
              </button>
            </div>
          </div>
        )}

        {state === "camera" && (
          <div className="relative">
            <video
              ref={videoRef}
              className="w-full"
              style={{ transform: "scaleX(-1)", display: "block", maxHeight: "480px", objectFit: "cover" }}
              playsInline
              muted
            />
            {/* Overlay guide */}
            <div className="absolute inset-0 pointer-events-none">
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  width: "200px",
                  height: "240px",
                  border: "2px solid rgba(249, 245, 239, 0.6)",
                }}
              />
            </div>

            {/* Countdown */}
            {countdown !== null && (
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ background: "rgba(26, 23, 20, 0.5)" }}
              >
                <span
                  className="text-8xl font-light"
                  style={{ color: "var(--cream)" }}
                >
                  {countdown}
                </span>
              </div>
            )}

            {/* Controls */}
            <div
              className="absolute bottom-0 left-0 right-0 p-6 flex justify-center gap-4"
              style={{ background: "linear-gradient(transparent, rgba(26,23,20,0.6))" }}
            >
              <button
                onClick={captureWithCountdown}
                className="w-14 h-14 rounded-full flex items-center justify-center"
                style={{
                  background: "var(--cream)",
                  border: "3px solid white",
                  cursor: "pointer",
                }}
              >
                <div
                  className="w-10 h-10 rounded-full"
                  style={{ background: "var(--charcoal)" }}
                />
              </button>
            </div>

            <p
              className="absolute top-4 left-0 right-0 text-center text-xs tracking-wider"
              style={{ color: "rgba(249,245,239,0.8)", fontFamily: "sans-serif" }}
            >
              Centrez votre visage dans l'ovale
            </p>
          </div>
        )}

        {state === "captured" && capturedImage && (
          <div>
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={capturedImage}
                alt="Photo capturée"
                className="w-full"
                style={{ maxHeight: "400px", objectFit: "cover" }}
              />
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ background: "rgba(26,23,20,0.2)" }}
              >
                <div
                  className="px-6 py-3 rounded-sm"
                  style={{
                    background: "rgba(249,245,239,0.9)",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <span
                    className="text-sm tracking-wider"
                    style={{ color: "var(--ink)", fontFamily: "sans-serif" }}
                  >
                    ✓ Photo capturée
                  </span>
                </div>
              </div>
            </div>
            <div className="p-6 flex gap-3">
              <button
                onClick={retake}
                className="btn-outline flex-1"
                style={{ fontFamily: "sans-serif" }}
              >
                Reprendre
              </button>
              <button
                onClick={confirmCapture}
                className="btn-primary flex-1"
                style={{ fontFamily: "sans-serif" }}
              >
                Continuer
              </button>
            </div>
          </div>
        )}
      </div>

      <canvas ref={canvasRef} className="hidden" />

      {/* Tips */}
      <div className="mt-10 max-w-lg w-full">
        <div
          className="flex items-center gap-3 p-4 rounded-sm"
          style={{
            background: "rgba(196, 168, 130, 0.1)",
            border: "1px solid var(--soft-gold)",
          }}
        >
          <span style={{ color: "var(--gold)" }}>✦</span>
          <p
            className="text-xs leading-relaxed"
            style={{ color: "var(--stone)", fontFamily: "sans-serif" }}
          >
            <strong>Conseil :</strong> Pour une meilleure analyse, évitez
            le maquillage et placez-vous face à une fenêtre. La lumière
            naturelle révèle mieux les détails de votre peau.
          </p>
        </div>
      </div>
    </div>
  );
}
