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
  Globe,
  Youtube,
  Instagram,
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

  // Mock Discovery State
  const [discoveryQuery, setDiscoveryQuery] = useState("");
  const [discoveryPlatform, setDiscoveryPlatform] = useState("all");

  const platformPlaceholders: Record<string, string> = {
    youtube: "https://www.youtube.com/@reviewerchannel",
    instagram: "https://www.instagram.com/bookreviewer",
    tiktok: "https://www.tiktok.com/@booktoker",
    podcasts: "https://www.example.com/podcast-page",
    blog: "https://www.bookblog.com/reviewer",
  };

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
        toast({ title: "Checkout cancelled", description: "You're back in demo mode." });
        window.history.replaceState({}, "", "/dashboard");
      } else if (checkoutStatus === "success") {
        sessionStorage.removeItem("checkoutInProgress");
        toast({ title: "Welcome!", description: "Your subscription is now active." });
        window.history.replaceState({}, "", "/dashboard");
      } else if (wasRedirectedToCheckout) {
        await supabase.from("profiles").update({ demo_mode: true }).eq("id", user.id);
        setDemoMode(true);
        sessionStorage.removeItem("checkoutInProgress");
        toast({ title: "Checkout not completed", description: "You're back in demo mode." });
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
      if (selectedTier) await startCheckout(selectedTier);
      else setShowUpgradeDialog(true);
    } else {
      await supabase.from("profiles").update({ demo_mode: true }).eq("id", user.id);
      setDemoMode(true);
      toast({ title: "Demo mode enabled", description: "You're back in demo mode" });
    }
  };

  const startCheckout = async (plan: string) => {
    try {
      setCheckoutLoading(true);
      const { data, error } = await supabase.functions.invoke("create-checkout", { body: { plan } });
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
      toast({ title: "Analysis Complete", description: `Reviewer analyzed with ${data.confidence}% confidence` });
    } catch (err: any) {
      console.error("Analysis error:", err);
      toast({
        title: "Analysis Failed",
        description: err.message || "Failed to analyze reviewer.",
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
          title: "Demo vs Live",
          description: "Switch between exploring sample data and running real campaigns.",
          position: "bottom",
        },
        {
          target: '[data-tour="stats-overview"]',
          title: "Campaign Metrics",
          description: "High-level view of your reviewer outreach performance.",
          position: "bottom",
        },
        {
          target: '[data-tour="tabs"]',
          title: "Workflow Tabs",
          description: "Discover reviewers, analyze profiles, send ARCs, and track reviews.",
          position: "bottom",
        },
      ]
    : [];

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
            {/* Updated Status Indicator */}
            <div
              className={`h-3 w-3 rounded-full shadow-sm transition-colors duration-500 ${demoMode ? "bg-orange-500 shadow-orange-500/50" : "bg-green-500 shadow-green-500/50"}`}
            />
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-foreground tracking-tight">
                {demoMode ? "Demo Mode" : "Live Mode"}
              </span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">
                {demoMode ? "System Visualizer" : "System Active"}
              </span>
            </div>
            <Separator orientation="vertical" className="h-8 mx-2 hidden sm:block" />
            <p className="text-xs text-muted-foreground hidden sm:block max-w-md">
              {demoMode
                ? "You are viewing sample data. Upgrade to Strategist to connect real accounts."
                : "All systems operational. Real-time tracking enabled."}
            </p>
          </div>
          <div className="flex items-center gap-3 mt-3 sm:mt-0">
            <Label htmlFor="mode-toggle" className="text-xs font-medium text-muted-foreground">
              {demoMode ? "GO LIVE" : "VIEW DEMO"}
            </Label>
            <Switch id="mode-toggle" checked={!demoMode} onCheckedChange={handleToggleChange} />
          </div>
        </div>

        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
          <div className="space-y-1">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">AI Co-Pilot for Reviewer Discovery & Compliance</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" /> Export
            </Button>
            <Button className="gap-2 shadow-md hover:shadow-lg transition-shadow bg-primary text-primary-foreground">
              <Plus className="h-4 w-4" /> New Campaign
            </Button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} data-tour="tabs" className="space-y-8">
          <div className="border-b">
            <TabsList className="flex h-auto w-full justify-start gap-6 bg-transparent p-0 overflow-x-auto">
              {[
                { id: "overview", label: "Overview", icon: Activity },
                { id: "discovery", label: "Discovery", icon: Globe },
                { id: "analysis", label: "Analysis", icon: Brain },
                { id: "arc-distribution", label: "ARC Distribution", icon: BookOpen },
                { id: "review-management", label: "Review Tracking", icon: Star },
              ].map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="relative rounded-none border-b-2 border-transparent px-4 pb-4 pt-2 font-medium text-muted-foreground shadow-none transition-none data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none hover:text-foreground whitespace-nowrap"
                >
                  <div className="flex items-center gap-2">
                    <tab.icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </div>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* --- OVERVIEW TAB --- */}
          <TabsContent value="overview" className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            {/* Stats Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4" data-tour="stats-overview">
              {[
                { label: "Reviewers Discovered", val: "1,847", change: "+156", icon: Users },
                { label: "Active Campaigns", val: "8", change: "+2", icon: Activity },
                { label: "Reviews Tracked", val: "834", change: "+47", icon: Star },
                { label: "Avg Response Rate", val: "67%", change: "+5%", icon: TrendingUp },
              ].map((s, i) => (
                <Card key={i} className="border-l-4 border-l-primary/50">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{s.label}</CardTitle>
                    <s.icon className="h-4 w-4 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{s.val}</div>
                    <p className="text-xs text-muted-foreground mt-1">
                      <span className="text-emerald-600 font-medium">{s.change}</span> this week
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              {/* Activity Feed */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-lg">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        icon: Star,
                        color: "bg-yellow-100 text-yellow-600",
                        text: "New 5-star review on Amazon",
                        sub: "The Digital Dawn • 2h ago",
                      },
                      {
                        icon: Send,
                        color: "bg-blue-100 text-blue-600",
                        text: "12 ARCs distributed",
                        sub: "Mystery Harbor • 5h ago",
                      },
                      {
                        icon: Users,
                        color: "bg-purple-100 text-purple-600",
                        text: "New Superfan identified",
                        sub: "Sarah M. (Instagram) • 1d ago",
                      },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-4 p-3 rounded-lg hover:bg-accent/50 transition-colors border border-transparent hover:border-border/50"
                      >
                        <div className={`p-2 rounded-full ${item.color}`}>
                          <item.icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{item.text}</p>
                          <p className="text-xs text-muted-foreground">{item.sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Zap className="h-4 w-4 text-yellow-500 fill-yellow-500" /> Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="outline" className="w-full justify-start text-left h-auto py-3">
                    <Search className="mr-2 h-4 w-4 text-primary" />
                    <div>
                      <div className="font-medium text-sm">Find Reviewers</div>
                      <div className="text-[10px] text-muted-foreground">AI Discovery</div>
                    </div>
                  </Button>
                  <Button variant="outline" className="w-full justify-start text-left h-auto py-3">
                    <Brain className="mr-2 h-4 w-4 text-purple-600" />
                    <div>
                      <div className="font-medium text-sm">Analyze Profile</div>
                      <div className="text-[10px] text-muted-foreground">Check fit</div>
                    </div>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* --- DISCOVERY TAB (NEW) --- */}
          <TabsContent value="discovery" className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div className="rounded-xl bg-gradient-to-r from-primary/10 via-background to-background border p-6">
              <div className="max-w-2xl space-y-4">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <Globe className="h-6 w-6 text-primary" /> The Open Ocean
                </h2>
                <p className="text-muted-foreground">
                  Scan millions of public profiles on YouTube, TikTok, Instagram, and Blogs to find reviewers who match
                  your book's genre.
                </p>
                <div className="flex gap-2 mt-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by genre (e.g. 'Sci-Fi', 'Romance') or keywords..."
                      className="pl-9"
                      value={discoveryQuery}
                      onChange={(e) => setDiscoveryQuery(e.target.value)}
                    />
                  </div>
                  <Select value={discoveryPlatform} onValueChange={setDiscoveryPlatform}>
                    <SelectTrigger className="w-[160px]">
                      <SelectValue placeholder="Platform" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Platforms</SelectItem>
                      <SelectItem value="youtube">YouTube</SelectItem>
                      <SelectItem value="tiktok">TikTok</SelectItem>
                      <SelectItem value="instagram">Instagram</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button>Search</Button>
                </div>
              </div>
            </div>

            {/* Mock Results Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                { name: "BooksAndCoffee", plat: "Instagram", match: 98, subs: "12k", genre: "Romance" },
                { name: "SciFi Explorer", plat: "YouTube", match: 94, subs: "45k", genre: "Sci-Fi" },
                { name: "The Cozy Nook", plat: "Blog", match: 89, subs: "5k", genre: "Mystery" },
                { name: "TokReads", plat: "TikTok", match: 85, subs: "120k", genre: "YA" },
                { name: "Fantasy Realm", plat: "YouTube", match: 82, subs: "22k", genre: "Fantasy" },
                { name: "ThrillerSeeker", plat: "Instagram", match: 78, subs: "8k", genre: "Thriller" },
              ].map((reviewer, i) => (
                <Card key={i} className="group hover:border-primary/50 transition-all">
                  <CardHeader className="flex flex-row items-start justify-between pb-2">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-xs font-bold">
                        {reviewer.name.substring(0, 2)}
                      </div>
                      <div>
                        <CardTitle className="text-base">{reviewer.name}</CardTitle>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          {reviewer.plat === "YouTube" && <Youtube className="h-3 w-3" />}
                          {reviewer.plat === "Instagram" && <Instagram className="h-3 w-3" />}
                          {reviewer.plat} • {reviewer.subs}
                        </div>
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className={`${reviewer.match > 90 ? "bg-green-50 text-green-700 border-green-200" : "bg-blue-50 text-blue-700 border-blue-200"}`}
                    >
                      {reviewer.match}% Match
                    </Badge>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-1 mb-4">
                      <Badge variant="secondary" className="text-[10px] font-normal">
                        {reviewer.genre}
                      </Badge>
                      <Badge variant="secondary" className="text-[10px] font-normal">
                        Active
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="sm" className="w-full">
                        View Profile
                      </Button>
                      <Button size="sm" className="w-full gap-1">
                        <Plus className="h-3 w-3" /> Add to CRM
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* --- ANALYSIS TAB --- */}
          <TabsContent value="analysis" className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Brain className="h-5 w-5 text-primary" />
                  <CardTitle>Deep Profile Analysis</CardTitle>
                </div>
                <CardDescription>
                  Paste a specific profile URL to analyze reviewing style, predict ratings, and generate hooks.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col md:flex-row gap-2">
                  <Select value={reviewerPlatform} onValueChange={setReviewerPlatform}>
                    <SelectTrigger className="w-[180px] bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="youtube">YouTube</SelectItem>
                      <SelectItem value="instagram">Instagram</SelectItem>
                      <SelectItem value="tiktok">TikTok</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    placeholder="https://..."
                    value={reviewerUrl}
                    onChange={(e) => setReviewerUrl(e.target.value)}
                    className="bg-background"
                  />
                  <Button onClick={analyzeReviewer} disabled={analyzing}>
                    {analyzing ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles className="mr-2 h-4 w-4" />
                    )}
                    Analyze
                  </Button>
                </div>

                {reviewerAnalysis && (
                  <div className="mt-6 rounded-lg border bg-background p-6 animate-in zoom-in-95">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-bold">Analysis Results</h3>
                      <Badge variant="outline" className="border-green-500 text-green-600 bg-green-50">
                        {reviewerAnalysis.confidence}% Confidence
                      </Badge>
                    </div>

                    <div className="grid gap-6 lg:grid-cols-2">
                      {/* Left: Profile Data */}
                      <div className="space-y-4">
                        <div className="rounded-lg border p-4 bg-secondary/20">
                          <div className="text-sm font-medium mb-2 text-muted-foreground">Key Metrics</div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <div className="text-2xl font-bold">{reviewerAnalysis.analysis?.genre_match_score}%</div>
                              <div className="text-xs text-muted-foreground">Genre Match</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold">
                                {reviewerAnalysis.analysis?.response_likelihood}%
                              </div>
                              <div className="text-xs text-muted-foreground">Reply Chance</div>
                            </div>
                          </div>
                        </div>

                        {reviewerAnalysis.actionableInsights?.hook && (
                          <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
                            <div className="flex items-center gap-2 mb-2 text-primary font-semibold text-sm">
                              <Sparkles className="h-3 w-3" /> AI Outreach Hook
                            </div>
                            <p className="text-sm italic opacity-90">"{reviewerAnalysis.actionableInsights.hook}"</p>
                          </div>
                        )}
                      </div>

                      {/* Right: Do's and Don'ts */}
                      <div className="grid gap-2">
                        <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-3">
                          <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase mb-2">
                            <CheckCircle className="h-3 w-3" /> Do This
                          </div>
                          <ul className="space-y-1">
                            {reviewerAnalysis.actionableInsights?.do?.map((item: any, i: number) => (
                              <li key={i} className="text-xs text-emerald-900">
                                • {typeof item === "string" ? item : item.action}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-lg border border-red-200 bg-red-50/50 p-3">
                          <div className="flex items-center gap-2 text-red-700 font-bold text-xs uppercase mb-2">
                            <AlertCircle className="h-3 w-3" /> Avoid This
                          </div>
                          <ul className="space-y-1">
                            {reviewerAnalysis.actionableInsights?.dont?.map((item: any, i: number) => (
                              <li key={i} className="text-xs text-red-900">
                                • {typeof item === "string" ? item : item.action}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* --- ARC DISTRIBUTION TAB --- */}
          <TabsContent value="arc-distribution" className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card className="border-l-4 border-l-blue-500">
                <CardHeader className="pb-2">
                  <Badge className="w-fit mb-2 bg-blue-100 text-blue-700 hover:bg-blue-100">Pre-Launch</Badge>
                  <CardTitle className="text-lg">The Digital Dawn</CardTitle>
                  <CardDescription>Sci-Fi • Release: March 15</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span className="font-bold">47/60 Sent</span>
                  </div>
                  <Progress value={78} />
                  <div className="flex justify-between pt-2 border-t text-center">
                    <div className="flex flex-col">
                      <span className="text-lg font-bold">32</span>
                      <span className="text-[10px] uppercase text-muted-foreground">Opens</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-lg font-bold text-purple-600">12</span>
                      <span className="text-[10px] uppercase text-muted-foreground">Reviews</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-dashed border-2 flex flex-col items-center justify-center p-6 hover:bg-secondary/20 transition-colors cursor-pointer">
                <div className="rounded-full bg-secondary p-3 mb-3">
                  <Upload className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="text-sm font-medium">Create New Campaign</div>
              </Card>
            </div>
          </TabsContent>

          {/* --- REVIEW MANAGEMENT TAB --- */}
          <TabsContent value="review-management" className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="bg-gradient-to-br from-card to-secondary/10">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Positive Sentiment</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600">87%</div>
                  <Progress value={87} className="h-1.5 mt-2 bg-green-100 [&>div]:bg-green-600" />
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Reviews</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">834</div>
                  <p className="text-xs text-muted-foreground mt-1">Across 3 platforms</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Latest Reviews</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[1, 2, 3].map((_, i) => (
                  <div key={i} className="border rounded-lg p-4">
                    <div className="flex justify-between mb-2">
                      <div className="flex gap-1 text-yellow-400">
                        <Star className="h-3 w-3 fill-current" />
                        <Star className="h-3 w-3 fill-current" />
                        <Star className="h-3 w-3 fill-current" />
                        <Star className="h-3 w-3 fill-current" />
                        <Star className="h-3 w-3 fill-current" />
                      </div>
                      <span className="text-xs text-muted-foreground">Amazon • 2h ago</span>
                    </div>
                    <p className="text-sm text-foreground/80 mb-2">
                      "This book was absolutely fantastic. The pacing was perfect..."
                    </p>
                    <Badge variant="outline" className="text-green-600 bg-green-50 border-green-200 text-[10px]">
                      Sentiment: Positive (94%)
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* UPGRADE DIALOG */}
        <Dialog open={showUpgradeDialog} onOpenChange={setShowUpgradeDialog}>
          <DialogContent className="max-w-5xl p-0 overflow-hidden">
            <div className="relative bg-secondary/30 py-8 sm:py-12">
              <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background opacity-50"></div>
              <div className="container relative mx-auto px-4">
                <div className="mb-6 sm:mb-8 text-center">
                  <h2 className="mb-3 sm:mb-4 text-2xl sm:text-3xl md:text-4xl font-bold px-2">
                    Simple, AI-First Pricing
                  </h2>
                  <p className="text-base sm:text-lg md:text-xl text-muted-foreground px-4">
                    Choose your level of AI assistance
                  </p>
                </div>
                <div className="mx-auto grid max-w-5xl gap-6 sm:gap-8 md:grid-cols-3">
                  {/* Scout Plan */}
                  <Card className="group relative overflow-hidden border-border/50 bg-gradient-card transition-all duration-500 hover:shadow-glow hover:border-primary/50">
                    <div className="relative">
                      <CardHeader>
                        <CardTitle>Scout</CardTitle>
                        <CardDescription className="text-muted-foreground">
                          Find & profile reviewers with AI precision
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
                              <b>50 Reviewer Discoveries</b>/month
                            </span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>
                              <b>AI Profile Analysis</b> (Pet peeves, style)
                            </span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>
                              <b>Success Predictions</b> (85% accuracy)
                            </span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>
                              <b>25 AI-Written Emails</b>/month
                            </span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>3 Active Campaigns</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>Reviewer CRM & Export</span>
                          </li>
                        </ul>
                        <Button
                          onClick={() => startCheckout("scout")}
                          variant="outline"
                          className="w-full"
                          disabled={checkoutLoading}
                        >
                          {checkoutLoading ? <Loader2 className="animate-spin h-4 w-4" /> : "Start With Scout"}
                        </Button>
                      </CardContent>
                    </div>
                  </Card>

                  {/* Strategist Plan */}
                  <Card className="group relative scale-105 overflow-visible border-2 border-primary bg-gradient-card shadow-glow shadow-primary/20 transition-all duration-500 hover:shadow-xl hover:shadow-primary/40 hover:border-primary">
                    <Badge className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2 transform rounded-full border-2 border-primary bg-background px-4 py-1.5 text-xs font-semibold text-primary shadow-glow">
                      <span className="inline-flex items-center gap-1">
                        <Sparkles className="h-3 w-3" /> Most Popular
                      </span>
                    </Badge>
                    <div className="relative">
                      <CardHeader className="pt-8">
                        <CardTitle>Strategist</CardTitle>
                        <CardDescription className="text-muted-foreground">
                          Your AI co-pilot runs the entire campaign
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
                              <b>200 Reviewer Discoveries</b>/month
                            </span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>
                              <b>100 AI-Written Emails</b>/month
                            </span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>
                              <b>Daily AI Tasks:</b> "Contact these 5 today"
                            </span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>
                              <b>AI Campaign Strategy</b> (Day-by-day plan)
                            </span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>Smart Follow-up Reminders</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>Unlimited Campaigns</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>Priority Support</span>
                          </li>
                        </ul>
                        <Button
                          onClick={() => startCheckout("strategist")}
                          className="mt-6 w-full"
                          disabled={checkoutLoading}
                        >
                          {checkoutLoading ? <Loader2 className="animate-spin h-4 w-4" /> : "Get Your AI Strategist →"}
                        </Button>
                      </CardContent>
                    </div>
                  </Card>

                  {/* Agency Plan */}
                  <Card className="group relative overflow-hidden border-border/50 bg-gradient-card transition-all duration-500 hover:shadow-glow hover:border-primary/50">
                    <div className="relative">
                      <CardHeader>
                        <CardTitle>Agency</CardTitle>
                        <CardDescription className="text-muted-foreground">
                          For teams managing multiple authors and titles.
                        </CardDescription>
                        <CardDescription className="text-2xl font-bold">Contact Sales</CardDescription>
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
                        <Button asChild className="mt-6 w-full">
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
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
};

export default Dashboard;
