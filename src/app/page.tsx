"use client";

import { useState } from "react";
import Landing from "@/components/Landing";
import SkinAnalysis from "@/components/SkinAnalysis";
import Questionnaire from "@/components/Questionnaire";
import Results from "@/components/Results";

export type AppStep = "landing" | "analysis" | "questionnaire" | "results";

export interface SkinData {
  imageBase64?: string;
  questionnaire: {
    skinType?: string;
    concerns?: string[];
    sensitivity?: string;
    age?: string;
    lifestyle?: string[];
    currentRoutine?: string;
    budget?: string;
    goals?: string[];
  };
}

export default function Home() {
  const [step, setStep] = useState<AppStep>("landing");
  const [skinData, setSkinData] = useState<SkinData>({ questionnaire: {} });

  const handleStart = () => setStep("analysis");

  const handleAnalysisDone = (imageBase64?: string) => {
    setSkinData((prev) => ({ ...prev, imageBase64 }));
    setStep("questionnaire");
  };

  const handleQuestionnaireDone = (answers: SkinData["questionnaire"]) => {
    setSkinData((prev) => ({ ...prev, questionnaire: answers }));
    setStep("results");
  };

  const handleRestart = () => {
    setSkinData({ questionnaire: {} });
    setStep("landing");
  };

  return (
    <main>
      {step === "landing" && <Landing onStart={handleStart} />}
      {step === "analysis" && (
        <SkinAnalysis
          onDone={handleAnalysisDone}
          onSkip={() => handleAnalysisDone(undefined)}
        />
      )}
      {step === "questionnaire" && (
        <Questionnaire onDone={handleQuestionnaireDone} />
      )}
      {step === "results" && (
        <Results skinData={skinData} onRestart={handleRestart} />
      )}
    </main>
  );
}
