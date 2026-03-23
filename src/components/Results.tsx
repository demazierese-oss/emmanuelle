"use client";

import { useEffect, useState } from "react";
import { SkinData } from "@/app/page";

interface ResultsProps {
  skinData: SkinData;
  onRestart: () => void;
}

interface AnalysisResult {
  skinAnalysis: {
    summary: string;
    skinProfile: string;
    mainNeeds: string[];
    ingredientsToFavor: string[];
    ingredientsToAvoid: string[];
  };
  routine: Array<{
    step: number;
    name: string;
    category: string;
    frequency: string;
    importance: "essentiel" | "recommandé" | "bonus";
    tip: string;
  }>;
  products: Array<{
    step: number;
    product: string;
    brand: string;
    origin: string;
    price: string;
    whereToBuy: string[];
    keyIngredients: string[];
    whyRecommended: string;
    communityRating: string;
    budgetAlternative: string;
    rating: number;
  }>;
  lifestyle: {
    tips: string[];
    dietAdvice: string;
    ritualMoment: string;
  };
}

const LoadingState = () => (
  <div className="min-h-screen flex flex-col items-center justify-center px-6"
    style={{ background: "var(--cream)" }}>
    <div className="text-center">
      {/* Animated ritual circles */}
      <div className="relative w-32 h-32 mx-auto mb-10">
        <div className="absolute inset-0 rounded-full spin-slow"
          style={{ border: "1px dashed var(--sand)" }} />
        <div className="absolute inset-4 rounded-full"
          style={{
            border: "1px solid var(--blush)",
            animation: "spin-slow 5s linear infinite reverse",
          }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl soft-pulse" style={{ color: "var(--rose)" }}>✦</span>
        </div>
      </div>

      <h2 className="text-3xl mb-4" style={{ color: "var(--ink)" }}>
        Analyse en cours...
      </h2>
      <p className="text-sm leading-relaxed mb-8"
        style={{ color: "var(--stone)", fontFamily: "sans-serif", maxWidth: "360px" }}>
        Notre IA étudie votre profil cutané et recherche les meilleurs
        produits parmi des milliers d'avis et de sources internationales.
      </p>

      {/* Steps */}
      <div className="flex flex-col gap-3 text-left max-w-xs mx-auto">
        {[
          "Analyse du profil cutané",
          "Sélection des actifs adaptés",
          "Comparaison des produits",
          "Optimisation du budget",
        ].map((step, i) => (
          <div key={step} className="flex items-center gap-3">
            <div
              className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
              style={{
                background: "var(--blush)",
                animationDelay: `${i * 0.5}s`,
              }}
            >
              <div className="w-2 h-2 rounded-full soft-pulse"
                style={{ background: "var(--rose)", animationDelay: `${i * 0.4}s` }} />
            </div>
            <span className="text-xs" style={{ color: "var(--stone)", fontFamily: "sans-serif" }}>
              {step}
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const importanceColor = {
  essentiel: "var(--rose)",
  recommandé: "var(--mauve)",
  bonus: "var(--sage)",
};

const importanceBg = {
  essentiel: "rgba(201, 137, 122, 0.12)",
  recommandé: "rgba(155, 123, 139, 0.12)",
  bonus: "rgba(143, 168, 150, 0.12)",
};

export default function Results({ skinData, onRestart }: ResultsProps) {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"routine" | "products" | "lifestyle">("routine");

  useEffect(() => {
    const analyze = async () => {
      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            imageBase64: skinData.imageBase64,
            questionnaire: skinData.questionnaire,
          }),
        });

        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || "Erreur serveur");
        }

        const data = await res.json();
        setResult(data);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Erreur inconnue");
      } finally {
        setLoading(false);
      }
    };

    analyze();
  }, [skinData]);

  if (loading) return <LoadingState />;

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6"
        style={{ background: "var(--cream)" }}>
        <div className="text-center max-w-md">
          <span className="text-5xl mb-6 block" style={{ color: "var(--rose)" }}>◎</span>
          <h2 className="text-2xl mb-4" style={{ color: "var(--ink)" }}>
            Une erreur est survenue
          </h2>
          <p className="text-sm mb-6" style={{ color: "var(--stone)", fontFamily: "sans-serif" }}>
            {error}
          </p>
          <p className="text-xs mb-8 p-4 rounded-sm"
            style={{
              color: "var(--stone)",
              fontFamily: "sans-serif",
              background: "var(--warm-white)",
              border: "1px solid var(--sand)",
            }}>
            Assurez-vous que la variable d'environnement <strong>ANTHROPIC_API_KEY</strong> est configurée.
          </p>
          <button onClick={onRestart} className="btn-primary"
            style={{ fontFamily: "sans-serif" }}>
            Recommencer
          </button>
        </div>
      </div>
    );
  }

  if (!result) return null;

  return (
    <div style={{ background: "var(--cream)", minHeight: "100vh" }}>
      {/* Hero banner */}
      <div
        className="relative py-20 px-6 text-center overflow-hidden"
        style={{ background: "var(--charcoal)" }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle at 30% 50%, var(--blush) 0%, transparent 50%), radial-gradient(circle at 70% 50%, var(--mauve) 0%, transparent 50%)",
          }}
        />
        <div className="relative z-10">
          <p className="text-xs tracking-widest uppercase mb-4"
            style={{ color: "var(--gold)", fontFamily: "sans-serif" }}>
            Votre profil cutané
          </p>
          <h1 className="text-4xl md:text-5xl mb-4"
            style={{ color: "var(--cream)" }}>
            {result.skinAnalysis.skinProfile}
          </h1>
          <p className="text-base leading-relaxed italic mb-8"
            style={{ color: "rgba(249,245,239,0.75)", maxWidth: "560px", margin: "0 auto 32px" }}>
            {result.skinAnalysis.summary}
          </p>

          {/* Main needs */}
          <div className="flex flex-wrap justify-center gap-3">
            {result.skinAnalysis.mainNeeds.map((need) => (
              <span
                key={need}
                className="px-4 py-2 text-xs tracking-wider"
                style={{
                  background: "rgba(249,245,239,0.1)",
                  border: "1px solid rgba(249,245,239,0.2)",
                  color: "var(--cream)",
                  borderRadius: "2px",
                  fontFamily: "sans-serif",
                }}
              >
                {need}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Ingredients section */}
      <div
        className="py-12 px-6"
        style={{ background: "var(--warm-white)", borderBottom: "1px solid var(--sand)" }}
      >
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div>
            <p className="text-xs tracking-widest uppercase mb-4"
              style={{ color: "var(--sage)", fontFamily: "sans-serif" }}>
              ✓ Ingrédients favoris
            </p>
            <div className="flex flex-col gap-2">
              {result.skinAnalysis.ingredientsToFavor.map((ing) => (
                <div
                  key={ing}
                  className="flex items-start gap-2 p-3 rounded-sm"
                  style={{ background: "rgba(143, 168, 150, 0.1)", border: "1px solid rgba(143,168,150,0.2)" }}
                >
                  <span style={{ color: "var(--sage)", flexShrink: 0 }}>◌</span>
                  <span className="text-xs leading-relaxed"
                    style={{ color: "var(--stone)", fontFamily: "sans-serif" }}>
                    {ing}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs tracking-widest uppercase mb-4"
              style={{ color: "var(--rose)", fontFamily: "sans-serif" }}>
              ✕ À éviter
            </p>
            <div className="flex flex-col gap-2">
              {result.skinAnalysis.ingredientsToAvoid.map((ing) => (
                <div
                  key={ing}
                  className="flex items-start gap-2 p-3 rounded-sm"
                  style={{ background: "rgba(201, 137, 122, 0.08)", border: "1px solid rgba(201,137,122,0.2)" }}
                >
                  <span style={{ color: "var(--rose)", flexShrink: 0 }}>○</span>
                  <span className="text-xs leading-relaxed"
                    style={{ color: "var(--stone)", fontFamily: "sans-serif" }}>
                    {ing}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div
        className="sticky top-0 z-30 flex items-center justify-center gap-0"
        style={{ background: "var(--cream)", borderBottom: "1px solid var(--sand)" }}
      >
        {(["routine", "products", "lifestyle"] as const).map((tab) => {
          const labels = {
            routine: "Ma routine",
            products: "Les produits",
            lifestyle: "Art de vivre",
          };
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-8 py-4 text-xs tracking-widest uppercase transition-all"
              style={{
                fontFamily: "sans-serif",
                color: activeTab === tab ? "var(--rose)" : "var(--stone)",
                borderBottom: activeTab === tab ? "2px solid var(--rose)" : "2px solid transparent",
                background: "none",
                cursor: "pointer",
              }}
            >
              {labels[tab]}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">

        {/* ROUTINE TAB */}
        {activeTab === "routine" && (
          <div className="fade-in">
            <div className="text-center mb-10">
              <h2 className="text-3xl mb-3" style={{ color: "var(--ink)" }}>
                Votre routine{" "}
                <span className="gradient-text">sur-mesure</span>
              </h2>
              <p className="text-sm" style={{ color: "var(--stone)", fontFamily: "sans-serif" }}>
                Inspirée de la K-beauty, adaptée à votre peau
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {result.routine.map((step) => (
                <div
                  key={step.step}
                  className="flex items-start gap-5 p-5 rounded-sm card-hover"
                  style={{
                    background: importanceBg[step.importance],
                    border: `1px solid ${importanceColor[step.importance]}30`,
                  }}
                >
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium"
                    style={{
                      background: importanceColor[step.importance],
                      color: "white",
                      fontFamily: "sans-serif",
                    }}
                  >
                    {step.step}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <h3 className="text-base mb-0.5" style={{ color: "var(--ink)" }}>
                          {step.name}
                        </h3>
                        <span
                          className="text-xs"
                          style={{ color: "var(--stone)", fontFamily: "sans-serif" }}
                        >
                          {step.category} · {step.frequency}
                        </span>
                      </div>
                      <span
                        className="text-xs px-2 py-1 rounded-sm flex-shrink-0"
                        style={{
                          background: importanceColor[step.importance] + "20",
                          color: importanceColor[step.importance],
                          fontFamily: "sans-serif",
                          border: `1px solid ${importanceColor[step.importance]}30`,
                        }}
                      >
                        {step.importance}
                      </span>
                    </div>
                    <p
                      className="text-xs leading-relaxed italic"
                      style={{ color: "var(--stone)", fontFamily: "sans-serif" }}
                    >
                      💡 {step.tip}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {activeTab === "products" && (
          <div className="fade-in">
            <div className="text-center mb-10">
              <h2 className="text-3xl mb-3" style={{ color: "var(--ink)" }}>
                Les{" "}
                <span className="gradient-text">meilleurs produits</span>
              </h2>
              <p className="text-sm" style={{ color: "var(--stone)", fontFamily: "sans-serif" }}>
                Sélectionnés selon les avis Reddit, forums et experts
              </p>
            </div>

            <div className="flex flex-col gap-6">
              {result.products.map((product, idx) => (
                <div
                  key={idx}
                  className="rounded-sm overflow-hidden card-hover"
                  style={{
                    background: "var(--warm-white)",
                    border: "1px solid var(--sand)",
                  }}
                >
                  {/* Product header */}
                  <div className="p-6 pb-4">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs"
                          style={{
                            background: "var(--charcoal)",
                            color: "var(--cream)",
                            fontFamily: "sans-serif",
                          }}
                        >
                          {product.step}
                        </div>
                        <div>
                          <h3 className="text-lg leading-tight" style={{ color: "var(--ink)" }}>
                            {product.product}
                          </h3>
                          <p className="text-xs mt-0.5"
                            style={{ color: "var(--stone)", fontFamily: "sans-serif" }}>
                            {product.brand} · {product.origin}
                          </p>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="text-xl font-light" style={{ color: "var(--rose)" }}>
                          {product.price}
                        </div>
                        <div className="flex items-center gap-1 justify-end mt-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <span
                              key={i}
                              className="text-xs"
                              style={{ color: i < Math.round(product.rating) ? "var(--gold)" : "var(--sand)" }}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Why recommended */}
                    <p className="text-sm leading-relaxed mb-4"
                      style={{ color: "var(--stone)", fontFamily: "sans-serif", lineHeight: "1.7" }}>
                      {product.whyRecommended}
                    </p>

                    {/* Key ingredients */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {product.keyIngredients.map((ing) => (
                        <span
                          key={ing}
                          className="text-xs px-3 py-1 rounded-sm"
                          style={{
                            background: "rgba(196, 168, 130, 0.15)",
                            color: "var(--stone)",
                            border: "1px solid rgba(196,168,130,0.3)",
                            fontFamily: "sans-serif",
                          }}
                        >
                          {ing}
                        </span>
                      ))}
                    </div>

                    {/* Community rating */}
                    <div
                      className="flex items-start gap-2 p-3 rounded-sm"
                      style={{
                        background: "rgba(155, 123, 139, 0.08)",
                        border: "1px solid rgba(155,123,139,0.15)",
                      }}
                    >
                      <span className="text-xs flex-shrink-0" style={{ color: "var(--mauve)" }}>
                        💬
                      </span>
                      <p className="text-xs italic leading-relaxed"
                        style={{ color: "var(--stone)", fontFamily: "sans-serif" }}>
                        {product.communityRating}
                      </p>
                    </div>
                  </div>

                  {/* Where to buy */}
                  <div
                    className="px-6 py-4"
                    style={{ borderTop: "1px solid var(--sand)" }}
                  >
                    <p className="text-xs tracking-wider uppercase mb-3"
                      style={{ color: "var(--gold)", fontFamily: "sans-serif" }}>
                      Où acheter
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.whereToBuy.map((shop, i) => (
                        <span
                          key={i}
                          className="text-xs px-3 py-2 rounded-sm"
                          style={{
                            background: "var(--cream)",
                            border: "1px solid var(--sand)",
                            color: "var(--charcoal)",
                            fontFamily: "sans-serif",
                          }}
                        >
                          🛒 {shop}
                        </span>
                      ))}
                    </div>
                    {product.budgetAlternative && (
                      <div
                        className="mt-3 flex items-start gap-2 p-3 rounded-sm"
                        style={{
                          background: "rgba(143, 168, 150, 0.08)",
                          border: "1px solid rgba(143,168,150,0.2)",
                        }}
                      >
                        <span className="text-xs" style={{ color: "var(--sage)" }}>◌</span>
                        <p className="text-xs" style={{ color: "var(--stone)", fontFamily: "sans-serif" }}>
                          <span style={{ color: "var(--sage)" }}>Alternative budget : </span>
                          {product.budgetAlternative}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* LIFESTYLE TAB */}
        {activeTab === "lifestyle" && (
          <div className="fade-in">
            <div className="text-center mb-10">
              <h2 className="text-3xl mb-3" style={{ color: "var(--ink)" }}>
                L'art de{" "}
                <span className="gradient-text">prendre soin</span>
              </h2>
              <p className="text-sm" style={{ color: "var(--stone)", fontFamily: "sans-serif" }}>
                Le rituel au-delà des produits
              </p>
            </div>

            {/* Ritual moment */}
            <div
              className="p-8 rounded-sm text-center mb-8"
              style={{ background: "var(--charcoal)" }}
            >
              <span className="text-3xl mb-4 block" style={{ color: "var(--blush)" }}>✦</span>
              <p className="text-lg italic leading-relaxed"
                style={{ color: "var(--cream)", opacity: 0.9, maxWidth: "480px", margin: "0 auto" }}>
                {result.lifestyle.ritualMoment}
              </p>
            </div>

            {/* Diet advice */}
            <div
              className="p-6 rounded-sm mb-6"
              style={{
                background: "rgba(143, 168, 150, 0.1)",
                border: "1px solid rgba(143,168,150,0.3)",
              }}
            >
              <p className="text-xs tracking-widest uppercase mb-3"
                style={{ color: "var(--sage)", fontFamily: "sans-serif" }}>
                ◌ Nutrition & peau
              </p>
              <p className="text-sm leading-relaxed"
                style={{ color: "var(--stone)", fontFamily: "sans-serif", lineHeight: "1.8" }}>
                {result.lifestyle.dietAdvice}
              </p>
            </div>

            {/* Tips */}
            <div className="grid md:grid-cols-2 gap-4">
              {result.lifestyle.tips.map((tip, i) => (
                <div
                  key={i}
                  className="p-5 rounded-sm card-hover"
                  style={{
                    background: "var(--warm-white)",
                    border: "1px solid var(--sand)",
                  }}
                >
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs mb-3"
                    style={{ background: "var(--blush)", color: "white", fontFamily: "sans-serif" }}
                  >
                    {i + 1}
                  </div>
                  <p className="text-sm leading-relaxed"
                    style={{ color: "var(--stone)", fontFamily: "sans-serif", lineHeight: "1.7" }}>
                    {tip}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div
        className="py-12 px-6 text-center"
        style={{ background: "var(--warm-white)", borderTop: "1px solid var(--sand)" }}
      >
        <p className="text-xs tracking-widest uppercase mb-6"
          style={{ color: "var(--stone)", fontFamily: "sans-serif", opacity: 0.7 }}>
          Recommencer depuis le début
        </p>
        <button
          onClick={onRestart}
          className="btn-outline"
          style={{ fontFamily: "sans-serif" }}
        >
          Nouvelle analyse
        </button>
      </div>
    </div>
  );
}
