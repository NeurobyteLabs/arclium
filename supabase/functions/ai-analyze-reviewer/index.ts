import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log("[AI-ANALYZE-REVIEWER] Function invoked");

    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY not configured");
    }

    const { reviewerUrl, platform, bookGenre } = await req.json();
    console.log("[AI-ANALYZE-REVIEWER] Analyzing reviewer", { reviewerUrl, platform, bookGenre });

    console.log("[AI-ANALYZE-REVIEWER] Searching web for reviewer information");
    
    const searchQuery = `${reviewerUrl} book reviews genres preferences what books`;
    const searchResponse = await fetch(
      `https://www.googleapis.com/customsearch/v1?key=${Deno.env.get("GOOGLE_SEARCH_API_KEY")}&cx=${Deno.env.get("GOOGLE_SEARCH_ENGINE_ID")}&q=${encodeURIComponent(searchQuery)}&num=10`
    );

    const searchData = await searchResponse.json();
    const searchResults = searchData.items?.slice(0, 10).map((item: any, idx: number) => ({
      source: `[Source ${idx + 1}]`,
      title: item.title,
      snippet: item.snippet,
      url: item.link,
    })) || [];

    console.log(`[AI-ANALYZE-REVIEWER] Found ${searchResults.length} search results`);

    const analysisPrompt = `Analyze this book reviewer for an author writing ${bookGenre || "General Fiction"}.

WEB RESULTS:
${searchResults.map((r: any) => `${r.source} ${r.title}\n${r.snippet}`).join('\n\n')}

Provide JSON with: primary_genres (list ALL genres found), genre_evidence, writing_style, review_patterns, pet_peeves, favorite_tropes, response_likelihood, best_approach, red_flags, estimated_response_time, prefers_arcs, confidence_score, evidence_summary, genre_match_score (90-100: direct match, 70-89: strong overlap, 50-69: some overlap, 30-49: limited, 0-29: none), genre_match_explanation.

CRITICAL: Search ALL results thoroughly for genre mentions in descriptions, titles, bios. List ALL genres, score match carefully.`;

    const AI_URL = "https://ai.gateway.lovable.dev/v1/chat/completions";

    const analysisResponse = await fetch(AI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${LOVABLE_API_KEY}`,
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-pro",
        messages: [
          { role: "system", content: "You are a research assistant analyzing book reviewers. List ALL genres mentioned in sources." },
          { role: "user", content: analysisPrompt },
        ],
        temperature: 0.4,
      }),
    });

    if (!analysisResponse.ok) {
      if (analysisResponse.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limits exceeded" }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      throw new Error(`AI gateway error: ${analysisResponse.status}`);
    }

    const analysisData = await analysisResponse.json();
    const responseText = analysisData.choices?.[0]?.message?.content ?? "{}";
    const cleanedResponse = responseText.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
    const aiAnalysis = JSON.parse(cleanedResponse);

    console.log("[AI-ANALYZE-REVIEWER] Analysis complete");

    return new Response(
      JSON.stringify({
        success: true,
        analysis: aiAnalysis,
        actionableInsights: { do: [], dont: [] },
        confidence: aiAnalysis.confidence_score || 75,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("[AI-ANALYZE-REVIEWER] Error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
