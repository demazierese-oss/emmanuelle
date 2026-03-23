"use client";

import { useEffect, useRef } from "react";

interface LandingProps {
  onStart: () => void;
}

export default function Landing({ onStart }: LandingProps) {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    setTimeout(() => el.classList.add("fade-in"), 100);
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "var(--cream)" }}>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className="w-6 h-6 rounded-full"
            style={{ background: "linear-gradient(135deg, var(--blush), var(--mauve))" }}
          />
          <span
            className="text-xs tracking-widest uppercase"
            style={{ color: "var(--stone)", fontFamily: "sans-serif" }}
          >
            Maison de Beauté
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          {["Concept", "Méthode", "Ingrédients"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-xs tracking-widest uppercase hover-underline"
              style={{ color: "var(--stone)", fontFamily: "sans-serif" }}
            >
              {item}
            </a>
          ))}
        </nav>
        <button
          onClick={onStart}
          className="btn-primary hidden md:block"
          style={{ fontFamily: "sans-serif" }}
        >
          Commencer
        </button>
      </header>

      {/* Hero */}
      <section
        ref={heroRef}
        className="min-h-screen flex flex-col items-center justify-center text-center px-6 opacity-0"
        style={{ paddingTop: "80px" }}
      >
        {/* Ornamental circle */}
        <div className="relative mb-12">
          <div
            className="w-32 h-32 rounded-full spin-slow"
            style={{
              background: "transparent",
              border: "1px dashed var(--sand)",
            }}
          />
          <div
            className="absolute inset-4 rounded-full"
            style={{
              background: "linear-gradient(135deg, var(--blush) 0%, var(--soft-gold) 100%)",
              opacity: 0.6,
            }}
          />
          <div
            className="absolute inset-0 flex items-center justify-center text-3xl"
          >
            ✦
          </div>
        </div>

        {/* Eyebrow */}
        <p
          className="text-xs tracking-widest uppercase mb-6"
          style={{ color: "var(--gold)", fontFamily: "sans-serif" }}
        >
          Rituel de soin personnalisé
        </p>

        {/* Main title */}
        <h1
          className="text-5xl md:text-7xl font-normal mb-6 leading-tight"
          style={{ color: "var(--ink)", maxWidth: "800px" }}
        >
          Maison de{" "}
          <em className="gradient-text not-italic">Beauté</em>
        </h1>

        <p
          className="text-lg md:text-xl font-normal mb-4 leading-relaxed"
          style={{ color: "var(--stone)", maxWidth: "560px", fontStyle: "italic" }}
        >
          L'art coréen et japonais du soin, réinterprété pour votre peau unique.
        </p>

        <p
          className="text-sm mb-12 leading-relaxed"
          style={{
            color: "var(--stone)",
            maxWidth: "480px",
            fontFamily: "sans-serif",
            opacity: 0.8,
          }}
        >
          Notre IA analyse votre grain de peau et vos ressentis pour vous
          offrir une routine personnalisée avec les meilleurs produits
          sélectionnés sur tous les marchés.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <button
            onClick={onStart}
            className="btn-primary"
            style={{ fontFamily: "sans-serif", minWidth: "200px" }}
          >
            Analyser ma peau
          </button>
          <button
            className="btn-outline"
            style={{ fontFamily: "sans-serif", minWidth: "160px" }}
          >
            En savoir plus
          </button>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 flex items-center gap-8 opacity-60">
          {["Formules clean", "Prix comparés", "IA dermatologique"].map((label) => (
            <div key={label} className="flex items-center gap-2">
              <div
                className="w-1 h-1 rounded-full"
                style={{ background: "var(--rose)" }}
              />
              <span
                className="text-xs tracking-wider"
                style={{ color: "var(--stone)", fontFamily: "sans-serif" }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section
        className="py-24 px-6"
        style={{ background: "var(--warm-white)" }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p
              className="text-xs tracking-widest uppercase mb-4"
              style={{ color: "var(--gold)", fontFamily: "sans-serif" }}
            >
              La méthode
            </p>
            <h2
              className="text-4xl md:text-5xl"
              style={{ color: "var(--ink)" }}
            >
              Votre rituel en{" "}
              <span className="gradient-text">3 étapes</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Analyse cutanée",
                desc: "Votre caméra frontale capture votre peau sous différents angles. Notre IA analyse le grain, la texture, les pores, et la luminosité.",
                icon: "◎",
              },
              {
                step: "02",
                title: "Questionnaire intime",
                desc: "Décrivez vos ressentis : sécheresse, imperfections, sensibilité. Vos habitudes de vie influencent profondément votre peau.",
                icon: "✦",
              },
              {
                step: "03",
                title: "Recommandations",
                desc: "Recevez une routine sur-mesure avec les produits les mieux notés, aux meilleurs prix, issus des retours Reddit et forums beauté.",
                icon: "❋",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="card-hover p-8 rounded-sm"
                style={{
                  background: "var(--cream)",
                  border: "1px solid var(--sand)",
                }}
              >
                <div className="flex items-start justify-between mb-6">
                  <span
                    className="text-4xl"
                    style={{ color: "var(--blush)" }}
                  >
                    {item.icon}
                  </span>
                  <span
                    className="text-xs tracking-widest"
                    style={{ color: "var(--sand)", fontFamily: "sans-serif" }}
                  >
                    {item.step}
                  </span>
                </div>
                <h3
                  className="text-xl mb-3"
                  style={{ color: "var(--ink)" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{
                    color: "var(--stone)",
                    fontFamily: "sans-serif",
                    lineHeight: "1.8",
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Korean routine steps */}
      <section className="py-24 px-6" style={{ background: "var(--cream)" }}>
        <div className="max-w-4xl mx-auto text-center">
          <p
            className="text-xs tracking-widest uppercase mb-4"
            style={{ color: "var(--gold)", fontFamily: "sans-serif" }}
          >
            Inspiré de la K-beauty
          </p>
          <h2
            className="text-4xl md:text-5xl mb-4"
            style={{ color: "var(--ink)" }}
          >
            La routine en <span className="gradient-text">10 étapes</span>
          </h2>
          <p
            className="text-base leading-relaxed mb-16"
            style={{
              color: "var(--stone)",
              fontFamily: "sans-serif",
              maxWidth: "480px",
              margin: "0 auto 64px",
            }}
          >
            Adaptée à votre type de peau, nous sélectionnons les étapes
            essentielles parmi cette méthode ancestrale.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { n: "1", name: "Huile nettoyante", en: "Oil Cleanser" },
              { n: "2", name: "Nettoyant moussant", en: "Foam Cleanser" },
              { n: "3", name: "Exfoliant", en: "Exfoliator" },
              { n: "4", name: "Tonique", en: "Toner" },
              { n: "5", name: "Essence", en: "Essence" },
              { n: "6", name: "Sérum", en: "Ampoule" },
              { n: "7", name: "Masque tissu", en: "Sheet Mask" },
              { n: "8", name: "Contour des yeux", en: "Eye Cream" },
              { n: "9", name: "Hydratant", en: "Moisturizer" },
              { n: "10", name: "Solaire", en: "SPF" },
            ].map((step) => (
              <div
                key={step.n}
                className="p-4 text-center card-hover"
                style={{
                  background: "var(--warm-white)",
                  border: "1px solid var(--sand)",
                  borderRadius: "2px",
                }}
              >
                <div
                  className="text-xs mb-1"
                  style={{ color: "var(--rose)", fontFamily: "sans-serif" }}
                >
                  {step.n}
                </div>
                <div
                  className="text-xs font-medium mb-1"
                  style={{ color: "var(--ink)" }}
                >
                  {step.name}
                </div>
                <div
                  className="text-xs opacity-50"
                  style={{ color: "var(--stone)", fontFamily: "sans-serif" }}
                >
                  {step.en}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA bottom */}
      <section
        className="py-24 px-6 text-center"
        style={{ background: "var(--charcoal)" }}
      >
        <p
          className="text-xs tracking-widest uppercase mb-6 opacity-50"
          style={{ color: "var(--cream)", fontFamily: "sans-serif" }}
        >
          Commencer votre rituel
        </p>
        <h2
          className="text-4xl md:text-5xl mb-6"
          style={{ color: "var(--cream)" }}
        >
          Votre peau mérite
          <br />
          <em className="not-italic" style={{ color: "var(--blush)" }}>
            le meilleur
          </em>
        </h2>
        <p
          className="text-sm mb-10 opacity-60"
          style={{
            color: "var(--cream)",
            fontFamily: "sans-serif",
            maxWidth: "400px",
            margin: "0 auto 40px",
          }}
        >
          Gratuit, sans inscription. Votre analyse personnalisée en
          moins de 3 minutes.
        </p>
        <button
          onClick={onStart}
          className="btn-outline"
          style={{
            color: "var(--cream)",
            borderColor: "var(--cream)",
            fontFamily: "sans-serif",
          }}
        >
          Analyser ma peau maintenant
        </button>
      </section>
    </div>
  );
}
