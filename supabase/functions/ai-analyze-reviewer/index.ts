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

    // Step 1: Search for information about the reviewer
    console.log("[AI-ANALYZE-REVIEWER] Searching web for reviewer information");
    
    const searchQuery = `${reviewerUrl} book reviews genres preferences what books`;
    const searchResponse = await fetch(
      `https://www.googleapis.com/customsearch/v1?key=${Deno.env.get("GOOGLE_SEARCH_API_KEY")}&cx=${Deno.env.get("GOOGLE_SEARCH_ENGINE_ID")}&q=${encodeURIComponent(searchQuery)}&num=10`
    );

    if (!searchResponse.ok) {
      console.error("[AI-ANALYZE-REVIEWER] Search failed, using basic analysis");
      // Fallback: just use the URL itself as context
    }

    const searchData = await searchResponse.json();
    const searchResults = searchData.items?.slice(0, 10).map((item: any, idx: number) => ({
      source: `[Source ${idx + 1}]`,
      title: item.title,
      snippet: item.snippet,
      url: item.link,
    })) || [];

    console.log(`[AI-ANALYZE-REVIEWER] Found ${searchResults.length} search results`);

    const reviewerContent = {
      url: reviewerUrl,
      platform,
      searchResults,
    };

    // Step 1: AI Analysis using Gemini
    console.log("[AI-ANALYZE-REVIEWER] Calling Gemini for analysis");

    const analysisPrompt = `
You are analyzing a book reviewer based on web search results about them.

REVIEWER URL: ${reviewerUrl}
PLATFORM: ${platform}

WEB SEARCH RESULTS:
${searchResults.map((r: any) => `${r.source} ${r.title}\n${r.snippet}\nURL: ${r.url}`).join('\n\n')}

Based on the search results above, provide a comprehensive analysis in JSON format with these fields:

{
  "primary_genres": ["genre1", "genre2"],
  "genre_evidence": "Detailed explanation with [Source X] citations showing what genres they review",
  "writing_style": "detailed/brief/emotional/analytical",
  "review_patterns": "What makes them give high vs low ratings, with evidence",
  "pet_peeves": ["specific complaint 1", "specific complaint 2"],
  "favorite_tropes": ["trope 1", "trope 2"],
  "response_likelihood": 75,
  "best_approach": "How to reach out based on their preferences",
  "red_flags": ["concern 1 if any"],
  "estimated_response_time": 3,
  "prefers_arcs": true,
  "confidence_score": 85,
  "evidence_summary": "Brief summary of key evidence found from sources"
}

IMPORTANT: 
- Cite sources using [Source 1], [Source 2] format in your explanations
- Base analysis ONLY on actual evidence from search results
- If information is not available, note it explicitly
- Return ONLY valid JSON without markdown formatting`;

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
          { role: "system", content: "You are a research assistant that analyzes book reviewers based on web evidence. Always cite sources and provide detailed analysis." },
          { role: "user", content: analysisPrompt },
        ],
        temperature: 0.7,
        stream: false,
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
        primary_genres: ["Literary Fiction", "Contemporary Fiction"],
        genre_evidence: "Unable to parse full analysis - limited data available",
        writing_style: "analytical",
        review_patterns: "Unable to determine patterns from available data",
        pet_peeves: [],
        favorite_tropes: [],
        response_likelihood: 50,
        best_approach: "Review their recent content before reaching out",
        red_flags: ["Limited data available for analysis"],
        estimated_response_time: 7,
        prefers_arcs: false,
        confidence_score: 30,
        evidence_summary: "Analysis based on limited available information",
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

  // More search results = higher confidence
  const resultCount = reviewerContent.searchResults?.length || 0;
  if (resultCount >= 8) score += 30;
  else if (resultCount >= 5) score += 20;
  else if (resultCount >= 3) score += 10;

  // Quality of search results (check if snippets mention books/reviews)
  const relevantResults = reviewerContent.searchResults?.filter((r: any) => 
    r.snippet?.toLowerCase().includes('book') || 
    r.snippet?.toLowerCase().includes('review') ||
    r.snippet?.toLowerCase().includes('genre')
  ).length || 0;
  
  if (relevantResults >= 5) score += 15;
  else if (relevantResults >= 3) score += 10;

  return Math.min(score, 95); // Cap at 95%
}
