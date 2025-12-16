import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");
const GOOGLE_SEARCH_API_KEY = Deno.env.get("GOOGLE_SEARCH_API_KEY");
const GOOGLE_SEARCH_ENGINE_ID = Deno.env.get("GOOGLE_SEARCH_ENGINE_ID");

const allowedOrigins = [
  "https://58b08afa-2a08-4382-975a-fc7806bfc15a.lovableproject.com",
  "http://localhost:5173",
  "http://localhost:3000",
];

const getCorsHeaders = (origin: string) => ({
  "Access-Control-Allow-Origin": allowedOrigins.includes(origin) ? origin : allowedOrigins[0],
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
});

// Helper to clean handles from URLs
const extractIdentity = (url: string, platform: string) => {
  try {
    const urlObj = new URL(url);
    const pathSegments = urlObj.pathname.split("/").filter(Boolean);

    // Handle specific platform URL structures
    if (url.includes("youtube.com") || url.includes("youtu.be")) {
      // defined handle like youtube.com/@User
      const handle = pathSegments.find((s) => s.startsWith("@"));
      if (handle) return handle;
      // channel ID or custom name
      return pathSegments[pathSegments.length - 1];
    }

    // For Instagram/TikTok/X, usually the last segment
    return pathSegments[pathSegments.length - 1] || "";
  } catch (e) {
    return "";
  }
};

