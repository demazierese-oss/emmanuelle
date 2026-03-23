"use client";

import { useState } from "react";
import { SkinData } from "@/app/page";

interface QuestionnaireProps {
  onDone: (answers: SkinData["questionnaire"]) => void;
}

const questions = [
  {
    id: "skinType",
    step: 1,
    title: "Mon type de peau",
    subtitle: "Comment décririez-vous votre peau en général ?",
    type: "single",
    options: [
      { value: "dry", label: "Sèche", desc: "Tiraillements, manque de confort", icon: "🌵" },
      { value: "oily", label: "Grasse", desc: "Brillances, pores visibles", icon: "💧" },
      { value: "combination", label: "Mixte", desc: "Zone T grasse, joues normales", icon: "☯️" },
      { value: "normal", label: "Normale", desc: "Équilibrée, peu de problèmes", icon: "✨" },
      { value: "sensitive", label: "Sensible", desc: "Réactivité, rougeurs", icon: "🌸" },
    ],
  },
  {
    id: "concerns",
    step: 2,
    title: "Mes préoccupations",
    subtitle: "Quels sont vos principales problématiques cutanées ? (plusieurs choix possibles)",
    type: "multiple",
    options: [
      { value: "acne", label: "Acné & boutons", desc: "Imperfections, points noirs", icon: "●" },
      { value: "aging", label: "Anti-âge", desc: "Ridules, perte de fermeté", icon: "◌" },
      { value: "dullness", label: "Teint terne", desc: "Manque d'éclat, fatigue", icon: "◎" },
      { value: "dark_spots", label: "Taches brunes", desc: "Hyperpigmentation, inégalités", icon: "◑" },
      { value: "redness", label: "Rougeurs", desc: "Couperose, irritations", icon: "◐" },
      { value: "dryness", label: "Sécheresse intense", desc: "Déshydratation profonde", icon: "○" },
      { value: "pores", label: "Pores dilatés", desc: "Texture irrégulière", icon: "◉" },
      { value: "dark_circles", label: "Cernes & poches", desc: "Fatigue, vieillissement", icon: "◍" },
    ],
  },
  {
    id: "sensitivity",
    step: 3,
    title: "Niveau de sensibilité",
    subtitle: "Comment réagit votre peau aux nouveaux produits ?",
    type: "single",
    options: [
      { value: "very_sensitive", label: "Très réactive", desc: "Rougeurs immédiates fréquentes", icon: "⚡" },
      { value: "sensitive", label: "Sensible", desc: "Parfois des réactions légères", icon: "~" },
      { value: "normal", label: "Normale", desc: "Supporte bien la plupart des produits", icon: "✓" },
      { value: "resilient", label: "Résistante", desc: "Très peu de réactions", icon: "◈" },
    ],
  },
  {
    id: "age",
    step: 4,
    title: "Votre tranche d'âge",
    subtitle: "Pour adapter les formulations et les priorités",
    type: "single",
    options: [
      { value: "teens", label: "15 – 25 ans", desc: "Prévention et équilibre", icon: "✦" },
      { value: "twenties", label: "25 – 35 ans", desc: "Prévention et premiers soins", icon: "✧" },
      { value: "thirties", label: "35 – 45 ans", desc: "Anti-âge préventif", icon: "❋" },
      { value: "forties", label: "45 – 55 ans", desc: "Éclat et fermeté", icon: "❊" },
      { value: "fifties", label: "55 ans et +", desc: "Nutrition et vitalité", icon: "❉" },
    ],
  },
  {
    id: "lifestyle",
    step: 5,
    title: "Mon mode de vie",
    subtitle: "Ces facteurs influencent directement votre peau (plusieurs choix possibles)",
    type: "multiple",
    options: [
      { value: "stress", label: "Stress important", desc: "Travail, vie quotidienne", icon: "⊘" },
      { value: "sleep_deprived", label: "Manque de sommeil", desc: "Moins de 7h / nuit", icon: "◗" },
      { value: "outdoor", label: "Vie au grand air", desc: "Sport, exposition solaire", icon: "◕" },
      { value: "urban", label: "Environnement urbain", desc: "Pollution, air sec", icon: "◔" },
      { value: "healthy_diet", label: "Alimentation saine", desc: "Fruits, légumes, eau", icon: "◑" },
      { value: "smoker", label: "Tabagisme", desc: "Impact sur le teint", icon: "○" },
    ],
  },
  {
    id: "budget",
    step: 6,
    title: "Budget mensuel",
    subtitle: "Pour votre routine de soin complète",
    type: "single",
    options: [
      { value: "budget", label: "Moins de 30€", desc: "L'essentiel efficace", icon: "◌" },
      { value: "mid", label: "30 – 80€", desc: "Qualité / prix optimisé", icon: "◎" },
      { value: "premium", label: "80 – 150€", desc: "Formules premium", icon: "◉" },
      { value: "luxury", label: "150€ et +", desc: "Le meilleur du marché", icon: "✦" },
    ],
  },
];

