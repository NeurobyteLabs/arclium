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
  ExternalLink,
  Search,
  Zap,
  ArrowUpRight,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("overview");
  const [demoMode, setDemoMode] = useState(true);
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [showUpgradeDialog, setShowUpgradeDialog] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  // AI Reviewer Analysis state
  const [reviewerUrl, setReviewerUrl] = useState("");
  const [reviewerPlatform, setReviewerPlatform] = useState("youtube");
  const [analyzing, setAnalyzing] = useState(false);
  const [reviewerAnalysis, setReviewerAnalysis] = useState<any>(null);
  const [userBookGenre, setUserBookGenre] = useState<string>("");

  const platformPlaceholders: Record<string, string> = {
    youtube: "https://www.youtube.com/@reviewerchannel",
    instagram: "https://www.instagram.com/bookreviewer",
    tiktok: "https://www.tiktok.com/@booktoker",
    podcasts: "https://www.example.com/podcast-page",
    blog: "https://www.bookblog.com/reviewer",
  };

  // Load demo mode and selected tier from database
  useEffect(() => {
    const loadUserPreferences = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      const pendingPlan = sessionStorage.getItem("pendingPlan");
      if (pendingPlan) {
        sessionStorage.removeItem("pendingPlan");
        await supabase.from("profiles").update({ selected_tier: pendingPlan }).eq("id", user.id);
        setSelectedTier(pendingPlan);
      }

      const urlParams = new URLSearchParams(window.location.search);
      const checkoutStatus = urlParams.get("checkout");
      const wasRedirectedToCheckout = sessionStorage.getItem("checkoutInProgress");

      if (checkoutStatus === "cancelled") {
        await supabase.from("profiles").update({ demo_mode: true }).eq("id", user.id);
        setDemoMode(true);
        sessionStorage.removeItem("checkoutInProgress");
        toast({
          title: "Checkout cancelled",
          description: "You're back in demo mode.",
        });
        window.history.replaceState({}, "", "/dashboard");
      } else if (checkoutStatus === "success") {
        sessionStorage.removeItem("checkoutInProgress");
        toast({
          title: "Welcome!",
          description: "Your subscription is now active.",
        });
        window.history.replaceState({}, "", "/dashboard");
      } else if (wasRedirectedToCheckout) {
        await supabase.from("profiles").update({ demo_mode: true }).eq("id", user.id);
        setDemoMode(true);
        sessionStorage.removeItem("checkoutInProgress");
        toast({
          title: "Checkout not completed",
          description: "You're back in demo mode.",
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
          setDemoMode(false);
        }
      }

      const { data: campaigns } = await supabase
        .from("campaigns")
        .select("book_genre")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(1);

      if (campaigns && campaigns.length > 0) {
        setUserBookGenre(campaigns[0].book_genre);
      }

      setLoading(false);
    };

    loadUserPreferences();
  }, [navigate]);

  const handleToggleChange = async (checked: boolean) => {
    const newDemoMode = !checked;
    if (!newDemoMode) {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;
      await supabase.from("profiles").update({ demo_mode: false }).eq("id", user.id);
      setDemoMode(false);
      if (selectedTier) {
        await startCheckout(selectedTier);
      } else {
        setShowUpgradeDialog(true);
      }
    } else {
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
        sessionStorage.setItem("checkoutInProgress", "true");
        window.location.href = data.url;
      } else {
        throw new Error("No checkout URL returned");
      }
    } catch (err: any) {
      toast({ title: "Checkout failed", description: err.message || "Please try again.", variant: "destructive" });
      setCheckoutLoading(false);
    }
  };

  const analyzeReviewer = async () => {
    if (!reviewerUrl.trim()) {
      toast({ title: "URL Required", description: "Please enter a reviewer's profile URL", variant: "destructive" });
      return;
    }
    setAnalyzing(true);
    try {
      const { data, error } = await supabase.functions.invoke("ai-analyze-reviewer", {
        body: {
          reviewerUrl: reviewerUrl.trim(),
          platform: reviewerPlatform,
          bookGenre: userBookGenre || "General Fiction",
        },
      });
      if (error) throw error;
      setReviewerAnalysis(data);
      toast({
        title: "Analysis Complete",
        description: `Reviewer analyzed with ${data.confidence}% confidence`,
      });
    } catch (err: any) {
      console.error("Analysis error:", err);
      toast({
        title: "Analysis Failed",
        description: err.message || "Failed to analyze reviewer. Please try again.",
        variant: "destructive",
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const dashboardTourSteps: TourStep[] = demoMode
    ? [
        {
          target: '[data-tour="demo-toggle"]',
          title: "You're in Demo Mode",
          description:
            "Explore with sample data! See the full power of the 'Strategist' plan. Toggle to 'Live Mode' when you're ready.",
          position: "bottom",
          offset: { x: 0, y: 10 },
          tab: "overview",
        },
        {
          target: '[data-tour="stats-overview"]',
          title: "Your Campaign At-a-Glance",
          description:
            "Track your core metrics here, from new reviewers discovered by our AI to reviews tracked post-launch.",
          position: "bottom",
          offset: { x: 0, y: 10 },
          tab: "overview",
        },
        {
          target: '[data-tour="tabs"]',
          title: "Navigation Tabs",
          description: "Navigate between Overview, ARC Distribution, and Review Management.",
          position: "bottom",
          offset: { x: 0, y: 10 },
          tab: "overview",
        },
        {
          target: '[data-tour="quick-actions"]',
          title: "AI Co-Pilot Actions",
          description: "Use AI to discover reviewers, profile them, and analyze sentiment.",
          position: "left",
          tab: "overview",
        },
        {
          target: '[data-tour="active-campaigns"]',
          title: "Active Campaigns",
          description: "Manage all your book campaigns here.",
          position: "top",
          offset: { x: 0, y: -10 },
          tab: "arc-distribution",
        },
        {
          target: '[data-tour="ai-discovery-hero"]',
          title: "AI-Powered Discovery",
          description: "Our AI scans the 'open ocean' to find fresh reviewers.",
          position: "bottom",
          offset: { x: 0, y: 10 },
          tab: "arc-distribution",
        },
        {
          target: '[data-tour="reviewer-network"]',
          title: "Your Owned Asset",
          description: "Every reviewer you work with builds your private Superfan CRM.",
          position: "top",
          offset: { x: 0, y: -10 },
          tab: "arc-distribution",
        },
        {
          target: '[data-tour="review-tracking"]',
          title: "Post-Launch AI Analyst",
          description: "Command center for post-launch intelligence.",
          position: "bottom",
          offset: { x: 0, y: 10 },
          tab: "review-management",
        },
        {
          target: '[data-tour="recent-reviews"]',
          title: "AI Sentiment",
          description: "Our AI reads and analyzes the sentiment of each review.",
          position: "top",
          offset: { x: 0, y: -10 },
          tab: "review-management",
        },
        {
          target: '[data-tour="sentiment-analytics"]',
          title: "Campaign Vibe",
          description: "See the 30,000-foot view of your campaign's success.",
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
    { type: "review", book: "The Digital Dawn", platform: "Amazon", rating: 5, time: "2 hours ago" },
    { type: "arc", book: "Mystery Harbor", count: 12, time: "5 hours ago" },
    { type: "campaign", book: "Romance Series #3", status: "started", time: "1 day ago" },
    { type: "review", book: "Sci-Fi Adventure", platform: "Goodreads", rating: 4, time: "2 days ago" },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <p className="text-muted-foreground animate-pulse">Initializing AI Co-Pilot...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {demoMode && <GuidedTour steps={dashboardTourSteps} tourId="dashboard-intro" onTabChange={setActiveTab} />}

      <div className="min-h-screen bg-background text-foreground space-y-6 p-4 sm:p-8 max-w-[1600px] mx-auto">
        {/* Status Bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between rounded-xl border border-border bg-card/50 px-6 py-3 shadow-sm backdrop-blur-sm"
          data-tour="demo-toggle"
        >
          <div className="flex items-center gap-3">
            <div
              className={`flex h-2.5 w-2.5 rounded-full ${demoMode ? "bg-yellow-500 animate-pulse" : "bg-green-500"}`}
            />
            <span className="text-sm font-medium text-foreground">
              {demoMode ? "System Mode: Demo Visualization" : "System Mode: Live Production"}
            </span>
            <Separator orientation="vertical" className="h-4 mx-2 hidden sm:block" />
            <span className="text-xs text-muted-foreground hidden sm:inline-block">
              {demoMode ? "Viewing sample data. Toggle to connect real accounts." : "Connected to live data sources."}
            </span>
          </div>
          <div className="flex items-center gap-3 mt-3 sm:mt-0">
            <Label htmlFor="mode-toggle" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {demoMode ? "Go Live" : "Revert to Demo"}
            </Label>
            <Switch id="mode-toggle" checked={!demoMode} onCheckedChange={handleToggleChange} />
          </div>
        </div>

        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
          <div className="space-y-1">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground max-w-2xl">
              Your centralized AI command center for reviewer discovery, compliance, and asset management.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Export Report
            </Button>
            <Button className="gap-2 shadow-md hover:shadow-lg transition-shadow">
              <Plus className="h-4 w-4" />
              New Campaign
            </Button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} data-tour="tabs" className="space-y-8">
          <div className="border-b">
            <TabsList className="flex h-auto w-full justify-start gap-6 bg-transparent p-0">
              {["overview", "arc-distribution", "reviewer-analysis", "review-management"].map((tab) => (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  className="relative rounded-none border-b-2 border-transparent px-4 pb-4 pt-2 font-medium text-muted-foreground shadow-none transition-none data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none hover:text-foreground"
                >
                  <div className="flex items-center gap-2">
                    {tab === "overview" && <Activity className="h-4 w-4" />}
                    {tab === "arc-distribution" && <BookOpen className="h-4 w-4" />}
                    {tab === "reviewer-analysis" && <Brain className="h-4 w-4" />}
                    {tab === "review-management" && <MessageSquare className="h-4 w-4" />}
                    <span className="capitalize">{tab.replace("-", " ")}</span>
                  </div>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* OVERVIEW TAB */}
          <TabsContent value="overview" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* KPI Cards */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4" data-tour="stats-overview">
              {stats.map((stat) => (
                <Card
                  key={stat.label}
                  className="overflow-hidden border-l-4 border-l-primary/60 shadow-sm hover:shadow-md transition-all"
                >
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
                    <div className="rounded-full bg-primary/10 p-2 text-primary">
                      <stat.icon className="h-4 w-4" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold tracking-tight">{stat.value}</div>
                    <p
                      className={`text-xs mt-1 font-medium ${stat.changeType === "positive" ? "text-emerald-600" : stat.changeType === "negative" ? "text-red-600" : "text-muted-foreground"}`}
                    >
                      {stat.change} <span className="text-muted-foreground font-normal">from last week</span>
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              {/* Activity Feed */}
              <Card className="lg:col-span-2 border-none shadow-sm bg-card/50" data-tour="recent-activity">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">Recent Intelligence</CardTitle>
                      <CardDescription>Real-time updates from your campaigns and tracked reviewers</CardDescription>
                    </div>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Filter className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1">
                    {recentActivity.map((activity, index) => (
                      <div
                        key={index}
                        className="group flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-accent/50"
                      >
                        {activity.type === "review" && (
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                            <Star className="h-5 w-5" />
                          </div>
                        )}
                        {activity.type === "arc" && (
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                            <Send className="h-5 w-5" />
                          </div>
                        )}
                        {activity.type === "campaign" && (
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-600">
                            <Activity className="h-5 w-5" />
                          </div>
                        )}
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium leading-none">
                              {activity.type === "review" && `New Review: ${activity.rating} Stars`}
                              {activity.type === "arc" && `Distribution: ${activity.count} Copies`}
                              {activity.type === "campaign" && `Campaign ${activity.status}`}
                            </p>
                            <span className="text-xs text-muted-foreground">{activity.time}</span>
                          </div>
                          <p className="text-xs text-muted-foreground line-clamp-1">
                            {activity.book} {activity.platform ? `via ${activity.platform}` : ""}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card data-tour="quick-actions" className="h-fit">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Zap className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                    AI Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid gap-3">
                  <Button className="w-full justify-start h-auto py-3 text-left" variant="outline">
                    <div className="mr-3 rounded-full bg-primary/10 p-2 text-primary">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">Discover Reviewers</div>
                      <div className="text-xs text-muted-foreground">AI Matchmaking</div>
                    </div>
                  </Button>
                  <Button className="w-full justify-start h-auto py-3 text-left" variant="outline">
                    <div className="mr-3 rounded-full bg-blue-100 p-2 text-blue-600">
                      <Users className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">Superfan CRM</div>
                      <div className="text-xs text-muted-foreground">Manage network</div>
                    </div>
                  </Button>
                  <Button className="w-full justify-start h-auto py-3 text-left" variant="outline">
                    <div className="mr-3 rounded-full bg-purple-100 p-2 text-purple-600">
                      <Activity className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">Sentiment Check</div>
                      <div className="text-xs text-muted-foreground">Analyze reviews</div>
                    </div>
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row */}
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Campaign Performance</CardTitle>
                  <CardDescription>30-day conversion metrics</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">ARC Response Rate</span>
                      <span className="font-bold">67%</span>
                    </div>
                    <Progress value={67} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Review Conversion</span>
                      <span className="font-bold">34%</span>
                    </div>
                    <Progress value={34} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Average Rating</span>
                      <span className="font-bold">4.6★</span>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Platform Distribution</CardTitle>
                  <CardDescription>Review volume by source</CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  {[
                    { label: "Amazon", val: 65, color: "bg-orange-500" },
                    { label: "Goodreads", val: 25, color: "bg-amber-700" },
                    { label: "BookBub", val: 10, color: "bg-red-500" },
                  ].map((item) => (
                    <div key={item.label} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{item.label}</span>
                        <span className="text-muted-foreground">{item.val}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
                        <div className={`h-full ${item.color}`} style={{ width: `${item.val}%` }} />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* REVIEWER ANALYSIS TAB */}
          <TabsContent
            value="reviewer-analysis"
            className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500"
          >
            {/* Hero Section */}
            <div
              className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/10 p-8"
              data-tour="ai-discovery-hero"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Brain className="h-32 w-32" />
              </div>
              <div className="relative z-10">
                <h2 className="text-2xl font-bold tracking-tight mb-2">AI Reviewer Intelligence</h2>
                <p className="text-muted-foreground max-w-xl mb-6">
                  Paste a profile URL from YouTube, TikTok, or Instagram. Our AI will analyze their reviewing style,
                  predict their rating for your book, and generate a hyper-personalized outreach hook.
                </p>

                {/* Integrated Search Bar */}
                <div className="flex flex-col md:flex-row gap-2 max-w-3xl bg-background/80 backdrop-blur p-2 rounded-lg border shadow-sm">
                  <Select value={reviewerPlatform} onValueChange={setReviewerPlatform} disabled={analyzing}>
                    <SelectTrigger className="w-full md:w-[180px] border-none shadow-none focus:ring-0">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="youtube">YouTube</SelectItem>
                      <SelectItem value="instagram">Instagram</SelectItem>
                      <SelectItem value="tiktok">TikTok</SelectItem>
                      <SelectItem value="blog">Blog</SelectItem>
                    </SelectContent>
                  </Select>
                  <Separator orientation="vertical" className="hidden md:block h-6 self-center" />
                  <Input
                    placeholder={platformPlaceholders[reviewerPlatform]}
                    value={reviewerUrl}
                    onChange={(e) => setReviewerUrl(e.target.value)}
                    disabled={analyzing}
                    className="border-none shadow-none focus-visible:ring-0 flex-1"
                  />
                  <Button onClick={analyzeReviewer} disabled={analyzing} className="md:w-32">
                    {analyzing ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles className="mr-2 h-4 w-4" />
                    )}
                    {analyzing ? "Scanning" : "Analyze"}
                  </Button>
                </div>
              </div>
            </div>

            {/* Analysis Results */}
            {reviewerAnalysis && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold">Analysis Results</h3>
                    <p className="text-sm text-muted-foreground">
                      AI Confidence: <span className="text-emerald-600 font-bold">{reviewerAnalysis.confidence}%</span>
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="hidden sm:flex">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View Profile
                    </Button>
                    <Button size="sm">
                      <Plus className="mr-2 h-4 w-4" />
                      Add to CRM
                    </Button>
                  </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                  {/* Left Column: Profile Data */}
                  <Card className="lg:col-span-2 overflow-hidden">
                    <CardHeader className="bg-muted/30 pb-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-base mb-1">Reviewer Profile</CardTitle>
                          <div className="flex gap-2 mt-2">
                            {reviewerAnalysis.analysis?.primary_genres?.map((genre: string, i: number) => (
                              <Badge key={i} variant="secondary" className="font-normal">
                                {genre}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        {reviewerAnalysis.analysis?.genre_match_score !== undefined && (
                          <div className="text-right">
                            <div className="text-2xl font-bold text-primary">
                              {reviewerAnalysis.analysis.genre_match_score}%
                            </div>
                            <div className="text-xs text-muted-foreground">Match Score</div>
                          </div>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent className="pt-6 grid gap-6">
                      {/* Stats Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div className="p-3 rounded-lg bg-secondary/50 border">
                          <p className="text-xs text-muted-foreground mb-1">Writing Style</p>
                          <p className="font-medium capitalize text-sm">
                            {reviewerAnalysis.analysis?.writing_style || "N/A"}
                          </p>
                        </div>
                        <div className="p-3 rounded-lg bg-secondary/50 border">
                          <p className="text-xs text-muted-foreground mb-1">Response Time</p>
                          <p className="font-medium text-sm">
                            {reviewerAnalysis.analysis?.estimated_response_time || "N/A"}
                          </p>
                        </div>
                        <div className="p-3 rounded-lg bg-secondary/50 border">
                          <p className="text-xs text-muted-foreground mb-1">Accepts ARCs</p>
                          <p className="font-medium text-sm">
                            {reviewerAnalysis.analysis?.prefers_arcs ? "Yes" : "Unknown"}
                          </p>
                        </div>
                        <div className="p-3 rounded-lg bg-secondary/50 border">
                          <p className="text-xs text-muted-foreground mb-1">Reply Likelihood</p>
                          <p className="font-medium text-sm">
                            {reviewerAnalysis.analysis?.response_likelihood || "N/A"}%
                          </p>
                        </div>
                      </div>

                      {/* Hook */}
                      {reviewerAnalysis.actionableInsights?.hook && (
                        <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="h-4 w-4 text-primary" />
                            <span className="text-sm font-semibold text-primary">Suggested Outreach Hook</span>
                          </div>
                          <p className="text-sm italic text-foreground/80 leading-relaxed">
                            "{reviewerAnalysis.actionableInsights.hook}"
                          </p>
                        </div>
                      )}

                      {/* Evidence */}
                      {reviewerAnalysis.analysis?.evidence_summary && (
                        <div className="text-sm text-muted-foreground border-l-2 pl-4 italic">
                          Note: {reviewerAnalysis.analysis.evidence_summary}
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Right Column: Actionable Insights */}
                  <div className="space-y-6">
                    <Card className="h-full flex flex-col">
                      <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                          <Target className="h-4 w-4" />
                          Strategy Guide
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="flex-1 space-y-4">
                        {reviewerAnalysis.actionableInsights?.do && (
                          <div className="space-y-2">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-600 flex items-center gap-1">
                              <CheckCircle className="h-3 w-3" /> Do This
                            </h4>
                            <div className="space-y-2">
                              {reviewerAnalysis.actionableInsights.do.map((item: any, i: number) => (
                                <div
                                  key={i}
                                  className="rounded-md bg-emerald-50 dark:bg-emerald-950/30 p-2.5 text-xs text-emerald-900 dark:text-emerald-100 border border-emerald-100 dark:border-emerald-900"
                                >
                                  {typeof item === "string" ? item : item.action}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {reviewerAnalysis.actionableInsights?.dont && (
                          <div className="space-y-2 pt-2">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-red-600 flex items-center gap-1">
                              <AlertCircle className="h-3 w-3" /> Avoid This
                            </h4>
                            <div className="space-y-2">
                              {reviewerAnalysis.actionableInsights.dont.map((item: any, i: number) => (
                                <div
                                  key={i}
                                  className="rounded-md bg-red-50 dark:bg-red-950/30 p-2.5 text-xs text-red-900 dark:text-red-100 border border-red-100 dark:border-red-900"
                                >
                                  {typeof item === "string" ? item : item.action}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </CardContent>
                      <CardFooter className="pt-0">
                        <Button className="w-full gap-2">
                          <Send className="h-4 w-4" /> Generate Email
                        </Button>
                      </CardFooter>
                    </Card>
                  </div>
                </div>
              </div>
            )}
          </TabsContent>

          {/* ARC DISTRIBUTION TAB */}
          <TabsContent
            value="arc-distribution"
            className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500"
          >
            <div className="flex items-center justify-between" data-tour="active-campaigns">
              <h2 className="text-2xl font-bold tracking-tight">Active Campaigns</h2>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" /> Create Campaign
              </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {/* Campaign Card 1 */}
              <Card className="hover:border-primary/50 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                      Pre-Launch
                    </Badge>
                    <Settings className="h-4 w-4 text-muted-foreground cursor-pointer hover:text-foreground" />
                  </div>
                  <CardTitle className="text-lg">The Digital Dawn</CardTitle>
                  <CardDescription className="text-xs">Sci-Fi • Release: March 15</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>Distribution Progress</span>
                      <span className="font-medium">78%</span>
                    </div>
                    <Progress value={78} className="h-1.5" />
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t">
                    <div className="text-center">
                      <div className="text-lg font-bold">47</div>
                      <div className="text-[10px] uppercase text-muted-foreground font-medium">Sent</div>
                    </div>
                    <div className="text-center border-l border-r">
                      <div className="text-lg font-bold text-green-600">32</div>
                      <div className="text-[10px] uppercase text-muted-foreground font-medium">Opens</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-600">12</div>
                      <div className="text-[10px] uppercase text-muted-foreground font-medium">Reviews</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Campaign Card 2 */}
              <Card className="hover:border-primary/50 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                      Live
                    </Badge>
                    <Settings className="h-4 w-4 text-muted-foreground cursor-pointer hover:text-foreground" />
                  </div>
                  <CardTitle className="text-lg">Mystery Harbor</CardTitle>
                  <CardDescription className="text-xs">Mystery • Released: Feb 28</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>Distribution Progress</span>
                      <span className="font-medium">Complete</span>
                    </div>
                    <Progress value={100} className="h-1.5" />
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t">
                    <div className="text-center">
                      <div className="text-lg font-bold">85</div>
                      <div className="text-[10px] uppercase text-muted-foreground font-medium">Sent</div>
                    </div>
                    <div className="text-center border-l border-r">
                      <div className="text-lg font-bold text-green-600">67</div>
                      <div className="text-[10px] uppercase text-muted-foreground font-medium">Opens</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-600">34</div>
                      <div className="text-[10px] uppercase text-muted-foreground font-medium">Reviews</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* New Campaign Placeholder */}
              <Card className="border-dashed border-2 flex flex-col items-center justify-center p-6 text-center hover:bg-accent/50 transition-colors cursor-pointer group">
                <div className="rounded-full bg-secondary p-4 mb-4 group-hover:scale-110 transition-transform">
                  <Upload className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="font-medium mb-1">Upload New Title</h3>
                <p className="text-sm text-muted-foreground mb-4">Start a new secure ARC distribution</p>
                <Button variant="outline" size="sm">
                  Get Started
                </Button>
              </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card data-tour="reviewer-network" className="bg-gradient-to-br from-background to-accent/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    Superfan CRM
                  </CardTitle>
                  <CardDescription>Your proprietary owned asset of verified reviewers.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-background rounded-lg border">
                    <span className="text-sm">Total Contacts</span>
                    <span className="font-mono font-bold">342</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-background rounded-lg border">
                    <span className="text-sm">Active Superfans</span>
                    <span className="font-mono font-bold text-green-600">47</span>
                  </div>
                  <Button className="w-full" variant="secondary">
                    View CRM Database
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-blue-500" />
                    Compliance Co-Pilot
                  </CardTitle>
                  <CardDescription>Automated protection against spam & TOS violations.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-3">
                  <Button variant="outline" size="sm" className="h-auto py-3 flex flex-col gap-1 items-start">
                    <span className="font-semibold text-xs">Opt-In System</span>
                    <span className="text-[10px] text-muted-foreground font-normal">Manage Invites</span>
                  </Button>
                  <Button variant="outline" size="sm" className="h-auto py-3 flex flex-col gap-1 items-start">
                    <span className="font-semibold text-xs">Vetted Templates</span>
                    <span className="text-[10px] text-muted-foreground font-normal">Safe Outreach</span>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* REVIEW MANAGEMENT TAB */}
          <TabsContent
            value="review-management"
            className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500"
          >
            {/* Stats Hero */}
            <div className="grid gap-4 md:grid-cols-4" data-tour="review-tracking">
              <div className="rounded-xl border bg-card p-6 shadow-sm">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Star className="h-4 w-4" /> Total Reviews
                </div>
                <div className="text-3xl font-bold">834</div>
                <div className="text-xs text-green-600 mt-1 font-medium">+47 today</div>
              </div>
              <div className="rounded-xl border bg-card p-6 shadow-sm">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Activity className="h-4 w-4" /> Avg Rating
                </div>
                <div className="text-3xl font-bold">4.6</div>
                <div className="text-xs text-muted-foreground mt-1">Across all platforms</div>
              </div>
              <div className="rounded-xl border bg-card p-6 shadow-sm">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Target className="h-4 w-4" /> Positive Sentiment
                </div>
                <div className="text-3xl font-bold text-green-600">87%</div>
                <div className="text-xs text-muted-foreground mt-1">AI Analyzed</div>
              </div>
              <div className="rounded-xl border bg-card p-6 shadow-sm flex flex-col justify-center items-start gap-2">
                <Button variant="outline" className="w-full justify-between">
                  Export CSV <Download className="h-4 w-4 ml-2" />
                </Button>
                <p className="text-[10px] text-muted-foreground text-center w-full">Last updated: 2h ago</p>
              </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              <Card className="lg:col-span-2" data-tour="recent-reviews">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Review Stream</CardTitle>
                    <Select defaultValue="all">
                      <SelectTrigger className="w-[140px] h-8 text-xs">
                        <SelectValue placeholder="All Books" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Books</SelectItem>
                        <SelectItem value="b1">The Digital Dawn</SelectItem>
                        <SelectItem value="b2">Mystery Harbor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    {
                      book: "The Digital Dawn",
                      platform: "Amazon",
                      stars: 5,
                      text: "Absolutely captivating! The world-building is incredible...",
                      sentiment: 94,
                      user: "Sarah M.",
                      time: "2h ago",
                    },
                    {
                      book: "Mystery Harbor",
                      platform: "Goodreads",
                      stars: 4.5,
                      text: "Great cozy mystery with well-developed characters.",
                      sentiment: 78,
                      user: "BookLover42",
                      time: "5h ago",
                    },
                    {
                      book: "Romance Series #3",
                      platform: "BookBub",
                      stars: 5,
                      text: "This series keeps getting better! Perfect chemistry.",
                      sentiment: 91,
                      user: "RomanceReader",
                      time: "1d ago",
                    },
                  ].map((review, i) => (
                    <div key={i} className="rounded-lg border bg-card p-4 transition-all hover:shadow-md">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex gap-1 text-yellow-500">
                          {[...Array(5)].map((_, starI) => (
                            <Star
                              key={starI}
                              className={`h-3 w-3 ${starI < Math.floor(review.stars) ? "fill-current" : "text-muted-foreground/30"}`}
                            />
                          ))}
                        </div>
                        <Badge variant="outline" className="text-[10px] h-5">
                          {review.platform}
                        </Badge>
                      </div>
                      <h4 className="font-semibold text-sm mb-1">{review.book}</h4>
                      <p className="text-sm text-muted-foreground mb-3">"{review.text}"</p>
                      <div className="flex items-center justify-between pt-2 border-t">
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="secondary"
                            className="text-[10px] text-green-700 bg-green-50 border-green-200"
                          >
                            Positive ({review.sentiment}%)
                          </Badge>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {review.user} • {review.time}
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <div className="space-y-6">
                <Card data-tour="sentiment-analytics">
                  <CardHeader>
                    <CardTitle className="text-base">Sentiment Analysis</CardTitle>
                    <CardDescription>Aggregate review tone</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span>Positive</span>
                        <span className="font-bold text-green-600">87%</span>
                      </div>
                      <Progress value={87} className="h-1.5 [&>div]:bg-green-500 bg-green-100" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span>Neutral</span>
                        <span className="font-bold text-yellow-600">10%</span>
                      </div>
                      <Progress value={10} className="h-1.5 [&>div]:bg-yellow-500 bg-yellow-100" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span>Negative</span>
                        <span className="font-bold text-red-600">3%</span>
                      </div>
                      <Progress value={3} className="h-1.5 [&>div]:bg-red-500 bg-red-100" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Network Growth</CardTitle>
                    <CardDescription>New reviewers added</CardDescription>
                  </CardHeader>
                  <CardContent className="h-[150px] flex items-end justify-between px-2 gap-2">
                    {[30, 45, 35, 60, 55, 70, 85].map((h, i) => (
                      <div
                        key={i}
                        className="w-full bg-primary/20 hover:bg-primary/40 rounded-t-sm transition-colors relative group"
                        style={{ height: `${h}%` }}
                      >
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 text-xs font-bold transition-opacity">
                          {h}
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Upgrade Dialog */}
        <Dialog
          open={showUpgradeDialog}
          onOpenChange={async (open) => {
            setShowUpgradeDialog(open);
            if (!open && !demoMode) {
              const {
                data: { user },
              } = await supabase.auth.getUser();
              if (!user) return;
              setDemoMode(true);
              await supabase.from("profiles").update({ demo_mode: true }).eq("id", user.id);
            }
          }}
        >
          <DialogContent className="max-w-5xl overflow-hidden p-0 border-none bg-background">
            <div className="p-8 pb-0 text-center">
              <DialogTitle className="text-3xl font-bold tracking-tight mb-2">Activate Your AI Co-Pilot</DialogTitle>
              <DialogDescription className="text-base max-w-xl mx-auto">
                Choose the level of intelligence you need to scale your book marketing.
              </DialogDescription>
            </div>

            <div className="grid md:grid-cols-3 gap-6 p-8 overflow-y-auto max-h-[80vh]">
              {/* Scout */}
              <div className="rounded-xl border bg-card p-6 flex flex-col hover:border-primary/50 transition-all">
                <div className="mb-4">
                  <h3 className="font-bold text-xl">Scout</h3>
                  <div className="text-3xl font-bold mt-2">
                    $49<span className="text-sm font-normal text-muted-foreground">/mo</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">Essential AI-Data toolkit.</p>
                </div>
                <ul className="space-y-3 text-sm flex-1 mb-6">
                  <li className="flex gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 shrink-0" /> AI Reviewer Profiling
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 shrink-0" /> Prediction Engine
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 shrink-0" /> Unlimited Discovery
                  </li>
                </ul>
                <Button
                  variant="outline"
                  className="w-full"
                  disabled={checkoutLoading}
                  onClick={() => startCheckout("scout")}
                >
                  {checkoutLoading ? <Loader2 className="animate-spin h-4 w-4" /> : "Start Scouting"}
                </Button>
              </div>

              {/* Strategist */}
              <div className="rounded-xl border-2 border-primary bg-card p-6 flex flex-col relative shadow-xl shadow-primary/10">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                  Recommended
                </div>
                <div className="mb-4">
                  <h3 className="font-bold text-xl text-primary">Strategist</h3>
                  <div className="text-3xl font-bold mt-2">
                    $99<span className="text-sm font-normal text-muted-foreground">/mo</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">Complete Campaign Co-Pilot.</p>
                </div>
                <ul className="space-y-3 text-sm flex-1 mb-6">
                  <li className="flex gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 shrink-0" /> <b>Everything in Scout</b>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 shrink-0" /> Campaign Strategy Gen
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 shrink-0" /> Email Optimization
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 shrink-0" /> Sentiment Analysis
                  </li>
                </ul>
                <Button className="w-full" disabled={checkoutLoading} onClick={() => startCheckout("strategist")}>
                  {checkoutLoading ? <Loader2 className="animate-spin h-4 w-4" /> : "Get AI Strategist"}
                </Button>
              </div>

              {/* Agency */}
              <div className="rounded-xl border bg-card p-6 flex flex-col hover:border-primary/50 transition-all">
                <div className="mb-4">
                  <h3 className="font-bold text-xl">Agency</h3>
                  <div className="text-3xl font-bold mt-2">Custom</div>
                  <p className="text-sm text-muted-foreground mt-2">For teams & multiple authors.</p>
                </div>
                <ul className="space-y-3 text-sm flex-1 mb-6">
                  <li className="flex gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 shrink-0" /> Multi-User Access
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 shrink-0" /> Central Dashboard
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 shrink-0" /> API Integration
                  </li>
                </ul>
                <Button variant="outline" asChild className="w-full">
                  <a href="https://calendly.com/admin-neurobytelabs/arclium" target="_blank" rel="noopener noreferrer">
                    Contact Sales
                  </a>
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
};

export default Dashboard;