serve(async (req) => {
  const origin = req.headers.get("origin") || "";
  const corsHeaders = getCorsHeaders(origin);

  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log("[AI-ANALYZE-REVIEWER] Function invoked");

    if (!GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY not configured");
    }

    const { reviewerUrl, platform, bookGenre } = await req.json();
    const identity = extractIdentity(reviewerUrl, platform);

    console.log("[AI-ANALYZE-REVIEWER] Analyzing:", { identity, platform, bookGenre });

    // ------------------------------------------------------------------
    // STRATEGY 1: Smart Search Queries
    // Instead of searching the URL, we search for the content the reviewer creates.
    // This exposes video titles (e.g. "Best Fantasy Books 2024") in the search snippets.
    // ------------------------------------------------------------------

    let queries = [];

    if (platform?.toLowerCase().includes("youtube")) {
      // Query 1: Find their "Best of" or "Favorites" to nail down genre
      queries.push(`${identity} youtube "best books" "favorite books" "tier list"`);
      // Query 2: Find their review policy or specific reviews
      queries.push(`${identity} youtube "book review" "reading wrap up" genre preference`);
    } else if (platform?.toLowerCase().includes("tiktok")) {
      queries.push(`${identity} booktok "favorite books" "5 star reads"`);
      queries.push(`${identity} booktok "review policy" genres`);
    } else {
      // Fallback for blogs/general
      queries.push(`site:${reviewerUrl} "review policy" OR "about"`);
      queries.push(`${reviewerUrl} "favorite books" OR "best books"`);
    }

    // Run searches in parallel to gather rich context
    console.log("[AI-ANALYZE-REVIEWER] Executing smart searches...");

    const searchPromises = queries.map((q) =>
      fetch(
        `https://www.googleapis.com/customsearch/v1?key=${GOOGLE_SEARCH_API_KEY}&cx=${GOOGLE_SEARCH_ENGINE_ID}&q=${encodeURIComponent(q)}&num=5`,
      ).then((res) => res.json()),
    );

    const resultsRaw = await Promise.all(searchPromises);

    // Flatten and deduplicate results
    const allItems = resultsRaw.flatMap((data) => data.items || []);
    const uniqueResults = Array.from(new Map(allItems.map((item) => [item.link, item])).values()).slice(0, 15);

    console.log(`[AI-ANALYZE-REVIEWER] Found ${uniqueResults.length} relevant content pieces`);

    // ------------------------------------------------------------------
    // STRATEGY 2: Context-Rich Prompting
    // We explicitly tell Gemini to look at TITLES (Video titles) to infer genre.
    // ------------------------------------------------------------------

    const analysisPrompt = `Analyze this book reviewer (Identity: ${identity}) for an author writing ${bookGenre || "General Fiction"}.
    
    KEY INSTRUCTION: You are looking at search results for a content creator. 
    - Look at the TITLES of the search results (e.g., "Top 10 Fantasy Books", "Reading Wrap Up").
    - Use these titles to infer their preferred genres. 
    - If they have a "DNR" (Did Not Finish) or "Anti-TBR" video, use that for 'Red Flags' or 'Pet Peeves'.
    - Analyze posting FREQUENCY and RECENCY from the search results to determine activity level.

    WEB SEARCH DATA:
    ${uniqueResults.map((r: any) => `TITLE: "${r.title}"\nSNIPPET: ${r.snippet}\nURL: ${r.url}`).join("\n\n")}

    Provide JSON with:
    - primary_genres (List specific sub-genres found in titles, e.g., "Dark Romantasy" instead of just "Romance")
    - genre_evidence (Quote the specific video/post title that proves this genre interest)
    - writing_style (Describe their reviewing vibe: e.g., "Chaotic vlogging", "Deep analytical essays", "Ranting/Humorous")
    - review_patterns (Do they do single reviews, monthly wrap-ups, or tier lists?)
    - recent_activity (Describe their recent posting pattern: e.g., "Posted 3 reviews in last 2 weeks", "Last video 6 months ago", "Active daily")
    - posting_frequency (e.g., "Weekly", "Monthly", "Sporadic", "Inactive")
    - pet_peeves (Infer from "Worst books" or "Disappointing" lists)
    - favorite_tropes
    - response_likelihood (0-100%. Infer from 'Review Policy' pages or activity level)
    - best_approach (How should the author pitch? DM? Email? Form?)
    - red_flags (e.g., "Closed to requests", "Hates [Genre]")
    - estimated_response_time (Infer from posting frequency)
    - prefers_arcs (boolean)
    - confidence_score (0-100)
    - evidence_summary (A quick summary of why you believe this profile matches or misses)
    - genre_match_score (0-100)
    - genre_match_explanation (Be blunt. If they only read Thrillers and the author writes Romance, say "Mismatch".)

    CRITICAL: If the user reads broadly, list "Multi-Genre". If you cannot find specific content, admit "Insufficient Data" rather than hallucinating.`;

    // Using gemini-2.5-pro with the user's Gemini API key
    const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${GEMINI_API_KEY}`;

    const analysisResponse = await fetch(GEMINI_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: analysisPrompt }] }],
        generationConfig: {
          temperature: 0.3, // Lower temperature for more factual extraction
          responseMimeType: "application/json",
        },
      }),
    });

    if (!analysisResponse.ok) {
      const errorText = await analysisResponse.text();
      console.error("[AI-ANALYZE-REVIEWER] Gemini API error:", errorText);
      throw new Error(`Gemini API error: ${analysisResponse.status}`);
    }

    const analysisData = await analysisResponse.json();
    const responseText = analysisData.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";
    const cleanedResponse = responseText
      .replace(/```json\s*/g, "")
      .replace(/```\s*/g, "")
      .trim();
    const aiAnalysis = JSON.parse(cleanedResponse);

    // ------------------------------------------------------------------
    // STRATEGY 3: Data-Driven Action Plan
    // ------------------------------------------------------------------

    const insightsPrompt = `Create an outreach strategy for this reviewer based on the analysis below.
    
    REVIEWER PROFILE:
    ${JSON.stringify(aiAnalysis, null, 2)}
    
    AUTHOR GENRE: ${bookGenre}

    CRITICAL INSTRUCTIONS FOR DO'S AND DONT'S:
    - Every recommendation MUST cite a SPECIFIC data point from the analysis (video title, genre evidence, activity pattern, etc.)
    - Reference actual content the reviewer has created (e.g., "Mention their 'Top 5 Dark Fantasy' video from March")
    - Use their posting frequency data (e.g., "They post weekly, so expect response within 1-2 weeks")
    - Reference their genre preferences explicitly (e.g., "They focus on ${aiAnalysis.primary_genres?.join(', ')}")
    - If activity is low, warn about it specifically (e.g., "Last post was 6 months ago - may not be active")

    Generate JSON with:
    - hook: A highly specific email subject line that references ONE specific video/post title found in genre_evidence or review_patterns (e.g., "Loved your 'Top 10 Fantasy Books of 2024' video...").
    - do: Array of 6-8 specific actions that each cite actual data (e.g., "Watch their [specific video title] to understand their taste," "Mention they posted [X] times in [timeframe] showing active engagement").
    - dont: Array of 5-6 specific warnings based on their red_flags, pet_peeves, or activity data (e.g., "Avoid mentioning romance if they stated 'not into romance' in [specific post]").

    Every item must be actionable and reference real evidence from the profile analysis.`;

    const insightsResponse = await fetch(GEMINI_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: insightsPrompt }] }],
        generationConfig: {
          temperature: 0.7,
          responseMimeType: "application/json",
        },
      }),
    });

    if (!insightsResponse.ok) {
      throw new Error(`Insights generation error: ${insightsResponse.status}`);
    }

    const insightsData = await insightsResponse.json();
    const insightsText = insightsData.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";
    const cleanedInsights = insightsText
      .replace(/```json\s*/g, "")
      .replace(/```\s*/g, "")
      .trim();
    const actionableInsights = JSON.parse(cleanedInsights);

    return new Response(
      JSON.stringify({
        success: true,
        analysis: aiAnalysis,
        actionableInsights: actionableInsights,
        confidence: aiAnalysis.confidence_score,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  } catch (error) {
    console.error("[AI-ANALYZE-REVIEWER] Error:", error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Error" }), {
      status: 500,
      headers: { ...getCorsHeaders(req.headers.get("origin") || ""), "Content-Type": "application/json" },
    });
  }
});