export default function Questionnaire({ onDone }: QuestionnaireProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});

  const currentQ = questions[currentStep];
  const totalSteps = questions.length;

  const select = (value: string) => {
    if (currentQ.type === "single") {
      setAnswers((prev) => ({ ...prev, [currentQ.id]: value }));
    } else {
      setAnswers((prev) => {
        const current = (prev[currentQ.id] as string[]) || [];
        if (current.includes(value)) {
          return { ...prev, [currentQ.id]: current.filter((v) => v !== value) };
        }
        return { ...prev, [currentQ.id]: [...current, value] };
      });
    }
  };

  const isSelected = (value: string): boolean => {
    const ans = answers[currentQ.id];
    if (!ans) return false;
    if (Array.isArray(ans)) return ans.includes(value);
    return ans === value;
  };

  const canProceed = (): boolean => {
    const ans = answers[currentQ.id];
    if (!ans) return false;
    if (Array.isArray(ans)) return ans.length > 0;
    return true;
  };

  const next = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep((s) => s + 1);
    } else {
      // Done
      onDone({
        skinType: answers.skinType as string,
        concerns: answers.concerns as string[],
        sensitivity: answers.sensitivity as string,
        age: answers.age as string,
        lifestyle: answers.lifestyle as string[],
        budget: answers.budget as string,
      });
    }
  };

  const prev = () => {
    if (currentStep > 0) setCurrentStep((s) => s - 1);
  };

  const progress = ((currentStep + 1) / totalSteps) * 100;

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "var(--cream)" }}
    >
      {/* Progress bar */}
      <div
        className="fixed top-0 left-0 right-0 h-0.5 z-50"
        style={{ background: "var(--sand)" }}
      >
        <div
          className="h-full transition-all duration-500 ease-out"
          style={{
            width: `${progress}%`,
            background: "linear-gradient(90deg, var(--rose), var(--mauve))",
          }}
        />
      </div>

      {/* Header */}
      <div
        className="fixed top-0.5 left-0 right-0 z-40 flex items-center justify-between px-6 py-4 glass"
      >
        <button
          onClick={prev}
          disabled={currentStep === 0}
          className="text-xs tracking-wider uppercase"
          style={{
            color: currentStep === 0 ? "var(--sand)" : "var(--stone)",
            fontFamily: "sans-serif",
            background: "none",
            border: "none",
            cursor: currentStep === 0 ? "default" : "pointer",
          }}
        >
          ← Retour
        </button>

        <div className="flex items-center gap-2">
          {questions.map((_, i) => (
            <div
              key={i}
              className="transition-all duration-300"
              style={{
                width: i === currentStep ? "20px" : "6px",
                height: "6px",
                borderRadius: "3px",
                background:
                  i < currentStep
                    ? "var(--mauve)"
                    : i === currentStep
                    ? "var(--rose)"
                    : "var(--sand)",
              }}
            />
          ))}
        </div>

        <span
          className="text-xs tracking-wider"
          style={{ color: "var(--stone)", fontFamily: "sans-serif" }}
        >
          {currentStep + 1} / {totalSteps}
        </span>
      </div>

      {/* Content */}
      <div
        className="flex-1 flex flex-col items-center justify-center px-6 py-24"
        key={currentStep}
      >
        <div className="w-full max-w-xl fade-in">
          {/* Question header */}
          <div className="text-center mb-10">
            <p
              className="text-xs tracking-widest uppercase mb-3"
              style={{ color: "var(--gold)", fontFamily: "sans-serif" }}
            >
              Question {currentQ.step}
            </p>
            <h2
              className="text-3xl md:text-4xl mb-3"
              style={{ color: "var(--ink)" }}
            >
              {currentQ.title}
            </h2>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "var(--stone)", fontFamily: "sans-serif" }}
            >
              {currentQ.subtitle}
            </p>
          </div>

          {/* Options */}
          <div
            className={`grid gap-3 ${
              currentQ.options.length > 4 ? "grid-cols-2" : "grid-cols-1"
            }`}
          >
            {currentQ.options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => select(opt.value)}
                className="text-left p-4 rounded-sm transition-all duration-200"
                style={{
                  background: isSelected(opt.value)
                    ? "var(--charcoal)"
                    : "var(--warm-white)",
                  border: `1px solid ${
                    isSelected(opt.value) ? "var(--charcoal)" : "var(--sand)"
                  }`,
                  cursor: "pointer",
                  transform: isSelected(opt.value) ? "scale(1.01)" : "scale(1)",
                }}
              >
                <div className="flex items-start gap-3">
                  <span
                    className="text-lg flex-shrink-0 mt-0.5"
                    style={{
                      color: isSelected(opt.value)
                        ? "var(--blush)"
                        : "var(--rose)",
                    }}
                  >
                    {opt.icon}
                  </span>
                  <div>
                    <div
                      className="text-sm font-medium mb-0.5"
                      style={{
                        color: isSelected(opt.value)
                          ? "var(--cream)"
                          : "var(--ink)",
                      }}
                    >
                      {opt.label}
                    </div>
                    <div
                      className="text-xs opacity-70"
                      style={{
                        color: isSelected(opt.value)
                          ? "var(--blush)"
                          : "var(--stone)",
                        fontFamily: "sans-serif",
                      }}
                    >
                      {opt.desc}
                    </div>
                  </div>
                  {isSelected(opt.value) && (
                    <div
                      className="ml-auto flex-shrink-0"
                      style={{ color: "var(--blush)" }}
                    >
                      ✓
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-8 text-center">
            <button
              onClick={next}
              disabled={!canProceed()}
              className="btn-primary"
              style={{
                fontFamily: "sans-serif",
                minWidth: "200px",
                opacity: canProceed() ? 1 : 0.4,
                cursor: canProceed() ? "pointer" : "default",
              }}
            >
              {currentStep === totalSteps - 1 ? "Obtenir mes recommandations" : "Continuer"}
            </button>
            {currentQ.type === "multiple" && (
              <p
                className="text-xs mt-3 opacity-60"
                style={{ color: "var(--stone)", fontFamily: "sans-serif" }}
              >
                Vous pouvez sélectionner plusieurs réponses
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
