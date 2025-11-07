import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Brain, Sparkles, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react'
import { supabase } from '@/integrations/supabase/client'

export default function AIReviewerDiscovery() {
  const [book, setBook] = useState({})
  const [loading, setLoading] = useState(false)
  const [reviewers, setReviewers] = useState([])
  const [aiStrategy, setAiStrategy] = useState<any>(null)

  const discoverWithAI = async () => {
    setLoading(true)
    
    // Step 1: Generate campaign strategy
    const { data: strategy } = await supabase.functions.invoke('ai-campaign-strategy', {
      body: { book, targetLaunchDate: '', genre: '' }
    })
    setAiStrategy(strategy)
    
    // Step 2: Discover reviewers based on AI strategy
    const { data: discoveredReviewers } = await supabase.functions.invoke('discover-reviewers', {
      body: { 
        genre: (book as any).genre,
        strategy: strategy.reviewer_mix,
        limit: strategy.recommended_count
      }
    })
    
    // Step 3: Analyze each reviewer with AI
    const analyzedReviewers = await Promise.all(
      discoveredReviewers.reviewers.map(async (reviewer: any) => {
        const { data: analysis } = await supabase.functions.invoke('ai-analyze-reviewer', {
          body: { reviewerUrl: reviewer.profile_url, platform: reviewer.platform }
        })
        
        const { data: prediction } = await supabase.functions.invoke('ai-predict-review', {
          body: { reviewer, book, genre: (book as any).genre }
        })
        
        return {
          ...reviewer,
          aiAnalysis: analysis,
          prediction
        }
      })
    )
    
    // Sort by AI-predicted success
    analyzedReviewers.sort((a: any, b: any) => b.prediction.likelihood_to_review - a.prediction.likelihood_to_review)
    
    setReviewers(analyzedReviewers)
    setLoading(false)
  }

  const generateAIEmail = async (reviewer: any) => {
    // TODO: Implement AI email generation
    console.log('Generate email for:', reviewer)
  }

  return (
    <div className="container mx-auto p-4 sm:p-6 md:p-8">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2">
          <Brain className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
          AI-Powered Reviewer Discovery
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground mt-2">
          Our AI analyzes reviewer patterns, predicts outcomes, and creates your perfect campaign strategy
        </p>
      </div>

      {/* AI Strategy Card */}
      {aiStrategy && (
        <Card className="p-4 sm:p-6 mb-6 sm:mb-8 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
            <div>
              <h3 className="text-lg sm:text-xl font-semibold flex items-center gap-2">
                <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                AI Campaign Strategy
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                Personalized strategy based on {aiStrategy.campaigns_analyzed} successful campaigns
              </p>
            </div>
            <Badge variant="outline" className="w-fit">
              {aiStrategy.confidence_level} Confidence
            </Badge>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mb-4">
            <div className="space-y-1">
              <p className="text-xs sm:text-sm font-medium">Recommended Mix</p>
              <p className="text-xl sm:text-2xl font-bold">{aiStrategy.reviewer_mix.youtube}% YouTube</p>
              <p className="text-base sm:text-lg">{aiStrategy.reviewer_mix.instagram}% Instagram</p>
              <p className="text-base sm:text-lg">{aiStrategy.reviewer_mix.blogs}% Blogs</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs sm:text-sm font-medium">Expected Results</p>
              <p className="text-xl sm:text-2xl font-bold text-green-600">
                {aiStrategy.expected_reviews} Reviews
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground">
                By launch date
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs sm:text-sm font-medium">Success Rate</p>
              <p className="text-xl sm:text-2xl font-bold text-primary">
                {aiStrategy.predicted_response_rate}%
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground">
                vs. 15% industry avg
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium">AI Recommendations:</p>
            {aiStrategy.key_recommendations.map((rec: string, i: number) => (
              <div key={i} className="flex items-start gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                <span>{rec}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Reviewer Results with AI Analysis */}
      <div className="space-y-4">
        {reviewers.map((reviewer: any) => (
          <Card key={reviewer.id} className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <h3 className="text-base sm:text-lg font-semibold">{reviewer.name}</h3>
                  <Badge variant="outline" className="text-xs">{reviewer.platform}</Badge>
                  <Badge variant={reviewer.prediction.likelihood_to_review > 70 ? "default" : "secondary"} className="text-xs">
                    {reviewer.prediction.likelihood_to_review}% likely
                  </Badge>
                </div>

                {/* AI Analysis Summary */}
                <div className="grid sm:grid-cols-2 gap-4 mt-4">
                  <div>
                    <p className="text-sm font-medium mb-2">AI Analysis</p>
                    <div className="space-y-1 text-sm">
                      <p>Style: {reviewer.aiAnalysis.writing_style}</p>
                      <p>Avg Response Time: {reviewer.aiAnalysis.estimated_response_time}</p>
                      <p>Best Approach: {reviewer.aiAnalysis.best_approach}</p>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium mb-2">Predicted Outcome</p>
                    <div className="space-y-1 text-sm">
                      <p>Expected Rating: {reviewer.prediction.expected_rating}/5 ⭐</p>
                      <p>Review Length: ~{reviewer.prediction.review_length} words</p>
                      <p>Time to Review: {reviewer.prediction.time_to_review} days</p>
                    </div>
                  </div>
                </div>

                {/* AI Insights */}
                <Tabs defaultValue="insights" className="mt-4">
                  <TabsList>
                    <TabsTrigger value="insights">AI Insights</TabsTrigger>
                    <TabsTrigger value="approach">Outreach Strategy</TabsTrigger>
                    <TabsTrigger value="risks">Risk Analysis</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="insights" className="text-sm space-y-2">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span>{reviewer.aiAnalysis.actionableInsights.hook}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <TrendingUp className="h-4 w-4 text-blue-500 mt-0.5" />
                      <span>Best time to contact: {reviewer.aiAnalysis.actionableInsights.timing}</span>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="approach" className="text-sm space-y-2">
                    <p className="font-medium">DO:</p>
                    {reviewer.aiAnalysis.actionableInsights.do.map((item: string, i: number) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                    <p className="font-medium mt-3">DON'T:</p>
                    {reviewer.aiAnalysis.actionableInsights.dont.map((item: string, i: number) => (
                      <div key={i} className="flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </TabsContent>
                  
                  <TabsContent value="risks" className="text-sm space-y-2">
                    {reviewer.prediction.risk_factors.map((risk: any, i: number) => (
                      <div key={i} className="p-3 bg-red-50 rounded-lg">
                        <p className="font-medium text-red-700">{risk.factor}</p>
                        <p className="text-red-600 mt-1">Mitigation: {risk.mitigation}</p>
                      </div>
                    ))}
                  </TabsContent>
                </Tabs>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-2 mt-4">
                  <Button size="sm" onClick={() => generateAIEmail(reviewer)} className="w-full sm:w-auto">
                    <Sparkles className="h-4 w-4 mr-1" />
                    <span className="hidden sm:inline">Generate AI Email</span>
                    <span className="sm:hidden">AI Email</span>
                  </Button>
                  <Button size="sm" variant="outline" className="w-full sm:w-auto">
                    <span className="hidden sm:inline">Add to Campaign</span>
                    <span className="sm:hidden">Add</span>
                  </Button>
                </div>
              </div>

              {/* Score Display */}
              <div className="text-center sm:ml-6">
                <div className="text-3xl sm:text-4xl font-bold text-primary">
                  {reviewer.quality_score}
                </div>
                <p className="text-xs text-muted-foreground">AI Score</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Discovery Button */}
      {reviewers.length === 0 && (
        <div className="text-center py-8 sm:py-12">
          <Button onClick={discoverWithAI} disabled={loading} size="lg" className="w-full sm:w-auto">
            <Brain className="h-5 w-5 mr-2" />
            {loading ? 'Analyzing...' : 'Start AI Discovery'}
          </Button>
        </div>
      )}
    </div>
  )
}
