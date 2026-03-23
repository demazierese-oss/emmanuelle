import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { imageBase64, questionnaire } = body;

    const {
      skinType,
      concerns = [],
      sensitivity,
      age,
      lifestyle = [],
      budget,
    } = questionnaire;

    const skinTypeLabels: Record<string, string> = {
      dry: "sèche",
      oily: "grasse",
      combination: "mixte",
      normal: "normale",
      sensitive: "sensible",
    };

    const concernLabels: Record<string, string> = {
      acne: "acné et boutons",
      aging: "anti-âge",
      dullness: "teint terne",
      dark_spots: "taches brunes et hyperpigmentation",
      redness: "rougeurs et couperose",
      dryness: "sécheresse intense",
      pores: "pores dilatés",
      dark_circles: "cernes et poches",
    };

    const sensitivityLabels: Record<string, string> = {
      very_sensitive: "très réactive",
      sensitive: "sensible",
      normal: "normale",
      resilient: "résistante",
    };

    const ageLabels: Record<string, string> = {
      teens: "15-25 ans",
      twenties: "25-35 ans",
      thirties: "35-45 ans",
      forties: "45-55 ans",
      fifties: "55 ans et plus",
    };

    const budgetLabels: Record<string, string> = {
      budget: "moins de 30€/mois",
      mid: "30-80€/mois",
      premium: "80-150€/mois",
      luxury: "150€+ /mois",
    };

    const systemPrompt = `Tu es une experte en skincare et beauté coréenne, japonaise et internationale, avec une connaissance approfondie des ingrédients actifs, des routines K-beauty et J-beauty, et des marchés beauté mondiaux (SEPHORA, Yesstyle, Stylevana, Amazon, Lookfantastic, etc.).

Tu fournis des recommandations personnalisées, scientifiquement fondées, inspirées des meilleures pratiques coréennes et japonaises. Tu connais les avis Reddit (r/SkincareAddiction, r/AsianBeauty, r/FrenchSkincare), les forums Doctissimo beauté, et les plateformes d'avis comme Incidecoder, Cosdna et Beautypedia.

Tu réponds toujours en français, avec un ton élégant, bienveillant et inspirant - comme une amie experte qui partage ses secrets de beauté. Tu utilises une DA premium, slow life, inspirée des codes coréens et japonais.

Tu dois TOUJOURS répondre avec un JSON valide selon le schéma suivant, sans aucun texte avant ou après :
{
  "skinAnalysis": {
    "summary": "string - analyse poétique et précise de la peau",
    "skinProfile": "string - profil cutané en 2-3 mots",
    "mainNeeds": ["string - 3 besoins principaux"],
    "ingredientsToFavor": ["string - 5 ingrédients actifs recommandés avec brève explication"],
    "ingredientsToAvoid": ["string - 3 ingrédients à éviter avec raison"]
  },
  "routine": [
    {
      "step": number,
      "name": "string - nom de l'étape",
      "category": "string - categorie K-beauty",
      "frequency": "string - matin/soir/hebdomadaire",
      "importance": "essentiel | recommandé | bonus",
      "tip": "string - conseil d'application court"
    }
  ],
  "products": [
    {
      "step": number,
      "product": "string - nom complet du produit",
      "brand": "string - marque",
      "origin": "string - Corée/Japon/France/USA etc.",
      "price": "string - prix indicatif",
      "whereToBuy": ["string - site avec lien approximatif et prix"],
      "keyIngredients": ["string - 3 ingrédients clés"],
      "whyRecommended": "string - pourquoi ce produit pour ce profil",
      "communityRating": "string - avis communauté Reddit/forums",
      "budgetAlternative": "string - alternative moins chère si budget serré",
      "rating": number
    }
  ],
  "lifestyle": {
    "tips": ["string - 4 conseils de mode de vie pour la peau"],
    "dietAdvice": "string - conseil nutritionnel",
    "ritualMoment": "string - description poétique du rituel de soin"
  }
}`;

    const userContent: Anthropic.MessageParam["content"] = [];

    if (imageBase64) {
      userContent.push({
        type: "image",
        source: {
          type: "base64",
          media_type: "image/jpeg",
          data: imageBase64,
        },
      });
    }

    userContent.push({
      type: "text",
      text: `Analyse cette demande de soin personnalisé et génère des recommandations détaillées.

PROFIL DE LA PERSONNE :
- Type de peau : ${skinTypeLabels[skinType] || skinType || "non spécifié"}
- Préoccupations principales : ${concerns.map((c: string) => concernLabels[c] || c).join(", ") || "aucune spécifiée"}
- Sensibilité cutanée : ${sensitivityLabels[sensitivity] || sensitivity || "normale"}
- Tranche d'âge : ${ageLabels[age] || age || "non spécifiée"}
- Mode de vie : ${lifestyle.length > 0 ? lifestyle.join(", ") : "non spécifié"}
- Budget mensuel : ${budgetLabels[budget] || budget || "non spécifié"}
${imageBase64 ? "\nJ'ai également fourni une photo de ma peau pour analyse visuelle." : ""}

Génère une routine de soin complète inspirée de la K-beauty en 10 étapes (adaptée à ce profil), avec des produits réels disponibles sur le marché international et français, aux meilleurs rapports qualité-prix.

Pour chaque produit, indique au moins 2-3 sites où l'acheter avec les prix comparés (Sephora, YesStyle, Amazon FR, Lookfantastic, Stylevana, Nocibé, etc.).

Inclus des produits de différentes gammes de prix (drugstore coréen, mid-range, prestige) selon le budget indiqué.

Réponds UNIQUEMENT avec le JSON demandé, sans markdown ni texte supplémentaire.`,
    });

    const response = await client.messages.create({
      model: "claude-opus-4-6",
      max_tokens: 4096,
      system: systemPrompt,
      messages: [
        {
          role: "user",
          content: userContent,
        },
      ],
    });

    const textContent = response.content.find((b) => b.type === "text");
    if (!textContent || textContent.type !== "text") {
      throw new Error("No text response from Claude");
    }

    let parsed;
    try {
      // Clean potential markdown code blocks
      const cleaned = textContent.text
        .replace(/^```json\n?/, "")
        .replace(/\n?```$/, "")
        .trim();
      parsed = JSON.parse(cleaned);
    } catch {
      throw new Error("Failed to parse Claude response as JSON");
    }

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json(
      { error: "Erreur lors de l'analyse. Veuillez réessayer." },
      { status: 500 }
    );
  }
}
