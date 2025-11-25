import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");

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

    if (!GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY not configured");
    }

    const { reviewerUrl, platform, bookGenre } = await req.json();
    console.log("[AI-ANALYZE-REVIEWER] Analyzing reviewer", { reviewerUrl, platform, bookGenre });

    console.log("[AI-ANALYZE-REVIEWER] Searching web for reviewer information");
    
    const searchQuery = `${reviewerUrl} book reviews genres preferences what books`;
    const searchResponse = await fetch(
      `https://www.googleapis.com/customsearch/v1?key=${Deno.env.get("GOOGLE_SEARCH_API_KEY")}&cx=${Deno.env.get("GOOGLE_SEARCH_ENGINE_ID")}&q=${encodeURIComponent(searchQuery)}&num=10`
    );

    const searchData = await searchResponse.json();
    const searchResults = searchData.items?.slice(0, 10).map((item: any) => ({
      title: item.title,
      snippet: item.snippet,
      url: item.link,
    })) || [];

    console.log(`[AI-ANALYZE-REVIEWER] Found ${searchResults.length} search results`);

    const analysisPrompt = `Analyze this book reviewer for an author writing ${bookGenre || "General Fiction"}.

WEB RESULTS:
${searchResults.map((r: any) => `"${r.title}"\n${r.snippet}\nURL: ${r.url}`).join('\n\n')}

Provide JSON with:
- primary_genres (list ALL genres found)
- genre_evidence
- writing_style (MUST be exactly one concise sentence summarizing their style)
- review_patterns
- pet_peeves
- favorite_tropes
- response_likelihood (calculate as a percentage 0-100% based on their recent online activity frequency and engagement patterns from the sources)
- best_approach
- red_flags
- estimated_response_time (e.g., "1-3 days", "1 week", "2-4 weeks" - base this on their recent posting/activity frequency from the sources)
- prefers_arcs (boolean)
- confidence_score
- evidence_summary
- genre_match_score (90-100: direct match, 70-89: strong overlap, 50-69: some overlap, 30-49: limited, 0-29: none)
- genre_match_explanation

CRITICAL: Search ALL results thoroughly for genre mentions in descriptions, titles, bios. List ALL genres, score match carefully. Base estimated_response_time and response_likelihood on actual recent activity patterns found in the sources. Cite sources using their actual titles in quotes.`;

    const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${GEMINI_API_KEY}`;

    const analysisResponse = await fetch(GEMINI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `You are a research assistant analyzing book reviewers. List ALL genres mentioned in sources. Always cite sources using their actual titles.\n\n${analysisPrompt}`
          }]
        }],
        generationConfig: {
          temperature: 0.4,
          responseMimeType: "application/json"
        }
      }),
    });

    if (!analysisResponse.ok) {
      const errorText = await analysisResponse.text();
      console.error("[AI-ANALYZE-REVIEWER] Gemini API error:", errorText);
      if (analysisResponse.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limits exceeded" }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      throw new Error(`Gemini API error: ${analysisResponse.status}`);
    }

    const analysisData = await analysisResponse.json();
    const responseText = analysisData.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";
    const cleanedResponse = responseText.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
    const aiAnalysis = JSON.parse(cleanedResponse);

    console.log("[AI-ANALYZE-REVIEWER] Generating actionable insights");

    // Generate actionable insights
    const insightsPrompt = `Based on this reviewer analysis, create specific, actionable outreach advice for the author.

REVIEWER ANALYSIS:
${JSON.stringify(aiAnalysis, null, 2)}

ORIGINAL SOURCES:
${searchResults.map((r: any) => `"${r.title}"\n${r.snippet}`).join('\n\n')}

Generate JSON with:
- hook: A personalized opening line for the pitch email (reference specific reviewer content)
- do: Array of 8 specific actions to take (cite specific sources by title)
- dont: Array of 6 specific things to avoid (cite specific sources by title)

Each do/dont item must cite at least one source by its actual title. Be specific and reference actual content from the sources.`;

    const insightsResponse = await fetch(GEMINI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `You are an expert literary outreach consultant. Create highly personalized, data-driven advice. Always cite sources by their actual titles.\n\n${insightsPrompt}`
          }]
        }],
        generationConfig: {
          temperature: 0.8,
          responseMimeType: "application/json"
        }
      }),
    });

    if (!insightsResponse.ok) {
      const errorText = await insightsResponse.text();
      console.error("[AI-ANALYZE-REVIEWER] Gemini insights error:", errorText);
      throw new Error(`Insights generation error: ${insightsResponse.status}`);
    }

    const insightsData = await insightsResponse.json();
    const insightsText = insightsData.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";
    const cleanedInsights = insightsText.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
    const actionableInsights = JSON.parse(cleanedInsights);

    console.log("[AI-ANALYZE-REVIEWER] Analysis complete");

    return new Response(
      JSON.stringify({
        success: true,
        analysis: aiAnalysis,
        actionableInsights: actionableInsights,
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
