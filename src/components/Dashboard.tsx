import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import GuidedTour, { TourStep } from "@/components/GuidedTour";
import {
  BookOpen,
  MessageSquare,
  TrendingUp,
  Upload,
  Star,
  Users,
  CheckCircle,
  Plus,
  Send,
  Activity,
  FileText,
  Filter,
  Download,
  Loader2,
  Sparkles,
  Brain,
  Rocket,
  ExternalLink,
  Search,
  Zap,
  ChevronRight,
  Bell,
  Copy,
  XCircle,
  Lightbulb,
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

  // --- Logic (Unchanged) ---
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

      if (checkoutStatus === "cancelled") {
        await supabase.from("profiles").update({ demo_mode: true }).eq("id", user.id);
        setDemoMode(true);
        toast({ title: "Checkout cancelled", description: "Reverted to demo mode." });
        window.history.replaceState({}, "", "/dashboard");
      } else if (checkoutStatus === "success") {
        toast({ title: "Welcome!", description: "Subscription active." });
        window.history.replaceState({}, "", "/dashboard");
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

      const { data: campaigns } = await supabase.from("campaigns").select("book_genre").eq("user_id", user.id).limit(1);
      if (campaigns && campaigns.length > 0) setUserBookGenre(campaigns[0].book_genre);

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
      if (selectedTier) startCheckout(selectedTier);
      else setShowUpgradeDialog(true);
    } else {
      await supabase.from("profiles").update({ demo_mode: true }).eq("id", user.id);
      setDemoMode(true);
      toast({ title: "Demo mode enabled" });
    }
  };

  const startCheckout = async (plan: string) => {
    try {
      setCheckoutLoading(true);
      const { data, error } = await supabase.functions.invoke("create-checkout", { body: { plan } });
      if (error) throw error;
      if (data?.url) window.location.href = data.url;
    } catch (err: any) {
      toast({ title: "Checkout failed", description: err.message, variant: "destructive" });
      setCheckoutLoading(false);
    }
  };

  const analyzeReviewer = async () => {
    if (!reviewerUrl.trim()) return toast({ title: "URL Required", variant: "destructive" });
    setAnalyzing(true);
    try {
      const { data, error } = await supabase.functions.invoke("ai-analyze-reviewer", {
        body: { reviewerUrl: reviewerUrl.trim(), platform: reviewerPlatform, bookGenre: userBookGenre || "Fiction" },
      });
      if (error) throw error;
      setReviewerAnalysis(data);
      toast({ title: "Analysis Complete" });
    } catch (err: any) {
      toast({ title: "Analysis Failed", description: err.message, variant: "destructive" });
    } finally {
      setAnalyzing(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copied!", description: "Hook copied to clipboard." });
  };

  const dashboardTourSteps: TourStep[] = demoMode
    ? [
        {
          target: '[data-tour="stats-overview"]',
          title: "Command Center",
          description: "Your high-level metrics at a glance.",
          position: "bottom",
          tab: "overview",
        },
        {
          target: '[data-tour="health-widget"]',
          title: "AI Health Check",
          description: "Our AI monitors your campaigns and suggests fixes.",
          position: "bottom",
          tab: "overview",
        },
        {
          target: '[data-tour="active-campaigns"]',
          title: "Campaigns",
          description: "Manage ARC distribution.",
          position: "top",
          tab: "arc-distribution",
        },
        {
          target: '[data-tour="ai-profiler"]',
          title: "Reviewer Profiler",
          description: "Analyze any reviewer URL instantly.",
          position: "top",
          tab: "reviewer-analysis",
        },
        {
          target: '[data-tour="actionable-insights"]',
          title: "Strategy Engine",
          description: "Get specific Do's, Don'ts, and Hooks for outreach.",
          position: "top",
          tab: "reviewer-analysis",
        },
      ]
    : [];

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader2 className="animate-spin h-8 w-8 text-primary" />
      </div>
    );

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-primary/20">
      {demoMode && <GuidedTour steps={dashboardTourSteps} tourId="dashboard-v3" onTabChange={setActiveTab} />}

      {/* --- Top Navigation Bar --- */}
      <div className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
              <span className="bg-gradient-to-tr from-primary to-purple-600 text-white p-1.5 rounded-lg shadow-sm">
                <Sparkles className="h-4 w-4" />
              </span>
              Arclium
            </h1>
            {/* Global Search Bar */}
            <div className="hidden md:flex items-center relative w-64 lg:w-96">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search reviewers, books, or campaigns..."
                className="pl-9 h-9 bg-muted/40 border-muted focus-visible:ring-1 focus-visible:ring-primary"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 border-2 border-background" />
            </Button>

            <Separator orientation="vertical" className="h-6 hidden sm:block" />

            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-2 text-xs font-medium bg-muted/50 px-3 py-1.5 rounded-full border">
                <span className={`h-2 w-2 rounded-full ${demoMode ? "bg-orange-400 animate-pulse" : "bg-green-500"}`} />
                {demoMode ? "Demo Mode" : "Live"}
              </div>
              <Switch checked={!demoMode} onCheckedChange={handleToggleChange} />
            </div>
          </div>
        </div>
      </div>

      {/* --- Main Content --- */}
      <div className="container flex-1 py-8 space-y-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <TabsList className="h-auto p-1 bg-muted/40 gap-1 rounded-lg">
              {[
                { id: "overview", label: "Overview", icon: Activity },
                { id: "arc-distribution", label: "Campaigns", icon: Rocket },
                { id: "reviewer-analysis", label: "AI Analysis", icon: Brain },
                { id: "review-management", label: "Reviews", icon: MessageSquare },
              ].map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="px-4 py-2 text-sm data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all"
                >
                  <div className="flex items-center gap-2">
                    <tab.icon className="h-4 w-4" />
                    {tab.label}
                  </div>
                </TabsTrigger>
              ))}
            </TabsList>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="h-9">
                <Download className="mr-2 h-4 w-4" /> Export
              </Button>
              <Button size="sm" className="h-9">
                <Plus className="mr-2 h-4 w-4" /> New Campaign
              </Button>
            </div>
          </div>

          {/* === TAB 1: OVERVIEW === */}
          <TabsContent value="overview" className="space-y-6 animate-in fade-in duration-300">
            {/* AI Health Widget */}
            <div
              className="rounded-lg border bg-gradient-to-r from-blue-50 to-indigo-50 p-4 flex items-start gap-4"
              data-tour="health-widget"
            >
              <div className="p-2 bg-blue-100 rounded-full text-blue-700 mt-1">
                <Lightbulb className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-blue-900">Campaign Health Insight</h4>
                <p className="text-sm text-blue-800 mt-1">
                  Your open rates for "The Digital Dawn" are excellent (68%), but review conversion is slightly below
                  average.
                  <span className="font-semibold underline cursor-pointer ml-1">Try sending a follow-up nudge?</span>
                </p>
              </div>
              <Button size="sm" variant="outline" className="bg-white/50 border-blue-200 text-blue-700 hover:bg-white">
                Fix It
              </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4" data-tour="stats-overview">
              {[
                { label: "Total Reviewers", val: "1,847", sub: "+156 new", icon: Users, color: "text-blue-600" },
                { label: "Active ARCs", val: "342", sub: "87% Delivered", icon: Send, color: "text-green-600" },
                { label: "Reviews Tracked", val: "834", sub: "+12 today", icon: Star, color: "text-yellow-600" },
                { label: "Avg Sentiment", val: "94%", sub: "Positive", icon: Activity, color: "text-purple-600" },
              ].map((stat, i) => (
                <Card key={i} className="hover:shadow-md transition-all border-muted/60">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between space-y-0 mb-2">
                      <span className="text-sm font-medium text-muted-foreground">{stat.label}</span>
                      <stat.icon className={`h-4 w-4 ${stat.color}`} />
                    </div>
                    <div className="text-2xl font-bold">{stat.val}</div>
                    <p className="text-xs text-muted-foreground mt-1">{stat.sub}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {/* Task List */}
              <Card className="md:col-span-1 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-base">Next Steps</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { task: "Approve 3 pending ARCs", urgent: true },
                    { task: "Review draft for 'Mystery Harbor'", urgent: false },
                    { task: "Connect Goodreads Account", urgent: false },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 pb-3 border-b last:border-0 last:pb-0">
                      <div className={`mt-1 h-2 w-2 rounded-full ${item.urgent ? "bg-red-500" : "bg-slate-300"}`} />
                      <span className="text-sm text-foreground/80">{item.task}</span>
                    </div>
                  ))}
                  <Button variant="ghost" className="w-full text-xs text-muted-foreground mt-2">
                    View All Tasks
                  </Button>
                </CardContent>
              </Card>

              {/* Activity Chart Placeholder */}
              <Card className="md:col-span-2 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-base">Engagement Overview</CardTitle>
                  <CardDescription>Emails opened vs Reviews posted (Last 30 Days)</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[200px] w-full bg-gradient-to-t from-muted/30 to-transparent rounded flex items-end justify-around p-4 gap-2">
                    {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                      <div
                        key={i}
                        className="w-full bg-primary/20 rounded-t hover:bg-primary/40 transition-colors relative group"
                      >
                        <div style={{ height: `${h}%` }} className="absolute bottom-0 w-full bg-primary rounded-t" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* === TAB 2: CAMPAIGNS === */}
          <TabsContent value="arc-distribution" className="space-y-6 animate-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center justify-between" data-tour="active-campaigns">
              <h2 className="text-lg font-semibold">Campaign Management</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {/* Campaign Cards with Cover Art Placeholders */}
              {[
                {
                  title: "The Digital Dawn",
                  genre: "Sci-Fi",
                  status: "Pre-Launch",
                  progress: 78,
                  sent: 47,
                  opened: 32,
                  reviews: 12,
                  color: "bg-blue-600",
                },
                {
                  title: "Mystery Harbor",
                  genre: "Mystery",
                  status: "Live",
                  progress: 100,
                  sent: 85,
                  opened: 67,
                  reviews: 34,
                  color: "bg-green-600",
                },
              ].map((camp, i) => (
                <Card key={i} className="overflow-hidden group hover:border-primary/50 transition-all">
                  <div className={`h-1.5 w-full ${camp.color}`} />
                  <CardContent className="p-6">
                    <div className="flex gap-4 mb-6">
                      <div className="w-16 h-24 bg-muted rounded shadow-inner flex items-center justify-center text-[10px] text-muted-foreground text-center p-1">
                        Book Cover
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg leading-tight">{camp.title}</h3>
                        <p className="text-xs text-muted-foreground mt-1">{camp.genre}</p>
                        <Badge variant="secondary" className="mt-2 text-[10px]">
                          {camp.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="space-y-1 mb-4">
                      <div className="flex justify-between text-xs font-medium">
                        <span>Distribution</span>
                        <span>{camp.progress}%</span>
                      </div>
                      <Progress value={camp.progress} className="h-1.5" />
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center border-t pt-4">
                      <div>
                        <div className="font-bold text-lg">{camp.sent}</div>
                        <div className="text-[10px] uppercase text-muted-foreground">Sent</div>
                      </div>
                      <div>
                        <div className="font-bold text-lg">{camp.opened}</div>
                        <div className="text-[10px] uppercase text-muted-foreground">Opened</div>
                      </div>
                      <div>
                        <div className="font-bold text-lg">{camp.reviews}</div>
                        <div className="text-[10px] uppercase text-muted-foreground">Reviews</div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="bg-muted/20 p-2">
                    <Button variant="ghost" className="w-full h-8 text-xs">
                      View Details
                    </Button>
                  </CardFooter>
                </Card>
              ))}
              <Card className="border-dashed flex flex-col items-center justify-center p-6 text-center hover:bg-muted/10 cursor-pointer transition-colors min-h-[300px]">
                <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mb-3">
                  <Plus className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="font-medium">Create Campaign</h3>
                <p className="text-sm text-muted-foreground">Upload a new book</p>
              </Card>
            </div>
          </TabsContent>

          {/* === TAB 3: AI ANALYSIS (Restored Features) === */}
          <TabsContent value="reviewer-analysis" className="space-y-8 animate-in slide-in-from-bottom-2 duration-300">
            {/* Search Hero */}
            <div
              className="bg-gradient-to-br from-card to-muted/20 rounded-xl p-8 border text-center space-y-6"
              data-tour="ai-profiler"
            >
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">Reviewer Intelligence Engine</h2>
                <p className="text-muted-foreground max-w-lg mx-auto">
                  Analyze any reviewer from YouTube, TikTok, or Blogs. Get a match score and a tailored outreach
                  strategy.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 max-w-xl mx-auto">
                <div className="relative flex-1">
                  <ExternalLink className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    className="pl-9 h-11 bg-background"
                    placeholder="Paste profile URL..."
                    value={reviewerUrl}
                    onChange={(e) => setReviewerUrl(e.target.value)}
                  />
                </div>
                <Select value={reviewerPlatform} onValueChange={setReviewerPlatform}>
                  <SelectTrigger className="w-[140px] h-11 bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="youtube">YouTube</SelectItem>
                    <SelectItem value="instagram">Instagram</SelectItem>
                    <SelectItem value="tiktok">TikTok</SelectItem>
                    <SelectItem value="blog">Blog</SelectItem>
                  </SelectContent>
                </Select>
                <Button className="h-11 px-6" onClick={analyzeReviewer} disabled={analyzing}>
                  {analyzing ? <Loader2 className="animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                  Analyze
                </Button>
              </div>
            </div>

            {reviewerAnalysis && (
              <div className="grid gap-6 lg:grid-cols-3">
                {/* Left Column: Stats */}
                <div className="lg:col-span-1 space-y-6">
                  <Card className="border-l-4 border-l-primary">
                    <CardHeader>
                      <CardTitle>Match Score</CardTitle>
                      <CardDescription>Based on genre & history</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-4xl font-bold text-primary mb-2">
                        {reviewerAnalysis.analysis?.genre_match_score}%
                      </div>
                      <Progress value={reviewerAnalysis.analysis?.genre_match_score} className="h-2 mb-4" />
                      <div className="flex flex-wrap gap-2">
                        {reviewerAnalysis.analysis?.primary_genres?.map((g: string, i: number) => (
                          <Badge key={i} variant="secondary">
                            {g}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Response Likelihood</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{reviewerAnalysis.analysis?.response_likelihood}%</div>
                      <p className="text-xs text-muted-foreground mt-1">Usually replies in 3-5 days</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column: Actionable Insights (Restored) */}
                <div className="lg:col-span-2 space-y-6" data-tour="actionable-insights">
                  {/* Battle Plan Card */}
                  <Card className="shadow-md">
                    <CardHeader className="bg-muted/20 border-b pb-4">
                      <div className="flex items-center gap-2">
                        <Zap className="h-5 w-5 text-orange-500" />
                        <CardTitle>Outreach Battle Plan</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-6 grid sm:grid-cols-2 gap-6">
                      {/* Do's */}
                      <div>
                        <h4 className="font-semibold text-green-700 flex items-center gap-2 mb-3">
                          <CheckCircle className="h-4 w-4" /> The Do's
                        </h4>
                        <ul className="space-y-3">
                          {reviewerAnalysis.actionableInsights?.do?.map((item: any, i: number) => (
                            <li key={i} className="text-sm text-foreground/80 flex items-start gap-2">
                              <span className="block h-1.5 w-1.5 rounded-full bg-green-500 mt-1.5 shrink-0" />
                              {typeof item === "string" ? item : item.action}
                            </li>
                          ))}
                        </ul>
                      </div>
                      {/* Don'ts */}
                      <div>
                        <h4 className="font-semibold text-red-600 flex items-center gap-2 mb-3">
                          <XCircle className="h-4 w-4" /> The Don'ts
                        </h4>
                        <ul className="space-y-3">
                          {reviewerAnalysis.actionableInsights?.dont?.map((item: any, i: number) => (
                            <li key={i} className="text-sm text-foreground/80 flex items-start gap-2">
                              <span className="block h-1.5 w-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                              {typeof item === "string" ? item : item.action}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>

                  {/* The Hook */}
                  <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-100">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-bold text-blue-800 flex justify-between items-center">
                        <span>Suggested Opening Hook</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-6 w-6 p-0 hover:bg-blue-100"
                          onClick={() => copyToClipboard(reviewerAnalysis.actionableInsights?.hook)}
                        >
                          <Copy className="h-3 w-3 text-blue-600" />
                        </Button>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-blue-900 italic leading-relaxed">
                        "{reviewerAnalysis.actionableInsights?.hook}"
                      </p>
                    </CardContent>
                  </Card>

                  <div className="flex gap-3">
                    <Button className="flex-1">
                      <Send className="mr-2 h-4 w-4" /> Draft Email
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Plus className="mr-2 h-4 w-4" /> Add to List
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </TabsContent>

          {/* === TAB 4: REVIEWS === */}
          <TabsContent value="review-management" className="space-y-6 animate-in slide-in-from-bottom-2 duration-300">
            {/* Sentiment Dashboard */}
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="bg-green-50 border-green-100">
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-green-700">Positive Sentiment</p>
                    <p className="text-3xl font-bold text-green-800">87%</p>
                  </div>
                  <div className="h-10 w-10 rounded-full bg-green-200 flex items-center justify-center text-green-700">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Avg Rating</p>
                    <p className="text-3xl font-bold">4.6</p>
                  </div>
                  <div className="flex text-yellow-500">
                    <Star className="fill-current h-4 w-4" />
                    <Star className="fill-current h-4 w-4" />
                    <Star className="fill-current h-4 w-4" />
                    <Star className="fill-current h-4 w-4" />
                    <Star className="h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Reviews</p>
                    <p className="text-3xl font-bold">834</p>
                  </div>
                  <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                    <MessageSquare className="h-5 w-5 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex gap-4 items-center">
              <Input placeholder="Search reviews..." className="max-w-sm" />
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" /> Filter
              </Button>
            </div>

            <div className="space-y-4">
              {[
                {
                  book: "The Digital Dawn",
                  user: "Sarah M.",
                  text: "The world building was incredible. I felt like I was there.",
                  rating: 5,
                  time: "2h ago",
                  platform: "Amazon",
                },
                {
                  book: "Mystery Harbor",
                  user: "John D.",
                  text: "Good story but the ending felt rushed.",
                  rating: 4,
                  time: "5h ago",
                  platform: "Goodreads",
                },
                {
                  book: "The Digital Dawn",
                  user: "Mike R.",
                  text: "Best sci-fi I've read all year.",
                  rating: 5,
                  time: "1d ago",
                  platform: "BookBub",
                },
              ].map((review, i) => (
                <Card key={i} className="hover:bg-muted/20 transition-colors">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-semibold text-sm">{review.book}</h4>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Badge variant="outline" className="text-[10px] h-5">
                            {review.platform}
                          </Badge>
                          <span>{review.time}</span>
                        </div>
                      </div>
                      <div className="flex text-yellow-500">
                        {[...Array(5)].map((_, s) => (
                          <Star key={s} className={`h-3 w-3 ${s < review.rating ? "fill-current" : "text-muted"}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-foreground/80">"{review.text}"</p>
                    <p className="text-xs text-muted-foreground mt-2 font-medium">- {review.user}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* --- Upgrade Dialog --- */}
        <Dialog open={showUpgradeDialog} onOpenChange={setShowUpgradeDialog}>
          <DialogContent className="max-w-4xl">
            <DialogHeader className="text-center pb-4">
              <DialogTitle className="text-3xl font-bold">Upgrade your Co-Pilot</DialogTitle>
              <DialogDescription className="text-lg">Get full access to the AI Strategist Engine</DialogDescription>
            </DialogHeader>
            <div className="grid md:grid-cols-3 gap-6">
              <Card onClick={() => startCheckout("scout")} className="cursor-pointer hover:border-primary">
                <CardHeader>
                  <CardTitle>Scout ($49)</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Basic profiling & discovery.</p>
                </CardContent>
              </Card>
              <Card
                onClick={() => startCheckout("strategist")}
                className="cursor-pointer border-primary bg-primary/5 relative"
              >
                <div className="absolute top-0 right-0 bg-primary text-white text-xs px-2 py-1 rounded-bl">
                  Best Value
                </div>
                <CardHeader>
                  <CardTitle className="text-primary">Strategist ($99)</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Full AI Analysis, Hooks & Strategy.</p>
                </CardContent>
              </Card>
              <Card className="cursor-pointer hover:border-primary">
                <CardHeader>
                  <CardTitle>Agency</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Custom solutions for teams.</p>
                </CardContent>
              </Card>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default Dashboard;
