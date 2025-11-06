import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import GuidedTour, { TourStep } from "@/components/GuidedTour";
import {
  BookOpen,
  MessageSquare,
  TrendingUp,
  Upload,
  Star,
  Eye,
  BarChart3,
  Users,
  Calendar,
  CheckCircle,
  Plus,
  Send,
  Clock,
  Target,
  AlertCircle,
  Activity,
  FileText,
  Settings,
  Filter,
  Download,
  Loader2,
  Sparkles,
  Brain,
  Rocket,
  AlertTriangle,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("overview");
  const [demoMode, setDemoMode] = useState(true);
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [showUpgradeDialog, setShowUpgradeDialog] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [showAIDiscovery, setShowAIDiscovery] = useState(false);
  const [aiDiscoveryLoading, setAiDiscoveryLoading] = useState(false);
  const [discoveredReviewers, setDiscoveredReviewers] = useState<any[]>([]);
  const [aiStrategy, setAiStrategy] = useState<any>(null);
  const [book] = useState({});

  // Load demo mode and selected tier from database
  useEffect(() => {
    const loadUserPreferences = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      // Handle Google OAuth redirect - check for pending plan
      const pendingPlan = sessionStorage.getItem("pendingPlan");
      if (pendingPlan) {
        sessionStorage.removeItem("pendingPlan");
        await supabase.from("profiles").update({ selected_tier: pendingPlan }).eq("id", user.id);
        setSelectedTier(pendingPlan);
      }

      // Check if returning from checkout or if user pressed back button
      const urlParams = new URLSearchParams(window.location.search);
      const checkoutStatus = urlParams.get("checkout");
      const wasRedirectedToCheckout = sessionStorage.getItem("checkoutInProgress");

      if (checkoutStatus === "cancelled") {
        // User cancelled checkout, revert to demo mode
        await supabase.from("profiles").update({ demo_mode: true }).eq("id", user.id);
        setDemoMode(true);
        sessionStorage.removeItem("checkoutInProgress");
        toast({
          title: "Checkout cancelled",
          description: "You're back in demo mode. Toggle to live mode when ready to upgrade.",
        });
        // Clean up URL
        window.history.replaceState({}, "", "/dashboard");
      } else if (checkoutStatus === "success") {
        // User completed checkout successfully
        sessionStorage.removeItem("checkoutInProgress");
        toast({
          title: "Welcome!",
          description: "Your subscription is now active.",
        });
        // Clean up URL
        window.history.replaceState({}, "", "/dashboard");
      } else if (wasRedirectedToCheckout) {
        // User was redirected to checkout but didn't complete (pressed back button)
        await supabase.from("profiles").update({ demo_mode: true }).eq("id", user.id);
        setDemoMode(true);
        sessionStorage.removeItem("checkoutInProgress");
        toast({
          title: "Checkout not completed",
          description: "You're back in demo mode. Toggle to live mode when ready to upgrade.",
        });
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("demo_mode, selected_tier")
        .eq("id", user.id)
        .single();

      if (profile) {
        setDemoMode(profile.demo_mode ?? true);
        if (!pendingPlan) {
          setSelectedTier(profile.selected_tier);
        }

        if (profile.demo_mode === false) {
          // Stay on dashboard in live mode; do not auto-redirect.
          // Users can toggle back to demo or start checkout manually.
          setDemoMode(false);
        }
      }
      setLoading(false);
    };

    loadUserPreferences();
  }, [navigate]);

  // Handle toggle switch to live mode
  const handleToggleChange = async (checked: boolean) => {
    const newDemoMode = !checked; // Switch is "live" when checked=true, so demo_mode=false

    if (!newDemoMode) {
      // Switching to live mode
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      // Update demo_mode in database
      await supabase.from("profiles").update({ demo_mode: false }).eq("id", user.id);

      setDemoMode(false);

      // If user has a selected tier, go directly to checkout
      // Otherwise show the plan selection dialog
      if (selectedTier) {
        await startCheckout(selectedTier);
      } else {
        setShowUpgradeDialog(true);
      }
    } else {
      // Switching back to demo mode
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      await supabase.from("profiles").update({ demo_mode: true }).eq("id", user.id);

      setDemoMode(true);
      toast({ title: "Demo mode enabled", description: "You're back in demo mode" });
    }
  };

  const startCheckout = async (plan: string) => {
    try {
      setCheckoutLoading(true);
      const { data, error } = await supabase.functions.invoke("create-checkout", {
        body: { plan },
      });
      if (error) throw error;
      if (data?.url) {
        // Mark that we're redirecting to checkout
        sessionStorage.setItem("checkoutInProgress", "true");
        // Redirect in same tab to Stripe checkout
        window.location.href = data.url;
      } else {
        throw new Error("No checkout URL returned");
      }
    } catch (err: any) {
      toast({ title: "Checkout failed", description: err.message || "Please try again.", variant: "destructive" });
      setCheckoutLoading(false);
    }
  };

  const discoverWithAI = async () => {
    setAiDiscoveryLoading(true);
    
    try {
      // Step 1: Generate campaign strategy
      const { data: strategy } = await supabase.functions.invoke('ai-campaign-strategy', {
        body: { book, targetLaunchDate: '', genre: '' }
      });
      setAiStrategy(strategy);
      
      // Step 2: Discover reviewers based on AI strategy
      const { data: discoveredReviewersData } = await supabase.functions.invoke('discover-reviewers', {
        body: { 
          genre: (book as any).genre,
          strategy: strategy.reviewer_mix,
          limit: strategy.recommended_count
        }
      });
      
      // Step 3: Analyze each reviewer with AI
      const analyzedReviewers = await Promise.all(
        discoveredReviewersData.reviewers.map(async (reviewer: any) => {
          const { data: analysis } = await supabase.functions.invoke('ai-analyze-reviewer', {
            body: { reviewerUrl: reviewer.profile_url, platform: reviewer.platform }
          });
          
          const { data: prediction } = await supabase.functions.invoke('ai-predict-review', {
            body: { reviewer, book, genre: (book as any).genre }
          });
          
          return {
            ...reviewer,
            aiAnalysis: analysis,
            prediction
          };
        })
      );
      
      // Sort by AI-predicted success
      analyzedReviewers.sort((a: any, b: any) => b.prediction.likelihood_to_review - a.prediction.likelihood_to_review);
      
      setDiscoveredReviewers(analyzedReviewers);
      setShowAIDiscovery(true);
    } catch (error) {
      toast({ title: "Discovery failed", description: "Please try again.", variant: "destructive" });
    } finally {
      setAiDiscoveryLoading(false);
    }
  };

  const generateAIEmail = async (reviewer: any) => {
    toast({ title: "Generating email...", description: "AI is crafting your personalized outreach" });
  };

  const dashboardTourSteps: TourStep[] = demoMode
    ? [
        {
          target: '[data-tour="demo-toggle"]',
          title: "Demo vs Live Mode",
          description:
            "You're currently in demo mode with sample data. Toggle to live mode when you're ready to start your real campaign and access full features.",
          position: "bottom",
          offset: { x: 0, y: 10 },
          tab: "overview",
        },
        {
          target: '[data-tour="stats-overview"]',
          title: "Your Performance Metrics",
          description:
            "Track your reviewer discovery, reviews collected, active campaigns, and superfan network growth—all in one place.",
          position: "bottom",
          offset: { x: 0, y: 10 },
          tab: "overview",
        },
        {
          target: '[data-tour="tabs"]',
          title: "Navigation Tabs",
          description:
            "Explore three main sections: Overview for metrics, ARC Distribution for managing campaigns, and Review Management for tracking reviews. The tour will automatically guide you through each tab.",
          position: "bottom",
          offset: { x: 0, y: 10 },
          tab: "overview",
        },
        {
          target: '[data-tour="recent-activity"]',
          title: "Overview: Recent Activity",
          description: "See your latest reviews, ARC distributions, and campaign activities in real-time.",
          position: "right",
          offset: { x: 10, y: 0 },
          tab: "overview",
        },
        {
          target: '[data-tour="quick-actions"]',
          title: "Overview: Quick Actions",
          description:
            "Access key features like discovering new reviewers, viewing your superfan CRM, compliance-vetted templates, and post-launch tracking.",
          position: "left",
          tab: "overview",
        },
        {
          target: '[data-tour="active-campaigns"]',
          title: "ARC Distribution: Active Campaigns",
          description:
            "Manage your Advanced Reader Copy campaigns. Track sent, opened, and review metrics for each book.",
          position: "top",
          offset: { x: 0, y: -10 },
          tab: "arc-distribution",
        },
        {
          target: '[data-tour="reviewer-network"]',
          title: "ARC Distribution: Superfan CRM",
          description:
            "Your proprietary reviewer database—a career asset that grows with you, not a rented marketplace.",
          position: "top",
          offset: { x: 0, y: -10 },
          tab: "arc-distribution",
        },
        {
          target: '[data-tour="compliance"]',
          title: "ARC Distribution: Compliance Co-Pilot",
          description:
            "Human-in-the-loop verification protects you from spam complaints and TOS violations with opt-in systems and vetted templates.",
          position: "top",
          offset: { x: 0, y: -10 },
          tab: "arc-distribution",
        },
        {
          target: '[data-tour="review-tracking"]',
          title: "Review Management: Command Center",
          description:
            "Automatic daily review tracking and AI sentiment analysis across all platforms keeps you informed post-launch.",
          position: "bottom",
          offset: { x: 0, y: 10 },
          tab: "review-management",
        },
        {
          target: '[data-tour="recent-reviews"]',
          title: "Review Management: Recent Reviews",
          description:
            "View the latest reviews from Amazon, Goodreads, and BookBub with AI-powered sentiment analysis.",
          position: "top",
          offset: { x: 0, y: -10 },
          tab: "review-management",
        },
        {
          target: '[data-tour="sentiment-analytics"]',
          title: "Review Management: Sentiment Analytics",
          description:
            "Track positive, neutral, and negative review trends in real-time with AI analysis. Your value doesn't end on launch day.",
          position: "top",
          offset: { x: 0, y: -10 },
          tab: "review-management",
        },
      ]
    : [];

  const stats = [
    {
      label: "Reviewers Discovered",
      value: "1,847",
      icon: Users,
      change: "+156",
      changeType: "positive",
    },
    {
      label: "Reviews Tracked",
      value: "834",
      icon: Star,
      change: "+47",
      changeType: "positive",
    },
    { label: "Active Campaigns", value: "8", icon: Activity, change: "+2", changeType: "neutral" },
    { label: "Superfan Network", value: "47", icon: Target, change: "+12", changeType: "positive" },
  ];

  const recentActivity = [
    {
      type: "review",
      book: "The Digital Dawn",
      platform: "Amazon",
      rating: 5,
      time: "2 hours ago",
    },
    { type: "arc", book: "Mystery Harbor", count: 12, time: "5 hours ago" },
    { type: "campaign", book: "Romance Series #3", status: "started", time: "1 day ago" },
    {
      type: "review",
      book: "Sci-Fi Adventure",
      platform: "Goodreads",
      rating: 4,
      time: "2 days ago",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <>
      {demoMode && <GuidedTour steps={dashboardTourSteps} tourId="dashboard-intro" onTabChange={setActiveTab} />}

      <div className="flex-1 space-y-4 sm:space-y-6 p-4 sm:p-6">
        {/* Demo/Live Toggle Banner */}
        <div className="rounded-lg border-2 border-primary/20 bg-primary/5 p-3 sm:p-4" data-tour="demo-toggle">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
              <Badge variant="outline" className="bg-background w-fit">
                {demoMode ? "Demo Mode" : "Live Mode"}
              </Badge>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {demoMode
                  ? "You're exploring in demo mode. Switch to live to access full features."
                  : "You're in live mode with full features enabled."}
              </p>
            </div>
            <div className="flex items-center gap-3 self-end sm:self-auto">
              <Label htmlFor="mode-toggle" className="text-xs sm:text-sm font-medium">
                {demoMode ? "Live Mode" : "Demo Mode"}
              </Label>
              <Switch id="mode-toggle" checked={!demoMode} onCheckedChange={handleToggleChange} />
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">Dashboard</h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Your AI Co-Pilot for reviewer discovery, compliance protection, and career asset building
            </p>
          </div>
          <div className="flex gap-2 sm:gap-3">
            <Button variant="outline" size="sm" className="flex-1 sm:flex-none">
              <Download className="mr-1 sm:mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Export Data</span>
              <span className="sm:hidden">Export</span>
            </Button>
            <Button size="sm" className="flex-1 sm:flex-none">
              <Plus className="mr-1 sm:mr-2 h-4 w-4" />
              <span className="hidden sm:inline">New Campaign</span>
              <span className="sm:hidden">New</span>
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4" data-tour="stats-overview">
          {stats.map((stat) => (
            <Card key={stat.label} className="transition-shadow hover:shadow-md">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
                <stat.icon className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p
                  className={`text-xs ${stat.changeType === "positive" ? "text-green-600" : stat.changeType === "negative" ? "text-red-600" : "text-muted-foreground"}`}
                >
                  {stat.change} from last month
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Dashboard Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4 sm:space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3 bg-secondary h-auto" data-tour="tabs">
            <TabsTrigger value="overview" className="flex-col sm:flex-row gap-1 sm:gap-2 py-2 text-xs sm:text-sm">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Overview</span>
              <span className="sm:hidden">Stats</span>
            </TabsTrigger>
            <TabsTrigger
              value="arc-distribution"
              className="flex-col sm:flex-row gap-1 sm:gap-2 py-2 text-xs sm:text-sm"
            >
              <BookOpen className="h-4 w-4" />
              <span className="hidden sm:inline">ARC Distribution</span>
              <span className="sm:hidden">ARCs</span>
            </TabsTrigger>
            <TabsTrigger
              value="review-management"
              className="flex-col sm:flex-row gap-1 sm:gap-2 py-2 text-xs sm:text-sm"
            >
              <MessageSquare className="h-4 w-4" />
              <span className="hidden sm:inline">Review Management</span>
              <span className="sm:hidden">Reviews</span>
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Recent Activity */}
              <Card className="lg:col-span-2" data-tour="recent-activity">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Recent Activity</CardTitle>
                    <Button variant="outline" size="sm">
                      <Filter className="mr-2 h-4 w-4" />
                      Filter
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-center gap-4 rounded-lg border bg-secondary/20 p-3">
                        {activity.type === "review" && (
                          <>
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                              <Star className="h-4 w-4 text-green-600" />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium">
                                New {activity.rating}-star review for "{activity.book}"
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {activity.platform} • {activity.time}
                              </p>
                            </div>
                          </>
                        )}
                        {activity.type === "arc" && (
                          <>
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                              <Send className="h-4 w-4 text-blue-600" />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium">
                                {activity.count} ARCs distributed for "{activity.book}"
                              </p>
                              <p className="text-sm text-muted-foreground">{activity.time}</p>
                            </div>
                          </>
                        )}
                        {activity.type === "campaign" && (
                          <>
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100">
                              <Activity className="h-4 w-4 text-purple-600" />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium">
                                Campaign {activity.status} for "{activity.book}"
                              </p>
                              <p className="text-sm text-muted-foreground">{activity.time}</p>
                            </div>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card data-tour="quick-actions">
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start" variant="outline">
                    <Sparkles className="mr-2 h-4 w-4" />
                    Discover New Reviewers
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Users className="mr-2 h-4 w-4" />
                    View Superfan CRM
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Compliance-Vetted Templates
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Activity className="mr-2 h-4 w-4" />
                    Post-Launch Tracking
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Performance Overview */}
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Campaign Performance</CardTitle>
                  <CardDescription>Last 30 days overview</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">ARC Response Rate</span>
                      <span className="font-medium">67%</span>
                    </div>
                    <Progress value={67} />
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Review Conversion</span>
                      <span className="font-medium">34%</span>
                    </div>
                    <Progress value={34} />
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Average Rating</span>
                      <span className="font-medium">4.6★</span>
                    </div>
                    <Progress value={92} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Platform Distribution</CardTitle>
                  <CardDescription>Where your reviews are coming from</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Amazon</span>
                      <div className="flex items-center gap-2">
                        <Progress value={65} className="w-20" />
                        <span className="text-sm font-medium">65%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Goodreads</span>
                      <div className="flex items-center gap-2">
                        <Progress value={25} className="w-20" />
                        <span className="text-sm font-medium">25%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">BookBub</span>
                      <div className="flex items-center gap-2">
                        <Progress value={10} className="w-20" />
                        <span className="text-sm font-medium">10%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* ARC Distribution Tab */}
          <TabsContent value="arc-distribution" className="space-y-4 sm:space-y-6">
            {/* AI Reviewer Discovery Hero */}
            <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-purple-500/5">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <CardTitle>The Open Ocean: AI Reviewer Discovery</CardTitle>
                </div>
                <CardDescription>
                  Unlike marketplace platforms, our AI scans the entire internet—finding fresh, high-match reviewers
                  your competition will never reach
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3 mb-4">
                  <div className="bg-background/50 p-4 rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-1">Reviewers Discovered</p>
                    <p className="text-2xl font-bold">1,847</p>
                    <p className="text-xs text-green-600 mt-1">+156 this week</p>
                  </div>
                  <div className="bg-background/50 p-4 rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-1">Compliance-Vetted</p>
                    <p className="text-2xl font-bold">1,203</p>
                    <p className="text-xs text-muted-foreground mt-1">65% opt-in verified</p>
                  </div>
                  <div className="bg-background/50 p-4 rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-1">Genre Match Score</p>
                    <p className="text-2xl font-bold">94%</p>
                    <p className="text-xs text-primary mt-1">Excellent targeting</p>
                  </div>
                </div>
                <Button size="sm" onClick={discoverWithAI} disabled={aiDiscoveryLoading}>
                  {aiDiscoveryLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Discovering...
                    </>
                  ) : (
                    <>
                      <Brain className="mr-2 h-4 w-4" />
                      Start AI Discovery
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* AI Discovery Results */}
            {showAIDiscovery && (
              <>
                {/* AI Strategy Card */}
                {aiStrategy && (
                  <Card className="p-6 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold flex items-center gap-2">
                          <Sparkles className="h-5 w-5 text-primary" />
                          AI Campaign Strategy
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          Personalized strategy based on {aiStrategy.campaigns_analyzed} successful campaigns
                        </p>
                      </div>
                      <Badge variant="outline" className="ml-4">
                        {aiStrategy.confidence_level} Confidence
                      </Badge>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 mb-4">
                      <div className="space-y-1">
                        <p className="text-sm font-medium">Recommended Mix</p>
                        <p className="text-2xl font-bold">{aiStrategy.reviewer_mix.youtube}% YouTube</p>
                        <p className="text-lg">{aiStrategy.reviewer_mix.instagram}% Instagram</p>
                        <p className="text-lg">{aiStrategy.reviewer_mix.blogs}% Blogs</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium">Expected Results</p>
                        <p className="text-2xl font-bold text-green-600">
                          {aiStrategy.expected_reviews} Reviews
                        </p>
                        <p className="text-sm text-muted-foreground">
                          By launch date
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium">Success Rate</p>
                        <p className="text-2xl font-bold text-primary">
                          {aiStrategy.predicted_response_rate}%
                        </p>
                        <p className="text-sm text-muted-foreground">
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

                {/* Discovered Reviewers */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold">Discovered Reviewers</h3>
                    <Button variant="outline" size="sm" onClick={() => setShowAIDiscovery(false)}>
                      Hide Results
                    </Button>
                  </div>
                  {discoveredReviewers.map((reviewer: any) => (
                    <Card key={reviewer.id} className="p-6">
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2 flex-wrap">
                            <h3 className="text-lg font-semibold">{reviewer.name}</h3>
                            <Badge variant="outline">{reviewer.platform}</Badge>
                            <Badge variant={reviewer.prediction.likelihood_to_review > 70 ? "default" : "secondary"}>
                              {reviewer.prediction.likelihood_to_review}% likely to review
                            </Badge>
                          </div>

                          {/* AI Analysis Summary */}
                          <div className="grid md:grid-cols-2 gap-4 mt-4">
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
                                <div key={i} className="p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
                                  <p className="font-medium text-red-700 dark:text-red-400">{risk.factor}</p>
                                  <p className="text-red-600 dark:text-red-300 mt-1">Mitigation: {risk.mitigation}</p>
                                </div>
                              ))}
                            </TabsContent>
                          </Tabs>

                          {/* Action Buttons */}
                          <div className="flex gap-2 mt-4">
                            <Button size="sm" onClick={() => generateAIEmail(reviewer)}>
                              <Sparkles className="h-4 w-4 mr-1" />
                              Generate AI Email
                            </Button>
                            <Button size="sm" variant="outline">
                              Add to Campaign
                            </Button>
                          </div>
                        </div>

                        {/* Score Display */}
                        <div className="text-center">
                          <div className="text-4xl font-bold text-primary">
                            {reviewer.quality_score}
                          </div>
                          <p className="text-xs text-muted-foreground">AI Score</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </>
            )}

            {/* Active Campaigns */}
            <div
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4"
              data-tour="active-campaigns"
            >
              <div>
                <h2 className="text-xl sm:text-2xl font-bold">Active Campaigns</h2>
                <p className="text-sm sm:text-base text-muted-foreground">Manage your Advanced Reader Copy campaigns</p>
              </div>
              <Button size="sm" className="w-full sm:w-auto">
                <Plus className="mr-2 h-4 w-4" />
                New Campaign
              </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-blue-100 text-blue-800">Pre-Launch</Badge>
                    <Button variant="ghost" size="sm">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                  <CardTitle className="text-lg">The Digital Dawn</CardTitle>
                  <CardDescription>Sci-Fi Romance • Release: March 15</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span>Progress</span>
                      <span className="font-medium">47/60 sent</span>
                    </div>
                    <Progress value={78} />
                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div>
                        <div className="text-lg font-bold text-blue-600">47</div>
                        <div className="text-xs text-muted-foreground">Sent</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-green-600">32</div>
                        <div className="text-xs text-muted-foreground">Opened</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-purple-600">12</div>
                        <div className="text-xs text-muted-foreground">Reviews</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800">Post-Launch</Badge>
                    <Button variant="ghost" size="sm">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                  <CardTitle className="text-lg">Mystery Harbor</CardTitle>
                  <CardDescription>Cozy Mystery • Released: Feb 28</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span>Progress</span>
                      <span className="font-medium">Complete</span>
                    </div>
                    <Progress value={100} />
                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div>
                        <div className="text-lg font-bold text-blue-600">85</div>
                        <div className="text-xs text-muted-foreground">Sent</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-green-600">67</div>
                        <div className="text-xs text-muted-foreground">Opened</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-purple-600">34</div>
                        <div className="text-xs text-muted-foreground">Reviews</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-dashed border-muted">
                <CardContent className="flex h-full flex-col items-center justify-center p-6">
                  <Upload className="mb-4 h-12 w-12 text-muted-foreground" />
                  <p className="mb-2 font-medium">Upload New Book</p>
                  <p className="mb-4 text-center text-sm text-muted-foreground">
                    Start a new ARC distribution campaign
                  </p>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Upload Book
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Reviewer Network & Compliance */}
            <div className="grid gap-6 md:grid-cols-2">
              <Card data-tour="reviewer-network">
                <CardHeader>
                  <CardTitle>The Owned Asset: Your Superfan CRM</CardTitle>
                  <CardDescription>
                    Your proprietary reviewer database—not rented marketplace access, but a career asset that compounds
                    in value
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Total Reviewers</span>
                    <span className="text-2xl font-bold">342</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Superfans</span>
                    <span className="text-2xl font-bold text-primary">47</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Avg. Response Rate</span>
                    <span className="text-2xl font-bold">67%</span>
                  </div>
                  <Button className="w-full" variant="outline" size="sm">
                    <Users className="mr-2 h-4 w-4" />
                    View Reviewer CRM
                  </Button>
                </CardContent>
              </Card>

              <Card data-tour="compliance">
                <CardHeader>
                  <CardTitle>The Safety Net: Compliance Co-Pilot</CardTitle>
                  <CardDescription>
                    Human-in-the-loop verification protects you from spam complaints and TOS violations
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start" variant="outline" size="sm">
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Opt-In Invitation System
                  </Button>
                  <Button className="w-full justify-start" variant="outline" size="sm">
                    <Users className="mr-2 h-4 w-4" />
                    View Vetted Contacts
                  </Button>
                  <Button className="w-full justify-start" variant="outline" size="sm">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Email Templates
                  </Button>
                  <Button className="w-full justify-start" variant="outline" size="sm">
                    <Calendar className="mr-2 h-4 w-4" />
                    Schedule Distribution
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Review Management Tab */}
          <TabsContent value="review-management" className="space-y-4 sm:space-y-6">
            {/* Centralized Cross-Platform Tracking Hero */}
            <Card
              className="border-primary/20 bg-gradient-to-br from-primary/5 to-purple-500/5"
              data-tour="review-tracking"
            >
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="h-5 w-5 text-primary" />
                  <CardTitle>The Ongoing Partner: Post-Launch Command Center</CardTitle>
                </div>
                <CardDescription>
                  Automatic daily review tracking and sentiment analysis—your value doesn't end on launch day
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-4 mb-4">
                  <div className="bg-background/50 p-4 rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-1">Total Reviews</p>
                    <p className="text-2xl font-bold">834</p>
                    <p className="text-xs text-green-600 mt-1">+47 today</p>
                  </div>
                  <div className="bg-background/50 p-4 rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-1">Avg. Rating</p>
                    <p className="text-2xl font-bold">4.6★</p>
                    <p className="text-xs text-muted-foreground mt-1">Across all platforms</p>
                  </div>
                  <div className="bg-background/50 p-4 rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-1">Positive Sentiment</p>
                    <p className="text-2xl font-bold text-green-600">87%</p>
                    <p className="text-xs text-muted-foreground mt-1">AI-analyzed</p>
                  </div>
                  <div className="bg-background/50 p-4 rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-1">Last Scraped</p>
                    <p className="text-2xl font-bold">2h</p>
                    <p className="text-xs text-muted-foreground mt-1">Auto-updates daily</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export All Reviews
                </Button>
              </CardContent>
            </Card>

            <div
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4"
              data-tour="recent-reviews"
            >
              <div>
                <h2 className="text-xl sm:text-2xl font-bold">Recent Reviews</h2>
                <p className="text-sm sm:text-base text-muted-foreground">Latest reviews across all platforms</p>
              </div>
              <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
                <Select defaultValue="all">
                  <SelectTrigger className="w-full sm:w-32 text-xs sm:text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Books</SelectItem>
                    <SelectItem value="book1">Book 1</SelectItem>
                    <SelectItem value="book2">Book 2</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter
                </Button>
              </div>
            </div>

            {/* Review Display with Sentiment */}

            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-4 rounded-lg border p-4">
                    <div className="flex text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="font-medium">The Digital Dawn</p>
                        <Badge variant="outline">Amazon</Badge>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        "Absolutely captivating! The world-building is incredible and the characters feel so real..."
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <Badge variant="outline" className="border-green-500 text-green-600">
                          Positive (94%)
                        </Badge>
                        <p className="text-xs text-muted-foreground">Sarah M. • 2 hours ago</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-lg border p-4">
                    <div className="flex text-yellow-500">
                      {[...Array(4)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                      <Star className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="font-medium">Mystery Harbor</p>
                        <Badge variant="outline">Goodreads</Badge>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        "Great cozy mystery with well-developed characters. Looking forward to the next one!"
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <Badge variant="outline" className="border-green-500 text-green-600">
                          Positive (78%)
                        </Badge>
                        <p className="text-xs text-muted-foreground">BookLover42 • 5 hours ago</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-lg border p-4">
                    <div className="flex text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="font-medium">Romance Series #3</p>
                        <Badge variant="outline">BookBub</Badge>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        "This series keeps getting better! The chemistry between the leads is perfect."
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <Badge variant="outline" className="border-green-500 text-green-600">
                          Positive (91%)
                        </Badge>
                        <p className="text-xs text-muted-foreground">RomanceReader • 1 day ago</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reviewer CRM & Network Growth */}
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Reviewer CRM & Superfans</CardTitle>
                  <CardDescription>Your proprietary reviewer network</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start" variant="outline" size="sm">
                    <Users className="mr-2 h-4 w-4" />
                    View All Reviewers (342)
                  </Button>
                  <Button className="w-full justify-start" variant="outline" size="sm">
                    <Star className="mr-2 h-4 w-4" />
                    Superfan Dashboard (47)
                  </Button>
                  <Button className="w-full justify-start" variant="outline" size="sm">
                    <TrendingUp className="mr-2 h-4 w-4" />
                    Network Growth Report
                  </Button>
                </CardContent>
              </Card>

              <Card data-tour="sentiment-analytics">
                <CardHeader>
                  <CardTitle>AI Sentiment Analytics</CardTitle>
                  <CardDescription>Real-time sentiment trends</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span>Positive Reviews</span>
                      <span className="font-medium">87%</span>
                    </div>
                    <Progress value={87} className="bg-green-100 [&>div]:bg-green-600" />
                  </div>
                  <div>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span>Neutral Reviews</span>
                      <span className="font-medium">10%</span>
                    </div>
                    <Progress value={10} className="bg-yellow-100 [&>div]:bg-yellow-600" />
                  </div>
                  <div>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span>Negative Reviews</span>
                      <span className="font-medium">3%</span>
                    </div>
                    <Progress value={3} className="bg-red-100 [&>div]:bg-red-600" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Upgrade Dialog */}
        <Dialog
          open={showUpgradeDialog}
          onOpenChange={async (open) => {
            setShowUpgradeDialog(open);
            if (!open && !demoMode) {
              // User closed dialog without completing checkout, revert to demo mode
              const {
                data: { user },
              } = await supabase.auth.getUser();
              if (!user) return;

              setDemoMode(true);
              await supabase.from("profiles").update({ demo_mode: true }).eq("id", user.id);
            }
          }}
        >
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-4 sm:p-6">
            <DialogHeader>
              <DialogTitle className="text-xl sm:text-2xl">Choose your AI Co-Pilot</DialogTitle>
              <DialogDescription className="text-sm sm:text-base">
                Choose your level of AI assistance to unlock full features.
              </DialogDescription>
            </DialogHeader>

            <div className="mx-auto grid max-w-5xl gap-6 sm:gap-8 md:grid-cols-3 mt-12">
              {/* Scout Plan */}
              <Card className="group relative overflow-hidden border-border/50 bg-gradient-card transition-all duration-500 hover:shadow-glow hover:border-primary/50">
                <div className="absolute inset-0 bg-gradient-brand opacity-0 transition-opacity duration-500 group-hover:opacity-5"></div>
                <div className="relative">
                  <CardHeader>
                    <CardTitle>Scout</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      The essential AI-Data toolkit for finding and profiling reviewers.
                    </CardDescription>
                    <CardDescription className="text-2xl font-bold">
                      $49<span className="text-sm font-normal">/month</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-sm mb-6">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>
                          <b>AI Reviewer Profiling</b> (Pet Peeves, Style)
                        </span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>
                          <b>AI Review Prediction Engine</b> (Rating, Sentiment)
                        </span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>
                          <b>AI-Powered Discovery</b> (Unlimited Candidates)
                        </span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>Reviewer CRM You Own</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>Secure ARC Distribution</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>Basic Campaign Analytics</span>
                      </li>
                    </ul>
                    <Button
                      className="w-full"
                      variant="outline"
                      disabled={checkoutLoading}
                      onClick={() => startCheckout("scout")}
                    >
                      {checkoutLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        "Start Scouting"
                      )}
                    </Button>
                  </CardContent>
                </div>
              </Card>

              {/* Strategist Plan */}
              <Card className="group relative scale-105 overflow-visible border-2 border-primary bg-gradient-card shadow-glow shadow-primary/20 transition-all duration-500 hover:shadow-xl hover:shadow-primary/40 hover:border-primary">
                <Badge className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2 transform rounded-full border-2 border-primary bg-background px-4 py-1.5 text-xs font-semibold text-primary shadow-glow">
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="h-3 w-3" />
                    Most Popular
                  </span>
                </Badge>
                <div className="absolute inset-0 bg-gradient-brand opacity-10"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 opacity-50"></div>
                <div className="relative">
                  <CardHeader className="pt-8">
                    <CardTitle>Strategist</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      The complete AI Co-Pilot to build and run your campaign.
                    </CardDescription>
                    <CardDescription className="text-2xl font-bold">
                      $99<span className="text-sm font-normal">/month</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-sm mb-6">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>
                          <b>Everything in Scout</b>
                        </span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>
                          <b>AI Campaign Strategy Generator</b>
                        </span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>
                          <b>AI Email Optimization Engine</b>
                        </span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>
                          <b>AI Campaign Intelligence Dashboard</b>
                        </span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>Daily AI Recommendations & "Todos"</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>Post-Launch Review Tracking</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>AI Review Sentiment Analysis</span>
                      </li>
                    </ul>
                    <Button className="w-full" disabled={checkoutLoading} onClick={() => startCheckout("strategist")}>
                      {checkoutLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        "Get Your AI Strategist"
                      )}
                    </Button>
                  </CardContent>
                </div>
              </Card>

              {/* Agency Plan */}
              <Card className="group relative overflow-hidden border-border/50 bg-gradient-card transition-all duration-500 hover:shadow-glow hover:border-primary/50">
                <div className="absolute inset-0 bg-gradient-brand opacity-0 transition-opacity duration-500 group-hover:opacity-5"></div>
                <div className="relative">
                  <CardHeader>
                    <CardTitle>Agency</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      For teams managing multiple authors and titles.
                    </CardDescription>
                    <CardDescription className="text-2xl font-bold">
                      Contact Sales<span className="text-sm font-normal"></span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-sm mb-6">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>
                          Everything in <b>Strategist</b>
                        </span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>
                          <b>Multi-User Access</b> & Team Management
                        </span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>Centralized Campaign Dashboard</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>Custom Data Source Integration</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>Dedicated Account Manager</span>
                      </li>
                    </ul>
                    <Button asChild className="w-full">
                      <a
                        href="https://calendly.com/admin-neurobytelabs/arclium"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Book a Consultation
                      </a>
                    </Button>
                  </CardContent>
                </div>
              </Card>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
};

export default Dashboard;
