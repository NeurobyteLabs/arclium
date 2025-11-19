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

    const { reviewerUrl, platform, bookGenre } = await req.json();
    console.log("[AI-ANALYZE-REVIEWER] Analyzing reviewer", { reviewerUrl, platform, bookGenre });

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

    // Attempt to collect first‑party evidence from the YouTube profile when applicable
    let youtubeEvidence: any = null;
    if ((platform || "").toLowerCase() === "youtube") {
      try {
        youtubeEvidence = await collectYouTubeEvidence(reviewerUrl);
        if (youtubeEvidence) {
          (reviewerContent as any).youtube = youtubeEvidence;
        }
      } catch (e) {
        console.warn("[AI-ANALYZE-REVIEWER] YouTube evidence collection failed", e);
      }
    }

    // Step 1: AI Analysis using Gemini
    console.log("[AI-ANALYZE-REVIEWER] Calling Gemini for analysis");

    const analysisPrompt = `
You are analyzing a book reviewer based on web search results about them.

REVIEWER URL: ${reviewerUrl}
PLATFORM: ${platform}
AUTHOR'S BOOK GENRE: ${bookGenre || "General Fiction"}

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
  "evidence_summary": "Brief summary of key evidence found from sources",
  "genre_match_score": 85,
  "genre_match_explanation": "Detailed explanation of how well the reviewer's genres match the author's book genre with evidence"
}

IMPORTANT: 
- Cite sources using [Source 1], [Source 2] format in your explanations
- Base analysis ONLY on actual evidence from search results
- If information is not available, note it explicitly
- CRITICAL: Calculate genre_match_score (0-100) by comparing reviewer's primary_genres to author's "${bookGenre || "General Fiction"}". Score 80-100 for strong match, 50-79 for moderate overlap, 0-49 for poor match
- Provide genre_match_explanation explaining the compatibility with specific evidence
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
        temperature: 0.4,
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
      const cleanedResponse = sanitizeJsonForParse(responseText);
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
You are generating a personalized outreach strategy for an author contacting this book reviewer. First-party profile evidence must be prioritized over web search.

REVIEWER ANALYSIS WITH EVIDENCE:
${JSON.stringify(aiAnalysis, null, 2)}

AUTHOR'S BOOK GENRE: ${bookGenre || "General Fiction"}

YOUTUBE PROFILE EVIDENCE (if available):
${youtubeEvidence ? `ABOUT:\n${youtubeEvidence.about || 'N/A'}\n\nLATEST VIDEOS:\n${youtubeEvidence.latest_videos.map((v:any, i:number) => `[Video ${i+1}: ${v.title}]\nURL: ${v.url}\nPublished: ${v.published}`).join('\n\n')}` : 'No direct profile evidence available.'}

WEB SEARCH RESULTS:
${searchResults.map((r: any) => `- ${r.snippet} (${r.url})`).join('\n')}

Rules:
- Every Do/Don't item must reference at least one [Video n: Title] or [About] or [Source X]
- Avoid generic phrasing; tie each point to specific books, themes, or patterns observed
- Produce EXACTLY 8 items for "do" and EXACTLY 6 items for "dont"
- If evidence is insufficient for a point, write a precise "insufficient evidence" note instead of guessing
- CRITICAL: If the reviewer's primary genres do not match the author's book genre "${bookGenre || "General Fiction"}", include clear warnings in the "dont" section about the genre mismatch

Return JSON:
{
  "do": [
    "8 highly specific actions with citations like [Video 2: Title] or [Source 3]",
    "..."
  ],
  "dont": [
    "6 specific pitfalls to avoid with citations",
    "..."
  ],
  "timing": "50+ words. Specific recommendation based on their posting cadence or observed upload times, with at least one citation.",
  "hook": "40-60 word opening that references specific videos/books/themes they praised, using their vocabulary and at least one citation.",
  "follow_up": "40+ words explaining when/how to follow up based on documented patterns, with at least one citation.",
  "pitch_template": "120+ words. Natural, personalized, connects your book to their preferences, includes a clear CTA, and weaves in at least two citations."
}

IMPORTANT: Return ONLY valid JSON (no markdown, no backticks).`;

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
        temperature: 0.4,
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
      const cleanedResponse = sanitizeJsonForParse(responseText);
      insights = JSON.parse(cleanedResponse);
    } catch (parseError) {
      console.error("[AI-ANALYZE-REVIEWER] Failed to parse insights response:", parseError);
      insights = {
        do: [
          "Use their recent uploads as anchors: reference specific videos by title [insufficient evidence]",
          "Mirror their favored themes explicitly with citations [insufficient evidence]",
          "Align pitch structure with their content cadence [insufficient evidence]",
          "Name authors/books they praised when drawing comparisons [insufficient evidence]",
          "Reference their platform format and engagement style [insufficient evidence]",
          "Lead with the element they consistently spotlight [insufficient evidence]",
          "Highlight matching tropes clearly [insufficient evidence]",
          "State how your ARC timeline fits their schedule [insufficient evidence]",
        ],
        dont: [
          "Avoid genres they rarely cover [insufficient evidence]",
          "Don't ignore elements they've criticized [insufficient evidence]",
          "Avoid mass-outreach tone; personalize with references [insufficient evidence]",
          "Don't pitch during their typical offline periods [insufficient evidence]",
          "Avoid long, unfocused pitches [insufficient evidence]",
          "Don't omit content warnings if they value them [insufficient evidence]",
        ],
        timing: "Research upload cadence and post when they usually publish or engage [insufficient evidence].",
        hook: "Acknowledge a specific video/book they praised and bridge to your book [insufficient evidence].",
        follow_up: "Follow up after one full posting cycle, referencing a new piece of content [insufficient evidence].",
        pitch_template: "Hi [Reviewer Name], your video on [Video Title] resonated with me—especially your point on [specific element]. My book [Title] explores [matching themes/tropes], similar to what you highlighted. If you'd be open to an ARC, I can provide [format/timeline]. Thanks for considering it—happy to tailor details to your preferences.",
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

function sanitizeJsonForParse(text: string): string {
  let t = (text || '').trim();
  // Strip code fences
  if (t.startsWith('```')) {
    t = t.replace(/^```[a-zA-Z]*\n?/, '').replace(/```$/, '').trim();
  }
  // Remove leading "json" token if present
  if (t.toLowerCase().startsWith('json')) {
    t = t.slice(4).trim();
  }
  // Keep only first {...} block if extra text around
  const first = t.indexOf('{');
  const last = t.lastIndexOf('}');
  if (first !== -1 && last !== -1) {
    t = t.slice(first, last + 1);
  }
  return t;
}

async function collectYouTubeEvidence(reviewerUrl: string): Promise<any | null> {
  try {
    const channelId = await extractChannelIdFromUrl(reviewerUrl);
    if (!channelId) return null;

    const rssXml = await fetchYouTubeRss(channelId);
    const latest_videos = parseYouTubeRss(rssXml).slice(0, 8);

    // Best-effort About extraction from profile HTML
    let about: string | undefined;
    try {
      const htmlResp = await fetch(reviewerUrl);
      if (htmlResp.ok) {
        const html = await htmlResp.text();
        const aboutMatch = html.match(/"description"\s*:\s*"([\s\S]*?)"/);
        if (aboutMatch) {
          about = aboutMatch[1].replace(/\\n/g, ' ').replace(/\\"/g, '"');
        }
      }
    } catch (_) { /* ignore */ }

    return { channel_id: channelId, about, latest_videos };
  } catch (e) {
    console.warn('[AI-ANALYZE-REVIEWER] collectYouTubeEvidence error', e);
    return null;
  }
}

async function extractChannelIdFromUrl(url: string): Promise<string | null> {
  // Direct /channel/UC... form
  const direct = url.match(/\/channel\/(UC[0-9A-Za-z_-]{22})/);
  if (direct) return direct[1];

  // Fallback: fetch HTML and search for channelId
  try {
    const resp = await fetch(url);
    if (!resp.ok) return null;
    const html = await resp.text();
    const m = html.match(/"channelId"\s*:\s*"(UC[0-9A-Za-z_-]{22})"/);
    return m ? m[1] : null;
  } catch (_) {
    return null;
  }
}

async function fetchYouTubeRss(channelId: string): Promise<string> {
  const rssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
  const resp = await fetch(rssUrl);
  if (!resp.ok) return '';
  return await resp.text();
}

function parseYouTubeRss(xml: string): Array<{ title: string; url: string; published: string }> {
  const out: Array<{ title: string; url: string; published: string }> = [];
  if (!xml) return out;
  const entryRe = /<entry>([\s\S]*?)<\/entry>/g;
  let match: RegExpExecArray | null;
  while ((match = entryRe.exec(xml))) {
    const entry = match[1];
    const t = (entry.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '';
    const link = (entry.match(/<link[^>]+href=\"([^\"]+)\"/) || [])[1] || '';
    const published = (entry.match(/<published>([^<]+)<\/published>/) || [])[1] || '';
    out.push({ title: t, url: link, published });
  }
  return out;
}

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

  // Bonus for having first-party profile evidence
  if (reviewerContent.youtube?.latest_videos?.length) score += 10;

  return Math.min(score, 95); // Cap at 95%
}
