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
  Zap,
  Search,
  ChevronRight,
  ShieldCheck,
  Mail,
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
        if (!pendingPlan) setSelectedTier(profile.selected_tier);
        if (profile.demo_mode === false) setDemoMode(false);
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
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    if (!newDemoMode) {
      await supabase.from("profiles").update({ demo_mode: false }).eq("id", user.id);
      setDemoMode(false);
      if (selectedTier) {
        await startCheckout(selectedTier);
      } else {
        setShowUpgradeDialog(true);
      }
    } else {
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
          description: "Toggle to 'Live Mode' when you're ready to start using real data.",
          position: "bottom",
          tab: "overview",
        },
        {
          target: '[data-tour="stats-overview"]',
          title: "Campaign Vitals",
          description: "Track discovered reviewers and tracked reviews in real-time.",
          position: "bottom",
          tab: "overview",
        },
        {
          target: '[data-tour="tabs"]',
          title: "Navigation",
          description: "Switch between Distribution, Analysis, and Management here.",
          position: "bottom",
          tab: "overview",
        },
        {
          target: '[data-tour="quick-actions"]',
          title: "AI Co-Pilot Actions",
          description: "Launch new discovery missions or analyze sentiment instantly.",
          position: "left",
          tab: "overview",
        },
        {
          target: '[data-tour="active-campaigns"]',
          title: "Active Campaigns",
          description: "Manage your book launches, ARCs, and open rates.",
          position: "top",
          tab: "arc-distribution",
        },
        {
          target: '[data-tour="ai-discovery-hero"]',
          title: "AI Discovery",
          description: "Scan the open web for reviewers that perfectly match your genre.",
          position: "bottom",
          tab: "arc-distribution",
        },
        {
          target: '[data-tour="reviewer-network"]',
          title: "Your Asset",
          description: "Build a permanent database of superfans you own.",
          position: "top",
          tab: "arc-distribution",
        },
        {
          target: '[data-tour="review-tracking"]',
          title: "Review Tracking",
          description: "Auto-monitor Amazon, Goodreads, and social media for new reviews.",
          position: "bottom",
          tab: "review-management",
        },
        {
          target: '[data-tour="recent-reviews"]',
          title: "Sentiment Analysis",
          description: "AI reads every review to determine true reader sentiment.",
          position: "top",
          tab: "review-management",
        },
        {
          target: '[data-tour="sentiment-analytics"]',
          title: "Global Vibes",
          description: "See the aggregate health of your book's reception.",
          position: "top",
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
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      label: "Reviews Tracked",
      value: "834",
      icon: Star,
      change: "+47",
      changeType: "positive",
      color: "text-yellow-500",
      bg: "bg-yellow-500/10",
    },
    {
      label: "Active Campaigns",
      value: "8",
      icon: Activity,
      change: "+2",
      changeType: "neutral",
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
    {
      label: "Superfan Network",
      value: "47",
      icon: Target,
      change: "+12",
      changeType: "positive",
      color: "text-green-500",
      bg: "bg-green-500/10",
    },
  ];

  const recentActivity = [
    { type: "review", book: "The Digital Dawn", platform: "Amazon", rating: 5, time: "2 hours ago" },
    { type: "arc", book: "Mystery Harbor", count: 12, time: "5 hours ago" },
    { type: "campaign", book: "Romance Series #3", status: "started", time: "1 day ago" },
    { type: "review", book: "Sci-Fi Adventure", platform: "Goodreads", rating: 4, time: "2 days ago" },
  ];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        <p className="text-muted-foreground animate-pulse">Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {demoMode && <GuidedTour steps={dashboardTourSteps} tourId="dashboard-intro" onTabChange={setActiveTab} />}

      <div className="flex-1 space-y-8 p-4 sm:p-8 max-w-[1600px] mx-auto">
        {/* Top Bar: Mode Toggle */}
        <div
          className="sticky top-4 z-30 mb-8 rounded-xl border border-primary/10 bg-background/80 backdrop-blur-md p-3 shadow-lg ring-1 ring-black/5"
          data-tour="demo-toggle"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 px-2">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full ${demoMode ? "bg-orange-100 text-orange-600" : "bg-green-100 text-green-600"}`}
              >
                {demoMode ? <Zap className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold leading-none">
                  {demoMode ? "Demo Mode Active" : "Live Production Mode"}
                </span>
                <span className="text-xs text-muted-foreground mt-1">
                  {demoMode ? "Using sample data. Upgrade to connect real accounts." : "All systems operational."}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Label htmlFor="mode-toggle" className="hidden sm:block text-xs font-medium text-muted-foreground">
                {demoMode ? "Switch to Live" : "Switch to Demo"}
              </Label>
              <Switch
                id="mode-toggle"
                checked={!demoMode}
                onCheckedChange={handleToggleChange}
                className="data-[state=checked]:bg-green-600"
              />
            </div>
          </div>
        </div>

        {/* Dashboard Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-2">
          <div className="space-y-1">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-foreground to-foreground/60 bg-clip-text">
              Command Center
            </h1>
            <p className="text-base text-muted-foreground max-w-2xl">
              Your AI Co-Pilot for reviewer discovery, compliance protection, and career asset building.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="shadow-sm hover:shadow-md transition-all">
              <Download className="mr-2 h-4 w-4" /> Export
            </Button>
            <Button className="shadow-md hover:shadow-lg transition-all shadow-primary/20">
              <Plus className="mr-2 h-4 w-4" /> New Campaign
            </Button>
          </div>
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} data-tour="tabs" className="space-y-8">
          <TabsList className="w-full justify-start h-14 bg-background/50 backdrop-blur-sm p-1 rounded-xl border border-border/50 shadow-sm overflow-x-auto">
            {[
              { id: "overview", label: "Overview", icon: Activity },
              { id: "arc-distribution", label: "ARC Distribution", icon: BookOpen },
              { id: "reviewer-analysis", label: "AI Analysis", icon: Brain },
              { id: "review-management", label: "Review Tracking", icon: MessageSquare },
            ].map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="flex-1 sm:flex-none min-w-[120px] rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md transition-all duration-300 py-2.5"
              >
                <div className="flex items-center gap-2">
                  <tab.icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </div>
              </TabsTrigger>
            ))}
          </TabsList>

          {/* ================= OVERVIEW TAB ================= */}
          <TabsContent value="overview" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Stats Overview */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4" data-tour="stats-overview">
              {stats.map((stat) => (
                <Card
                  key={stat.label}
                  className="border-border/50 hover:border-border transition-all hover:shadow-md bg-card/50 backdrop-blur-sm"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between space-y-0 pb-2">
                      <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                      <div className={`p-2 rounded-lg ${stat.bg}`}>
                        <stat.icon className={`h-4 w-4 ${stat.color}`} />
                      </div>
                    </div>
                    <div className="mt-2 flex items-baseline gap-2">
                      <h3 className="text-3xl font-bold tracking-tight">{stat.value}</h3>
                      <span
                        className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${
                          stat.changeType === "positive"
                            ? "bg-green-100 text-green-700"
                            : stat.changeType === "negative"
                              ? "bg-red-100 text-red-700"
                              : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {stat.change}
                      </span>
                    </div>
                    <div className="mt-4 h-1 w-full bg-secondary overflow-hidden rounded-full">
                      <div className="h-full bg-primary/50 w-[70%] rounded-full" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {/* Recent Activity Timeline */}
              <Card className="lg:col-span-2 border-border/50 shadow-sm" data-tour="recent-activity">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Recent Activity</CardTitle>
                      <CardDescription>Real-time updates from your ecosystem</CardDescription>
                    </div>
                    <Button variant="ghost" size="sm" className="h-8">
                      View All <ChevronRight className="ml-1 h-3 w-3" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="relative space-y-0 pl-4 border-l-2 border-muted">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="mb-6 relative pl-6 last:mb-0">
                        <span
                          className={`absolute -left-[21px] top-1 flex h-10 w-10 items-center justify-center rounded-full ring-4 ring-background ${
                            activity.type === "review"
                              ? "bg-green-100 text-green-600"
                              : activity.type === "arc"
                                ? "bg-blue-100 text-blue-600"
                                : "bg-purple-100 text-purple-600"
                          }`}
                        >
                          {activity.type === "review" && <Star className="h-4 w-4" />}
                          {activity.type === "arc" && <Send className="h-4 w-4" />}
                          {activity.type === "campaign" && <Rocket className="h-4 w-4" />}
                        </span>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between rounded-lg border bg-card/40 p-3 hover:bg-card transition-colors">
                          <div className="space-y-1">
                            {activity.type === "review" && (
                              <p className="font-medium">
                                New {activity.rating}-star review for{" "}
                                <span className="font-bold">"{activity.book}"</span>
                              </p>
                            )}
                            {activity.type === "arc" && (
                              <p className="font-medium">
                                Distributed {activity.count} ARCs for{" "}
                                <span className="font-bold">"{activity.book}"</span>
                              </p>
                            )}
                            {activity.type === "campaign" && (
                              <p className="font-medium">
                                Campaign {activity.status} for <span className="font-bold">"{activity.book}"</span>
                              </p>
                            )}
                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                              <Clock className="h-3 w-3" /> {activity.time}{" "}
                              {activity.platform && `• ${activity.platform}`}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions Grid */}
              <Card
                className="border-border/50 shadow-sm bg-gradient-to-br from-card to-secondary/10"
                data-tour="quick-actions"
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-yellow-500" />
                    AI Co-Pilot Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-3">
                  <Button
                    variant="outline"
                    className="h-auto py-3 justify-start bg-background/50 hover:bg-background border-dashed hover:border-solid group"
                  >
                    <div className="p-2 rounded-md bg-purple-100 text-purple-600 mr-3 group-hover:scale-110 transition-transform">
                      <Search className="h-4 w-4" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold">Discover Reviewers</div>
                      <div className="text-xs text-muted-foreground">Find new leads</div>
                    </div>
                  </Button>

                  <Button
                    variant="outline"
                    className="h-auto py-3 justify-start bg-background/50 hover:bg-background border-dashed hover:border-solid group"
                  >
                    <div className="p-2 rounded-md bg-blue-100 text-blue-600 mr-3 group-hover:scale-110 transition-transform">
                      <MessageSquare className="h-4 w-4" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold">Vetted Templates</div>
                      <div className="text-xs text-muted-foreground">Safe outreach</div>
                    </div>
                  </Button>

                  <Button
                    variant="outline"
                    className="h-auto py-3 justify-start bg-background/50 hover:bg-background border-dashed hover:border-solid group"
                  >
                    <div className="p-2 rounded-md bg-green-100 text-green-600 mr-3 group-hover:scale-110 transition-transform">
                      <Activity className="h-4 w-4" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold">Sentiment Check</div>
                      <div className="text-xs text-muted-foreground">Analyze health</div>
                    </div>
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Performance Overview */}
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Global ARC Conversion</CardTitle>
                  <CardDescription>Last 30 days aggregate data</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-muted-foreground">Response Rate</span>
                      <span className="font-bold">67%</span>
                    </div>
                    <Progress value={67} className="h-2.5 bg-secondary" indicatorColor="bg-blue-600" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-muted-foreground">Review Conversion</span>
                      <span className="font-bold">34%</span>
                    </div>
                    <Progress value={34} className="h-2.5 bg-secondary" indicatorColor="bg-green-600" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-muted-foreground">Average Rating</span>
                      <span className="font-bold">4.6★</span>
                    </div>
                    <Progress value={92} className="h-2.5 bg-secondary" indicatorColor="bg-yellow-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Platform Distribution</CardTitle>
                  <CardDescription>Review sources breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-5">
                    {[
                      { name: "Amazon", val: 65, color: "bg-orange-500" },
                      { name: "Goodreads", val: 25, color: "bg-amber-800" },
                      { name: "BookBub", val: 10, color: "bg-red-500" },
                    ].map((platform) => (
                      <div key={platform.name} className="flex items-center gap-4">
                        <div className={`w-2 h-8 rounded-full ${platform.color}`} />
                        <div className="flex-1 space-y-1">
                          <div className="flex justify-between items-center">
                            <span className="font-medium">{platform.name}</span>
                            <span className="text-sm font-bold">{platform.val}%</span>
                          </div>
                          <Progress value={platform.val} className="h-1.5" indicatorColor={platform.color} />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* ================= REVIEWER ANALYSIS TAB ================= */}
          <TabsContent
            value="reviewer-analysis"
            className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500"
          >
            {/* AI Hero Section */}
            <div
              className="rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 p-6 sm:p-10 text-white shadow-xl relative overflow-hidden"
              data-tour="ai-discovery-hero"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Brain className="w-64 h-64" />
              </div>
              <div className="relative z-10 max-w-2xl">
                <div className="flex items-center gap-2 mb-3 bg-white/20 w-fit px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm border border-white/20">
                  <Sparkles className="h-3 w-3" />
                  <span>AI-Powered Profiler</span>
                </div>
                <h2 className="text-3xl font-bold mb-2">The Open Ocean Discovery</h2>
                <p className="text-indigo-100 mb-6 text-lg">
                  Don't rely on rented marketplaces. Our AI scans the entire internet to build your private, owned asset
                  of superfan reviewers.
                </p>
                <div className="flex gap-4">
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold">1,847</span>
                    <span className="text-xs text-indigo-200 uppercase tracking-wider">Discovered</span>
                  </div>
                  <div className="w-px bg-indigo-400/50 h-10"></div>
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold">94%</span>
                    <span className="text-xs text-indigo-200 uppercase tracking-wider">Match Score</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Analysis Input Card */}
            <Card className="border-primary/20 shadow-lg overflow-hidden">
              <div className="h-1 w-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-primary"></div>
              <CardHeader className="bg-muted/30">
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5 text-primary" />
                  Analyze a Reviewer Profile
                </CardTitle>
                <CardDescription>
                  Enter a URL from YouTube, Instagram, TikTok, or a Blog. Our AI will predict their rating and generate
                  outreach hooks.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 space-y-2">
                    <Label>Reviewer Profile URL</Label>
                    <div className="relative">
                      <Input
                        placeholder={platformPlaceholders[reviewerPlatform]}
                        value={reviewerUrl}
                        onChange={(e) => setReviewerUrl(e.target.value)}
                        disabled={analyzing}
                        className="pl-10 h-12"
                      />
                      <div className="absolute left-3 top-3.5 text-muted-foreground">
                        <ExternalLink className="h-5 w-5" />
                      </div>
                    </div>
                  </div>
                  <div className="w-full md:w-48 space-y-2">
                    <Label>Platform</Label>
                    <Select value={reviewerPlatform} onValueChange={setReviewerPlatform} disabled={analyzing}>
                      <SelectTrigger className="h-12">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="youtube">YouTube</SelectItem>
                        <SelectItem value="instagram">Instagram</SelectItem>
                        <SelectItem value="tiktok">TikTok</SelectItem>
                        <SelectItem value="podcasts">Podcasts</SelectItem>
                        <SelectItem value="blog">Blog</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="w-full md:w-auto pt-8">
                    <Button
                      onClick={analyzeReviewer}
                      disabled={analyzing}
                      className="h-12 w-full md:w-auto px-8 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 shadow-lg transition-all"
                    >
                      {analyzing ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...
                        </>
                      ) : (
                        <>
                          <Sparkles className="mr-2 h-4 w-4" /> Analyze
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Analysis Results */}
            {reviewerAnalysis && (
              <div className="grid gap-6 lg:grid-cols-3 animate-in fade-in slide-in-from-bottom-8 duration-700">
                {/* Main Profile Dossier */}
                <Card className="lg:col-span-2 border-l-4 border-l-violet-500 shadow-md">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl">Reviewer Intelligence Dossier</CardTitle>
                        <CardDescription>
                          AI Confidence: <span className="text-primary font-bold">{reviewerAnalysis.confidence}%</span>
                        </CardDescription>
                      </div>
                      <Badge variant="outline" className="px-3 py-1 border-violet-200 bg-violet-50 text-violet-700">
                        Top Match
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6 pt-4">
                    {/* Genres */}
                    {reviewerAnalysis.analysis?.primary_genres && (
                      <div className="space-y-2">
                        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                          Preferred Genres
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {reviewerAnalysis.analysis.primary_genres.map((genre: string, i: number) => (
                            <Badge
                              key={i}
                              variant="secondary"
                              className="px-3 py-1 text-sm bg-secondary/50 hover:bg-secondary"
                            >
                              {genre}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Match Score */}
                    <div className="p-4 bg-muted/30 rounded-lg border border-border/50">
                      <div className="flex justify-between items-end mb-2">
                        <div className="space-y-1">
                          <h4 className="font-semibold text-sm">Genre Match Score</h4>
                          <p className="text-xs text-muted-foreground">
                            {reviewerAnalysis.analysis?.genre_match_explanation}
                          </p>
                        </div>
                        <span className="text-2xl font-bold text-primary">
                          {reviewerAnalysis.analysis.genre_match_score}%
                        </span>
                      </div>
                      <Progress
                        value={reviewerAnalysis.analysis.genre_match_score}
                        className="h-3"
                        indicatorColor="bg-primary"
                      />
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {[
                        { label: "Writing Style", val: reviewerAnalysis.analysis?.writing_style || "N/A" },
                        { label: "Turnaround", val: reviewerAnalysis.analysis?.estimated_response_time || "N/A" },
                        { label: "Accepts ARCs", val: reviewerAnalysis.analysis?.prefers_arcs ? "Yes" : "No" },
                        { label: "Reply Odds", val: `${reviewerAnalysis.analysis?.response_likelihood || 0}%` },
                      ].map((item, i) => (
                        <div key={i} className="flex flex-col p-3 rounded-lg bg-background border shadow-sm">
                          <span className="text-xs text-muted-foreground">{item.label}</span>
                          <span className="font-medium truncate capitalize">{item.val}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Actions & Insights */}
                <div className="space-y-6">
                  <Card className="shadow-md border-border/50">
                    <CardHeader>
                      <CardTitle className="text-base">Outreach Strategy</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button className="w-full justify-start bg-violet-600 hover:bg-violet-700 text-white">
                        <Send className="mr-2 h-4 w-4" /> Generate Personal Email
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Plus className="mr-2 h-4 w-4" /> Add to Campaign
                      </Button>
                      <Button variant="ghost" className="w-full justify-start text-muted-foreground">
                        <ExternalLink className="mr-2 h-4 w-4" /> View Original Profile
                      </Button>
                    </CardContent>
                  </Card>

                  {reviewerAnalysis.actionableInsights?.hook && (
                    <Card className="bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-bold text-orange-800 flex items-center gap-2">
                          <Zap className="h-4 w-4" /> The Perfect Hook
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm italic text-orange-900 leading-relaxed font-serif">
                          "{reviewerAnalysis.actionableInsights.hook}"
                        </p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
            )}
          </TabsContent>

          {/* ================= ARC DISTRIBUTION TAB ================= */}
          <TabsContent
            value="arc-distribution"
            className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500"
          >
            <div
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2"
              data-tour="active-campaigns"
            >
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Active Campaigns</h2>
                <p className="text-muted-foreground">Monitor your ARC distribution funnel.</p>
              </div>
              <Button>
                <Plus className="mr-2 h-4 w-4" /> Create New Campaign
              </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {/* Campaign Card 1 */}
              <Card className="group hover:shadow-lg transition-all duration-300 border-border/50 overflow-hidden">
                <div className="h-1.5 w-full bg-blue-500" />
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start">
                    <div className="h-12 w-8 bg-slate-200 rounded-sm shadow-sm flex-shrink-0 mr-3"></div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">The Digital Dawn</CardTitle>
                      <CardDescription>Sci-Fi • March 15</CardDescription>
                    </div>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                      Pre-Launch
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Distribution Goal</span>
                      <span className="font-medium">47 / 60</span>
                    </div>
                    <Progress value={78} className="h-2" indicatorColor="bg-blue-500" />
                  </div>

                  <div className="grid grid-cols-3 gap-2 py-2 border-t border-b border-border/50 bg-secondary/10 -mx-6 px-6">
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-600">47</div>
                      <div className="text-[10px] uppercase text-muted-foreground font-semibold">Sent</div>
                    </div>
                    <div className="text-center border-l border-r border-border/50">
                      <div className="text-lg font-bold text-green-600">32</div>
                      <div className="text-[10px] uppercase text-muted-foreground font-semibold">Opened</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-600">12</div>
                      <div className="text-[10px] uppercase text-muted-foreground font-semibold">Reviewed</div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="pt-2">
                  <Button variant="ghost" className="w-full text-sm text-muted-foreground hover:text-foreground">
                    View Details <ChevronRight className="ml-1 h-3 w-3" />
                  </Button>
                </CardFooter>
              </Card>

              {/* Campaign Card 2 */}
              <Card className="group hover:shadow-lg transition-all duration-300 border-border/50 overflow-hidden">
                <div className="h-1.5 w-full bg-green-500" />
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start">
                    <div className="h-12 w-8 bg-amber-100 rounded-sm shadow-sm flex-shrink-0 mr-3"></div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">Mystery Harbor</CardTitle>
                      <CardDescription>Cozy Mystery • Feb 28</CardDescription>
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100">
                      Live
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Distribution Goal</span>
                      <span className="font-medium text-green-600">Complete</span>
                    </div>
                    <Progress value={100} className="h-2" indicatorColor="bg-green-500" />
                  </div>

                  <div className="grid grid-cols-3 gap-2 py-2 border-t border-b border-border/50 bg-secondary/10 -mx-6 px-6">
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-600">85</div>
                      <div className="text-[10px] uppercase text-muted-foreground font-semibold">Sent</div>
                    </div>
                    <div className="text-center border-l border-r border-border/50">
                      <div className="text-lg font-bold text-green-600">67</div>
                      <div className="text-[10px] uppercase text-muted-foreground font-semibold">Opened</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-600">34</div>
                      <div className="text-[10px] uppercase text-muted-foreground font-semibold">Reviewed</div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="pt-2">
                  <Button variant="ghost" className="w-full text-sm text-muted-foreground hover:text-foreground">
                    View Details <ChevronRight className="ml-1 h-3 w-3" />
                  </Button>
                </CardFooter>
              </Card>

              {/* Add New Card */}
              <Card className="border-2 border-dashed border-muted hover:border-primary/50 transition-colors bg-secondary/5">
                <CardContent className="flex flex-col items-center justify-center h-full min-h-[300px] text-center p-6 space-y-4">
                  <div className="h-16 w-16 rounded-full bg-background border flex items-center justify-center shadow-sm">
                    <Upload className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Upload New Book</h3>
                    <p className="text-sm text-muted-foreground max-w-[200px] mx-auto mt-1">
                      Start a new ARC distribution campaign or upload a manuscript.
                    </p>
                  </div>
                  <Button className="mt-4">
                    <Plus className="mr-2 h-4 w-4" /> Upload
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* CRM Section */}
            <div className="grid gap-6 md:grid-cols-2" data-tour="reviewer-network">
              <Card className="bg-gradient-to-br from-slate-900 to-slate-800 text-white border-none shadow-xl">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Target className="h-5 w-5 text-green-400" />
                    Your Superfan CRM
                  </CardTitle>
                  <CardDescription className="text-slate-300">
                    Your proprietary database of reviewers who love your work.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="text-slate-400">Total Database</span>
                    <span className="text-3xl font-bold">342</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="text-slate-400">Identified Superfans</span>
                    <span className="text-3xl font-bold text-green-400">47</span>
                  </div>
                  <Button variant="secondary" className="w-full">
                    <Users className="mr-2 h-4 w-4" /> Access CRM
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Compliance & Safety</CardTitle>
                  <CardDescription>Automated opt-in verification included.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-green-50 hover:text-green-700 hover:border-green-200"
                  >
                    <ShieldCheck className="h-6 w-6 mb-1" />
                    <span>Opt-In Status</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200"
                  >
                    <Mail className="h-6 w-6 mb-1" />
                    <span>Templates</span>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* ================= REVIEW MANAGEMENT TAB ================= */}
          <TabsContent
            value="review-management"
            className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500"
          >
            {/* Tracking Hero */}
            <div className="grid gap-4 md:grid-cols-4 mb-4" data-tour="review-tracking">
              <Card className="bg-primary/5 border-primary/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Reviews</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">834</div>
                  <p className="text-xs text-green-600 mt-1">+47 this week</p>
                </CardContent>
              </Card>
              <Card className="bg-primary/5 border-primary/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Rating</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    4.6 <span className="text-sm font-normal text-muted-foreground">/ 5.0</span>
                  </div>
                  <div className="flex mt-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${i <= 4 ? "fill-yellow-500 text-yellow-500" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
              <Card
                className="md:col-span-2 bg-gradient-to-r from-green-50 to-emerald-50 border-green-100"
                data-tour="sentiment-analytics"
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-green-800">AI Sentiment Analysis</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center gap-4">
                  <div className="relative h-16 w-16 flex items-center justify-center rounded-full border-4 border-green-200">
                    <span className="font-bold text-green-700">87%</span>
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="font-medium text-green-900">Overwhelmingly Positive</p>
                    <p className="text-xs text-green-700">Your readers are responding well to character development.</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Filter Bar */}
            <div className="flex items-center justify-between gap-4 bg-background/50 p-2 rounded-lg border">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground ml-2" />
                <span className="text-sm font-medium">Filter Feed:</span>
              </div>
              <div className="flex gap-2">
                <Select defaultValue="all">
                  <SelectTrigger className="w-[140px] h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Books</SelectItem>
                    <SelectItem value="book1">The Digital Dawn</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="all">
                  <SelectTrigger className="w-[140px] h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Platforms</SelectItem>
                    <SelectItem value="amazon">Amazon</SelectItem>
                    <SelectItem value="goodreads">Goodreads</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Reviews Feed */}
            <div className="space-y-4" data-tour="recent-reviews">
              {[
                {
                  book: "The Digital Dawn",
                  rating: 5,
                  platform: "Amazon",
                  sentiment: 94,
                  user: "Sarah M.",
                  text: "Absolutely captivating! The world-building is incredible and the characters feel so real. I couldn't put it down.",
                  time: "2h ago",
                },
                {
                  book: "Mystery Harbor",
                  rating: 4,
                  platform: "Goodreads",
                  sentiment: 78,
                  user: "BookLover42",
                  text: "Great cozy mystery with well-developed characters. The pacing was a bit slow in the middle but the ending made up for it.",
                  time: "5h ago",
                },
                {
                  book: "Romance Series #3",
                  rating: 5,
                  platform: "BookBub",
                  sentiment: 91,
                  user: "RomanceReader",
                  text: "This series keeps getting better! The chemistry between the leads is perfect.",
                  time: "1d ago",
                },
              ].map((review, i) => (
                <Card key={i} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-5">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold text-lg">{review.book}</h4>
                            <Badge variant="outline" className="text-[10px] h-5">
                              {review.platform}
                            </Badge>
                          </div>
                          <span className="text-xs text-muted-foreground">{review.time}</span>
                        </div>

                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, stars) => (
                            <Star
                              key={stars}
                              className={`h-4 w-4 ${stars < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-200"}`}
                            />
                          ))}
                        </div>

                        <p className="text-sm text-foreground/80 leading-relaxed">"{review.text}"</p>

                        <div className="flex items-center gap-3 pt-2">
                          <div className="flex items-center gap-2 bg-green-50 px-2 py-1 rounded-full border border-green-100">
                            <div className="h-2 w-2 rounded-full bg-green-500" />
                            <span className="text-xs font-medium text-green-700">Positive ({review.sentiment}%)</span>
                          </div>
                          <span className="text-xs text-muted-foreground">by {review.user}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Upgrade Dialog - Styled */}
      <Dialog
        open={showUpgradeDialog}
        onOpenChange={async (open) => {
          setShowUpgradeDialog(open);
          if (!open && !demoMode) {
            const {
              data: { user },
            } = await supabase.auth.getUser();
            if (user) {
              setDemoMode(true);
              await supabase.from("profiles").update({ demo_mode: true }).eq("id", user.id);
            }
          }
        }}
      >
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-background">
          <div className="bg-slate-950 text-white p-6 sm:p-10 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">Upgrade Your AI Co-Pilot</h2>
            <p className="text-slate-400">Unlock the full power of the Strategist engine.</p>
          </div>

          <div className="p-6 sm:p-10 bg-slate-50">
            <div className="grid md:grid-cols-3 gap-6">
              {/* Pricing Cards implementation (kept functional logic, just cleaned up classes) */}
              {/* Scout */}
              <Card className="relative hover:shadow-lg transition-all">
                <CardHeader>
                  <CardTitle>Scout</CardTitle>
                  <div className="text-3xl font-bold mt-2">
                    $49<span className="text-base font-normal text-muted-foreground">/mo</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" /> <span>AI Profiling</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" /> <span>Discovery Engine</span>
                    </li>
                  </ul>
                  <Button variant="outline" className="w-full" onClick={() => startCheckout("scout")}>
                    Choose Scout
                  </Button>
                </CardContent>
              </Card>

              {/* Strategist */}
              <Card className="relative shadow-xl border-primary ring-1 ring-primary scale-105 z-10">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs px-3 py-1 rounded-full font-bold">
                  MOST POPULAR
                </div>
                <CardHeader>
                  <CardTitle className="text-primary">Strategist</CardTitle>
                  <div className="text-3xl font-bold mt-2">
                    $99<span className="text-base font-normal text-muted-foreground">/mo</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />{" "}
                      <span>
                        <b>Everything in Scout</b>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" /> <span>AI Email Writer</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" /> <span>Sentiment Analysis</span>
                    </li>
                  </ul>
                  <Button className="w-full" onClick={() => startCheckout("strategist")}>
                    Get Strategist
                  </Button>
                </CardContent>
              </Card>

              {/* Agency */}
              <Card className="relative hover:shadow-lg transition-all">
                <CardHeader>
                  <CardTitle>Agency</CardTitle>
                  <div className="text-2xl font-bold mt-2">Custom</div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" /> <span>Multi-User</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" /> <span>API Access</span>
                    </li>
                  </ul>
                  <Button variant="outline" className="w-full" asChild>
                    <a href="https://calendly.com/admin-neurobytelabs/arclium" target="_blank">
                      Contact Sales
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Dashboard;
