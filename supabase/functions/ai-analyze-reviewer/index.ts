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
You are generating a personalized outreach strategy for an author contacting this book reviewer.

REVIEWER ANALYSIS WITH EVIDENCE:
${JSON.stringify(aiAnalysis, null, 2)}

SEARCH RESULTS ABOUT THIS REVIEWER:
${searchResults.map((r: any) => `- ${r.snippet}`).join('\n')}

Generate detailed, evidence-based insights. Each point must reference specific evidence from above.

Example of GOOD (specific, evidence-based) vs BAD (generic):
❌ BAD: "Be professional in your outreach"
✅ GOOD: "Emphasize your book's exploration of identity and belonging - they frequently praise books like 'Kim Jiyoung, Born 1982' that tackle social issues"

❌ BAD: "Mention similar books"
✅ GOOD: "Compare your book's narrative style to Sally Rooney's 'Normal People' which they rated as one of their favorite modern classics"

Return JSON:
{
  "do": [
    "Action 1 with specific genre/book/theme reference from evidence",
    "Action 2 citing their documented preferences",
    "Action 3 based on their review patterns",
    "Action 4 referencing their favorite authors/books",
    "Action 5 about their content style/platform behavior",
    "Action 6 about pitch structure based on their communication style",
    "Action 7 about elements they consistently praise"
  ],
  "dont": [
    "Avoid 1 based on documented dislikes with example",
    "Avoid 2 citing their negative review patterns",
    "Avoid 3 based on genres/themes they skip",
    "Avoid 4 about pitch mistakes for their platform",
    "Avoid 5 about timing or approach errors"
  ],
  "timing": "Specific timing recommendation based on their posting schedule, content calendar, or stated preferences (minimum 30 words explaining the reasoning)",
  "hook": "A compelling 40-60 word opening paragraph for your pitch that mentions specific books/themes they love, uses their vocabulary, and creates immediate connection",
  "follow_up": "Detailed 40+ word follow-up strategy explaining when and how to follow up based on their documented communication patterns",
  "pitch_template": "Complete 100+ word pitch template that: 1) Opens with specific hook about their interests 2) Connects your book to their preferences 3) Includes a clear call-to-action. Make it sound natural and personalized."
}

Make every word count. Be specific, not generic.`;

    const insightsResponse = await fetch(AI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${LOVABLE_API_KEY}`,
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-pro",
        messages: [
          { role: "system", content: "You are a literary outreach expert who creates detailed, evidence-based pitch strategies. You provide substantial, specific advice (never brief or generic). Every recommendation must cite concrete evidence." },
          { role: "user", content: insightsPrompt },
        ],
        temperature: 0.6,
        stream: false,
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
      insights = {
        do: [
          "Reference the specific genres documented in their review history",
          "Mention books or authors they've positively reviewed with evidence",
          "Align your pitch with their stated review criteria from search results",
          "Acknowledge their content style and platform preferences",
          "Include specific themes they consistently praise",
          "Structure your pitch based on their communication patterns",
          "Highlight aspects of your book that match their documented interests",
        ],
        dont: [
          "Avoid pitching genres outside their documented preferences with examples",
          "Don't ignore themes or elements they've criticized in reviews",
          "Avoid generic mass-outreach language that doesn't reference their work",
          "Don't pitch at times that conflict with their content schedule",
          "Avoid approaches that don't match their platform communication style",
        ],
        timing: "Research their specific posting schedule and content calendar patterns. Look for when they typically announce new review opportunities or engage with authors. Based on platform norms, mid-week during business hours tends to see better response rates.",
        hook: "I've been following your reviews and noticed your appreciation for [specific genre/theme from their content]. Your review of [specific book they praised] particularly resonated with me because [specific reason]. My book explores similar themes of [relevant themes].",
        follow_up: "If no response within 7-10 days, send a brief follow-up referencing a recent piece of their content (video, post, review) to show continued genuine interest. Keep it friendly and low-pressure, acknowledging they're likely reviewing their current schedule.",
        pitch_template: "Hi [Reviewer Name], I've been following your channel/blog and loved your recent review of [specific book]. Your thoughts on [specific element] were spot-on. I'm reaching out because my book [Title] explores [themes that align with their interests], similar to [books they've praised]. It features [specific elements they value]. I'd love to send you an ARC if you're interested. Let me know if this sounds like something that would fit your reading interests. Best, [Author Name]",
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
