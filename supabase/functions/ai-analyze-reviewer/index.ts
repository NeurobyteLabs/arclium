import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY');

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log('[AI-ANALYZE-REVIEWER] Function invoked');

    if (!OPENAI_API_KEY) {
      console.error('[AI-ANALYZE-REVIEWER] Missing OPENAI_API_KEY');
      throw new Error('OPENAI_API_KEY not configured');
    }

    const { reviewerUrl, platform } = await req.json();
    console.log('[AI-ANALYZE-REVIEWER] Analyzing reviewer', { reviewerUrl, platform });

    // Mock scraping data - in production, you'd use a real scraping service
    const reviewerContent = {
      url: reviewerUrl,
      platform,
      recentReviews: [
        { rating: 5, genre: 'Fantasy', review: 'Loved the world-building and character development' },
        { rating: 4, genre: 'Romance', review: 'Sweet story but pacing was slow' },
        { rating: 5, genre: 'Fantasy', review: 'Best book I read this year' }
      ],
      followerCount: 5000,
      averageReviewLength: 250
    };

    // Step 1: AI Analysis
    console.log('[AI-ANALYZE-REVIEWER] Calling OpenAI for analysis');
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

Base this on actual patterns in their reviews, not generic assumptions. Return valid JSON only.`;

    const analysisResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-5-mini-2025-08-07',
        messages: [
          { 
            role: 'system', 
            content: 'You are an expert at analyzing book reviewer patterns and predicting their behavior based on their historical reviews. Always return valid JSON.'
          },
          { role: 'user', content: analysisPrompt }
        ],
        response_format: { type: "json_object" },
        max_completion_tokens: 1500
      })
    });

    if (!analysisResponse.ok) {
      const errorText = await analysisResponse.text();
      console.error('[AI-ANALYZE-REVIEWER] OpenAI error:', errorText);
      throw new Error(`OpenAI API error: ${analysisResponse.status}`);
    }

    const analysisData = await analysisResponse.json();
    const aiAnalysis = JSON.parse(analysisData.choices[0].message.content);
    console.log('[AI-ANALYZE-REVIEWER] Analysis complete');

    // Step 2: Generate Actionable Insights
    console.log('[AI-ANALYZE-REVIEWER] Generating actionable insights');
    const insightsPrompt = `
Based on this reviewer analysis, generate 5 specific, actionable insights for an author:
${JSON.stringify(aiAnalysis)}

Format as a JSON object with these keys:
{
  "do": ["Specific things to mention/include in outreach"],
  "dont": ["Things to avoid"],
  "timing": "Best time to contact them",
  "hook": "What will grab their attention",
  "follow_up": "How/when to follow up if needed"
}`;

    const insightsResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-5-mini-2025-08-07',
        messages: [{ role: 'user', content: insightsPrompt }],
        response_format: { type: "json_object" },
        max_completion_tokens: 500
      })
    });

    if (!insightsResponse.ok) {
      const errorText = await insightsResponse.text();
      console.error('[AI-ANALYZE-REVIEWER] OpenAI insights error:', errorText);
      throw new Error(`OpenAI API error: ${insightsResponse.status}`);
    }

    const insightsData = await insightsResponse.json();
    const insights = JSON.parse(insightsData.choices[0].message.content);
    console.log('[AI-ANALYZE-REVIEWER] Insights generated');

    // Calculate confidence based on data quality
    const confidence = calculateConfidence(reviewerContent);

    const result = {
      analysis: aiAnalysis,
      actionableInsights: insights,
      confidence,
      lastAnalyzed: new Date().toISOString()
    };

    console.log('[AI-ANALYZE-REVIEWER] Success', { confidence });

    return new Response(
      JSON.stringify(result),
      { 
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        } 
      }
    );

  } catch (error) {
    console.error('[AI-ANALYZE-REVIEWER] Error:', error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Unknown error',
        details: 'Failed to analyze reviewer'
      }),
      { 
        status: 500, 
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        } 
      }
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
