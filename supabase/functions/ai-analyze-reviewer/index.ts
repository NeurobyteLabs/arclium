import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log("[AI-ANALYZE-REVIEWER] Function invoked");

    if (!LOVABLE_API_KEY) {
      console.error("[AI-ANALYZE-REVIEWER] Missing LOVABLE_API_KEY");
      throw new Error("LOVABLE_API_KEY not configured");
    }

    const { reviewerUrl, platform } = await req.json();
    console.log("[AI-ANALYZE-REVIEWER] Analyzing reviewer", { reviewerUrl, platform });

    // Mock scraping data - in production, you'd use a real scraping service
    const reviewerContent = {
      url: reviewerUrl,
      platform,
      recentReviews: [
        { rating: 5, genre: "Fantasy", review: "Loved the world-building and character development" },
        { rating: 4, genre: "Romance", review: "Sweet story but pacing was slow" },
        { rating: 5, genre: "Fantasy", review: "Best book I read this year" },
      ],
      followerCount: 5000,
      averageReviewLength: 250,
    };

    // Step 1: AI Analysis using Gemini
    console.log("[AI-ANALYZE-REVIEWER] Calling Gemini for analysis");

    const analysisPrompt = `
Analyze this book reviewer's profile and recent reviews to create a comprehensive assessment.

REVIEWER DATA:
${JSON.stringify(reviewerContent)}

Provide a detailed JSON analysis including:
1. writing_style: (detailed/brief/emotional/analytical)
2. preferred_genres: array of primary and secondary genres
3. review_patterns: what makes them give high vs low ratings
4. pet_peeves: array of things they consistently complain about
5. favorite_tropes: array of themes they love
6. response_likelihood: score 0-100 for different book types
7. best_approach: how to reach out to them
8. red_flags: array of concerns or issues
9. estimated_response_time: in days
10. prefers_arcs: boolean - do they prefer ARCs vs finished books

Base this on actual patterns in their reviews, not generic assumptions. 
IMPORTANT: Return ONLY valid JSON without any markdown formatting or backticks.`;

    // Lovable AI Gateway - default model google/gemini-2.5-flash
    const AI_URL = "https://ai.gateway.lovable.dev/v1/chat/completions";

    const analysisResponse = await fetch(AI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${LOVABLE_API_KEY}`,
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: "You are an assistant that produces strictly valid JSON. Do not include markdown." },
          { role: "user", content: analysisPrompt },
        ],
        stream: false,
        response_format: { type: "json_object" },
      }),
    });

    if (!analysisResponse.ok) {
      const errorText = await analysisResponse.text();
      console.error("[AI-ANALYZE-REVIEWER] AI gateway error (analysis):", errorText);
      if (analysisResponse.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limits exceeded, please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (analysisResponse.status === 402) {
        return new Response(JSON.stringify({ error: "Payment required, please add credits to your AI workspace." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      throw new Error(`AI gateway error: ${analysisResponse.status}`);
    }

    const analysisData = await analysisResponse.json();

    let aiAnalysis;
    try {
      const responseText = analysisData.choices?.[0]?.message?.content ?? "";
      const cleanedResponse = responseText.trim();
      aiAnalysis = JSON.parse(cleanedResponse);
    } catch (parseError) {
      console.error("[AI-ANALYZE-REVIEWER] Failed to parse AI response:", parseError);
      // Fallback structure if parsing fails
      aiAnalysis = {
        writing_style: "analytical",
        preferred_genres: ["Fantasy", "Romance"],
        review_patterns: "Values strong world-building and character development",
        pet_peeves: ["slow pacing", "weak character development"],
        favorite_tropes: ["epic fantasy", "slow burn romance"],
        response_likelihood: 75,
        best_approach: "Mention specific elements about world-building",
        red_flags: [],
        estimated_response_time: 3,
        prefers_arcs: true,
      };
    }

    console.log("[AI-ANALYZE-REVIEWER] Analysis complete");

    // Step 2: Generate Actionable Insights
    console.log("[AI-ANALYZE-REVIEWER] Generating actionable insights");

    const insightsPrompt = `
Based on this reviewer analysis, generate 5 specific, actionable insights for an author:
${JSON.stringify(aiAnalysis)}

Return a JSON object with EXACTLY these keys (no markdown formatting):
{
  "do": ["Specific things to mention/include in outreach"],
  "dont": ["Things to avoid"],
  "timing": "Best time to contact them",
  "hook": "What will grab their attention",
  "follow_up": "How/when to follow up if needed"
}

IMPORTANT: Return ONLY valid JSON without any markdown formatting or backticks.`;

    const insightsResponse = await fetch(AI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${LOVABLE_API_KEY}`,
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: "You are an assistant that produces strictly valid JSON. Do not include markdown." },
          { role: "user", content: insightsPrompt },
        ],
        stream: false,
        response_format: { type: "json_object" },
      }),
    });

    if (!insightsResponse.ok) {
      const errorText = await insightsResponse.text();
      console.error("[AI-ANALYZE-REVIEWER] AI gateway insights error:", errorText);
      if (insightsResponse.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limits exceeded, please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (insightsResponse.status === 402) {
        return new Response(JSON.stringify({ error: "Payment required, please add credits to your AI workspace." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      throw new Error(`AI gateway error: ${insightsResponse.status}`);
    }

    const insightsData = await insightsResponse.json();

    let insights;
    try {
      const responseText = insightsData.choices?.[0]?.message?.content ?? "";
      const cleanedResponse = responseText.trim();
      insights = JSON.parse(cleanedResponse);
    } catch (parseError) {
      console.error("[AI-ANALYZE-REVIEWER] Failed to parse insights response:", parseError);
      // Fallback insights if parsing fails
      insights = {
        do: [
          "Mention your book's strong world-building elements",
          "Reference similar fantasy books they've enjoyed",
          "Keep your pitch concise and focused",
        ],
        dont: ["Don't send overly long pitches", "Avoid books with slow pacing", "Don't be generic in your approach"],
        timing: "Mid-week (Tuesday-Thursday) mornings",
        hook: "Lead with unique world-building elements that set your book apart",
        follow_up: "Follow up after 7 days if no response, keep it brief and friendly",
      };
    }

    console.log("[AI-ANALYZE-REVIEWER] Insights generated");

    // Calculate confidence based on data quality
    const confidence = calculateConfidence(reviewerContent);

    const result = {
      analysis: aiAnalysis,
      actionableInsights: insights,
      confidence,
      lastAnalyzed: new Date().toISOString(),
    };

    console.log("[AI-ANALYZE-REVIEWER] Success", { confidence });

    return new Response(JSON.stringify(result), {
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("[AI-ANALYZE-REVIEWER] Error:", error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : "Unknown error",
        details: "Failed to analyze reviewer",
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      },
    );
  }
});

function calculateConfidence(reviewerContent: any): number {
  let score = 50; // Base score

  // More reviews = higher confidence
  if (reviewerContent.recentReviews?.length > 5) score += 20;
  else if (reviewerContent.recentReviews?.length > 2) score += 10;

  // More followers = more reliable data
  if (reviewerContent.followerCount > 10000) score += 15;
  else if (reviewerContent.followerCount > 1000) score += 10;
  else if (reviewerContent.followerCount > 100) score += 5;

  // Longer reviews = more insight
  if (reviewerContent.averageReviewLength > 500) score += 15;
  else if (reviewerContent.averageReviewLength > 200) score += 10;

  return Math.min(score, 95); // Cap at 95%
}
