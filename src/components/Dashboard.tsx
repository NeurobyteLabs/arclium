import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import GuidedTour, { TourStep } from "@/components/GuidedTour";
import {
  BookOpen,
  MessageSquare,
  TrendingUp,
  Upload,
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
  ChevronRight,
  MoreHorizontal,
  Award,
  BookMarked,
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

  // --- Logic remains identical to ensure functionality ---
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
        toast({ title: "Checkout cancelled", description: "Reverted to demo mode." });
        window.history.replaceState({}, "", "/dashboard");
      } else if (checkoutStatus === "success") {
        sessionStorage.removeItem("checkoutInProgress");
        toast({ title: "Welcome!", description: "Subscription active." });
        window.history.replaceState({}, "", "/dashboard");
      } else if (wasRedirectedToCheckout) {
        await supabase.from("profiles").update({ demo_mode: true }).eq("id", user.id);
        setDemoMode(true);
        sessionStorage.removeItem("checkoutInProgress");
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

  const handleUpgradeDialogChange = async (open: boolean) => {
    setShowUpgradeDialog(open);
    // If closing the dialog without checkout, revert to demo mode
    if (!open && demoMode === false && !checkoutLoading) {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        await supabase.from("profiles").update({ demo_mode: true }).eq("id", user.id);
        setDemoMode(true);
        toast({ title: "Reverted to demo mode", description: "No plan selected" });
      }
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
      }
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

  // --- Tour Steps ---
  const dashboardTourSteps: TourStep[] = demoMode
    ? [
        {
          target: '[data-tour="demo-toggle"]',
          title: "Live/Demo Toggle",
          description: "Switch between sample data and your live campaigns.",
          position: "bottom",
          tab: "overview",
        },
        {
          target: '[data-tour="stats-overview"]',
          title: "Key Metrics",
          description: "Your high-level campaign health at a glance.",
          position: "bottom",
          tab: "overview",
        },
        {
          target: '[data-tour="tabs"]',
          title: "Navigation",
          description: "Access Campaigns, AI Tools, and Reviews.",
          position: "bottom",
          tab: "overview",
        },
        {
          target: '[data-tour="active-campaigns"]',
          title: "Campaign Hub",
          description: "Manage ARC distribution from here.",
          position: "top",
          tab: "arc-distribution",
        },
        {
          target: '[data-tour="ai-profiler"]',
          title: "AI Profiler",
          description: "Analyze any reviewer's online presence instantly.",
          position: "top",
          tab: "reviewer-analysis",
        },
        {
          target: '[data-tour="sentiment-dashboard"]',
          title: "Sentiment Engine",
          description: "AI-driven analysis of your reader feedback.",
          position: "left",
          tab: "review-management",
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
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {demoMode && <GuidedTour steps={dashboardTourSteps} tourId="dashboard-v2" onTabChange={setActiveTab} />}

      {/* --- Top Navigation Bar --- */}
      <div className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
              <span className="bg-primary/10 p-1.5 rounded-lg">
                <Sparkles className="h-5 w-5 text-primary" />
              </span>
              Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-4" data-tour="demo-toggle">
            <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-full border">
              <span className={`h-2 w-2 rounded-full ${demoMode ? "bg-orange-400 animate-pulse" : "bg-green-500"}`} />
              {demoMode ? "Demo Mode" : "Live Mode"}
            </div>
            <Switch checked={!demoMode} onCheckedChange={handleToggleChange} aria-label="Toggle Mode" />
            <Separator orientation="vertical" className="h-6" />
            <Button size="sm" variant="default" className="shadow-sm">
              <Plus className="h-4 w-4 mr-2" /> New Campaign
            </Button>
          </div>
        </div>
      </div>

      {/* --- Main Content --- */}
      <div className="container flex-1 py-8 space-y-8">
        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8" data-tour="tabs">
          <div className="flex items-center justify-between">
            <TabsList className="h-auto p-0 bg-transparent gap-6 border-b w-full justify-start rounded-none">
              {[
                { id: "overview", label: "Overview", icon: Activity },
                { id: "arc-distribution", label: "Campaigns", icon: Rocket },
                { id: "reviewer-analysis", label: "AI Analysis", icon: Brain },
                { id: "review-management", label: "Review Tracking", icon: MessageSquare },
              ].map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="relative h-12 rounded-none border-b-2 border-transparent bg-transparent px-4 pb-3 pt-2 font-medium text-muted-foreground shadow-none transition-none data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none hover:text-foreground"
                >
                  <div className="flex items-center gap-2">
                    <tab.icon className="h-4 w-4" />
                    {tab.label}
                  </div>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* === TAB 1: OVERVIEW === */}
          <TabsContent value="overview" className="space-y-6 animate-in fade-in duration-300">
            {/* Bento Grid Stats */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4" data-tour="stats-overview">
              <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-blue-500/10 via-card to-card hover:shadow-lg transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Reviewers Found</CardTitle>
                  <div className="p-2 rounded-lg bg-blue-500/10">
                    <Users className="h-4 w-4 text-blue-400" />
                  </div>
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="text-3xl font-bold">1,847</div>
                  <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3 text-emerald-500" />
                    <span className="text-emerald-500 font-semibold">+156</span> this week
                  </p>
                </CardContent>
              </Card>
              
              <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-emerald-500/10 via-card to-card hover:shadow-lg transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Response Rate</CardTitle>
                  <div className="p-2 rounded-lg bg-emerald-500/10">
                    <Send className="h-4 w-4 text-emerald-400" />
                  </div>
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="text-3xl font-bold">67%</div>
                  <Progress value={67} className="h-2 mt-3" indicatorColor="bg-emerald-500" />
                </CardContent>
              </Card>
              
              <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-purple-500/10 via-card to-card hover:shadow-lg transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Reviews Tracked</CardTitle>
                  <div className="p-2 rounded-lg bg-purple-500/10">
                    <BookMarked className="h-4 w-4 text-purple-400" />
                  </div>
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="text-3xl font-bold">834</div>
                  <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3 text-emerald-500" />
                    <span className="text-emerald-500 font-semibold">+47</span> post-launch
                  </p>
                </CardContent>
              </Card>
              
              <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-amber-500/10 via-card to-card hover:shadow-lg transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Avg Sentiment</CardTitle>
                  <div className="p-2 rounded-lg bg-amber-500/10">
                    <Activity className="h-4 w-4 text-amber-400" />
                  </div>
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="text-3xl font-bold">94%</div>
                  <p className="text-xs text-muted-foreground mt-2">Positive Reception</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-7">
              {/* Activity Feed */}
              <Card className="md:col-span-4 lg:col-span-5 border-0 bg-gradient-to-br from-card via-card to-muted/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Activity className="h-5 w-5 text-primary" />
                        Recent Activity
                      </CardTitle>
                      <CardDescription className="mt-1">Real-time updates across your campaigns</CardDescription>
                    </div>
                    <Button variant="ghost" size="sm" className="text-xs">
                      View All <ChevronRight className="h-3 w-3 ml-1" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        icon: Award,
                        color: "text-amber-400",
                        bg: "bg-gradient-to-br from-amber-500/10 to-amber-500/5",
                        border: "border-amber-500/20",
                        title: "Excellent Review Received",
                        desc: "The Digital Dawn received a top rating on Amazon",
                        time: "2h ago",
                      },
                      {
                        icon: Send,
                        color: "text-blue-400",
                        bg: "bg-gradient-to-br from-blue-500/10 to-blue-500/5",
                        border: "border-blue-500/20",
                        title: "ARC Batch Sent",
                        desc: "12 new copies of Mystery Harbor distributed",
                        time: "5h ago",
                      },
                      {
                        icon: Rocket,
                        color: "text-purple-400",
                        bg: "bg-gradient-to-br from-purple-500/10 to-purple-500/5",
                        border: "border-purple-500/20",
                        title: "Campaign Launched",
                        desc: "Romance Series #3 is now active",
                        time: "1d ago",
                      },
                    ].map((item, i) => (
                      <div key={i} className={`flex items-start gap-4 p-4 rounded-lg border ${item.border} ${item.bg} group hover:scale-[1.02] transition-all duration-200`}>
                        <div className={`mt-0.5 rounded-lg p-2.5 ${item.bg} border ${item.border}`}>
                          <item.icon className={`h-4 w-4 ${item.color}`} />
                        </div>
                        <div className="flex-1 space-y-1">
                          <p className="text-sm font-semibold leading-none group-hover:text-primary transition-colors">
                            {item.title}
                          </p>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>
                        <span className="text-xs text-muted-foreground tabular-nums font-mono">{item.time}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="md:col-span-3 lg:col-span-2 border-0 bg-gradient-to-br from-primary/5 via-card to-card">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Zap className="h-5 w-5 text-primary" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full justify-start bg-background/50 hover:bg-primary/10 hover:border-primary/50 transition-all group"
                    onClick={() => setActiveTab("reviewer-analysis")}
                  >
                    <Search className="mr-2 h-4 w-4 text-primary group-hover:scale-110 transition-transform" /> 
                    Discover Reviewers
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-background hover:bg-muted">
                    <FileText className="mr-2 h-4 w-4 text-green-500" /> Compliance Templates
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-background hover:bg-muted">
                    <TrendingUp className="mr-2 h-4 w-4 text-purple-500" /> Network Report
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-background hover:bg-muted">
                    <Download className="mr-2 h-4 w-4 text-orange-500" /> Export Data
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* === TAB 2: CAMPAIGNS === */}
          <TabsContent value="arc-distribution" className="space-y-6 animate-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center justify-between" data-tour="active-campaigns">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Active Campaigns</h2>
                <p className="text-muted-foreground">Manage distribution and track open rates.</p>
              </div>
              <Button>
                <Plus className="h-4 w-4 mr-2" /> New Book
              </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {/* Campaign Card 1 */}
              <Card className="overflow-hidden shadow-md border-muted/60 hover:border-primary/50 transition-colors group">
                <div className="h-1 bg-blue-500 w-full" />
                <CardContent className="p-6">
                  <div className="flex gap-4 mb-4">
                    <div className="w-16 h-24 bg-muted rounded border flex items-center justify-center text-xs text-muted-foreground">
                      Cover
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-lg">The Digital Dawn</h3>
                        <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                          Pre-Launch
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Sci-Fi • March 15</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">47 / 60</span>
                      </div>
                      <Progress value={78} className="h-2" />
                    </div>

                    <div className="grid grid-cols-3 divide-x border-t pt-4">
                      <div className="text-center">
                        <div className="text-xl font-bold text-foreground">47</div>
                        <div className="text-[10px] uppercase text-muted-foreground font-bold">Sent</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-foreground">32</div>
                        <div className="text-[10px] uppercase text-muted-foreground font-bold">Opened</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-foreground">12</div>
                        <div className="text-[10px] uppercase text-muted-foreground font-bold">Reviews</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/30 p-2">
                  <Button variant="ghost" className="w-full h-8 text-xs">
                    Manage Campaign <ChevronRight className="h-3 w-3 ml-1" />
                  </Button>
                </CardFooter>
              </Card>

              {/* Campaign Card 2 */}
              <Card className="overflow-hidden shadow-md border-muted/60 hover:border-primary/50 transition-colors group">
                <div className="h-1 bg-green-500 w-full" />
                <CardContent className="p-6">
                  <div className="flex gap-4 mb-4">
                    <div className="w-16 h-24 bg-muted rounded border flex items-center justify-center text-xs text-muted-foreground">
                      Cover
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-lg">Mystery Harbor</h3>
                        <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100">
                          Live
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Cozy Mystery • Feb 28</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium text-green-600">Complete</span>
                      </div>
                      <Progress value={100} className="h-2" />
                    </div>

                    <div className="grid grid-cols-3 divide-x border-t pt-4">
                      <div className="text-center">
                        <div className="text-xl font-bold text-foreground">85</div>
                        <div className="text-[10px] uppercase text-muted-foreground font-bold">Sent</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-foreground">67</div>
                        <div className="text-[10px] uppercase text-muted-foreground font-bold">Opened</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-foreground">34</div>
                        <div className="text-[10px] uppercase text-muted-foreground font-bold">Reviews</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/30 p-2">
                  <Button variant="ghost" className="w-full h-8 text-xs">
                    Manage Campaign <ChevronRight className="h-3 w-3 ml-1" />
                  </Button>
                </CardFooter>
              </Card>

              {/* Add Card */}
              <Card className="border-2 border-dashed border-muted bg-muted/10 hover:bg-muted/20 transition-colors flex flex-col items-center justify-center p-6 cursor-pointer">
                <div className="h-12 w-12 rounded-full bg-background border flex items-center justify-center mb-4">
                  <Upload className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="font-medium">Upload New Book</h3>
                <p className="text-sm text-muted-foreground text-center mt-1">Start a new distribution campaign</p>
              </Card>
            </div>
          </TabsContent>

          {/* === TAB 3: AI ANALYSIS === */}
          <TabsContent value="reviewer-analysis" className="space-y-8 animate-in slide-in-from-bottom-2 duration-300">
            {/* Search Hero */}
            <div className="flex flex-col items-center justify-center py-10 space-y-6" data-tour="ai-profiler">
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">AI Reviewer Profiler</h2>
                <p className="text-muted-foreground max-w-[600px]">
                  Paste a URL from YouTube, Instagram, or TikTok. Our AI will analyze the reviewer's taste, predict
                  their rating for your book, and draft your outreach email.
                </p>
              </div>

              <div className="w-full max-w-2xl bg-card p-2 rounded-full shadow-lg border flex flex-col sm:flex-row gap-2">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder={platformPlaceholders[reviewerPlatform]}
                    className="border-0 bg-transparent h-12 pl-12 focus-visible:ring-0 text-base"
                    value={reviewerUrl}
                    onChange={(e) => setReviewerUrl(e.target.value)}
                  />
                </div>
                <div className="flex gap-2">
                  <Select value={reviewerPlatform} onValueChange={setReviewerPlatform}>
                    <SelectTrigger className="h-12 w-[130px] rounded-full border-0 bg-muted/50 focus:ring-0">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="youtube">YouTube</SelectItem>
                      <SelectItem value="instagram">Instagram</SelectItem>
                      <SelectItem value="tiktok">TikTok</SelectItem>
                      <SelectItem value="blog">Blog</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button size="lg" className="rounded-full px-8 h-12" onClick={analyzeReviewer} disabled={analyzing}>
                    {analyzing ? <Loader2 className="animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                    Analyze
                  </Button>
                </div>
              </div>
            </div>

            {/* Analysis Results */}
            {reviewerAnalysis && (
              <div className="grid gap-6 lg:grid-cols-3">
                <Card className="lg:col-span-2 border-primary/20 shadow-md">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <Brain className="h-5 w-5 text-primary" /> Analysis Results
                      </CardTitle>
                      <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5">
                        {reviewerAnalysis.confidence}% Confidence
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {reviewerAnalysis.analysis?.primary_genres && (
                      <div className="space-y-2">
                        <Label className="text-muted-foreground text-xs uppercase tracking-wider font-semibold">
                          Identify Genres
                        </Label>
                        <div className="flex flex-wrap gap-2">
                          {reviewerAnalysis.analysis.primary_genres.map((g: string, i: number) => (
                            <Badge key={i} variant="secondary" className="px-3 py-1">
                              {g}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-lg border bg-muted/20 space-y-2">
                        <Label className="text-muted-foreground text-xs uppercase tracking-wider font-semibold">
                          Match Score
                        </Label>
                        <div className="flex items-end justify-between">
                          <span className="text-3xl font-bold text-primary">
                            {reviewerAnalysis.analysis?.genre_match_score}%
                          </span>
                          <span className="text-xs text-muted-foreground mb-1">Based on genre alignment</span>
                        </div>
                        <Progress value={reviewerAnalysis.analysis?.genre_match_score} className="h-2" />
                      </div>
                      <div className="p-4 rounded-lg border bg-muted/20 space-y-2">
                        <Label className="text-muted-foreground text-xs uppercase tracking-wider font-semibold">
                          Response Odds
                        </Label>
                        <div className="text-3xl font-bold text-foreground">
                          {reviewerAnalysis.analysis?.response_likelihood}%
                        </div>
                        <p className="text-xs text-muted-foreground">Estimated based on activity</p>
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-orange-50 border border-orange-100">
                      <div className="flex items-center gap-2 mb-2 text-orange-700 font-semibold">
                        <Zap className="h-4 w-4" /> Recommended Hook
                      </div>
                      <p className="text-sm italic text-orange-900">"{reviewerAnalysis.actionableInsights?.hook}"</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full justify-start">
                      <Send className="mr-2 h-4 w-4" /> Generate Outreach Email
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Plus className="mr-2 h-4 w-4" /> Add to Campaign
                    </Button>
                    <Button variant="ghost" className="w-full justify-start">
                      <ExternalLink className="mr-2 h-4 w-4" /> View Profile
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          {/* === TAB 4: REVIEWS === */}
          <TabsContent value="review-management" className="space-y-6 animate-in slide-in-from-bottom-2 duration-300">
            <div className="grid gap-4 md:grid-cols-3" data-tour="sentiment-dashboard">
              <Card className="bg-gradient-to-br from-background to-muted/50 border-muted/60">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Sentiment Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4">
                    <div className="text-4xl font-bold text-green-600">87%</div>
                    <div className="text-xs text-muted-foreground">
                      <span className="text-green-600 font-medium block">Positive</span>
                      Based on 834 reviews
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-background to-muted/50 border-muted/60">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Average Rating</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4">
                    <div className="text-4xl font-bold">4.6</div>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className={`h-2 w-2 rounded-full ${i <= 4 ? "bg-amber-400" : "bg-muted"}`} />
                      ))}
                      <span className="text-xs text-muted-foreground ml-1">/ 5.0</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-background to-muted/50 border-muted/60">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Platform Mix</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span>Amazon</span>
                      <span className="font-medium">65%</span>
                    </div>
                    <Progress value={65} className="h-1" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Review Feed</CardTitle>
                  <CardDescription>Latest feedback across all platforms</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="h-8">
                    <Filter className="h-3 w-3 mr-2" /> Filter
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  {
                    title: "The Digital Dawn",
                    user: "Sarah M.",
                    platform: "Amazon",
                    rating: 5,
                    text: "Absolutely captivating! The world-building is incredible and the characters feel so real.",
                    sentiment: 94,
                    time: "2h ago",
                  },
                  {
                    title: "Mystery Harbor",
                    user: "BookLover42",
                    platform: "Goodreads",
                    rating: 4,
                    text: "Great cozy mystery with well-developed characters. Pacing was a bit slow.",
                    sentiment: 78,
                    time: "5h ago",
                  },
                  {
                    title: "Romance Series #3",
                    user: "KindleFan",
                    platform: "BookBub",
                    rating: 5,
                    text: "This series keeps getting better! Perfect chemistry.",
                    sentiment: 91,
                    time: "1d ago",
                  },
                ].map((review, i) => (
                  <div
                    key={i}
                    className="flex gap-4 p-4 rounded-lg border bg-card/50 hover:bg-muted/20 transition-colors"
                  >
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-sm">{review.title}</h4>
                          <Badge variant="outline" className="text-[10px] h-5">
                            {review.platform}
                          </Badge>
                        </div>
                        <span className="text-xs text-muted-foreground">{review.time}</span>
                      </div>

                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, s) => (
                          <div
                            key={s}
                            className={`h-1.5 w-1.5 rounded-full ${s < review.rating ? "bg-amber-400" : "bg-muted"}`}
                          />
                        ))}
                        <span className="text-xs text-muted-foreground ml-1">{review.rating}.0</span>
                      </div>

                      <p className="text-sm text-muted-foreground leading-relaxed">"{review.text}"</p>

                      <div className="flex items-center gap-3 pt-1">
                        <Badge
                          variant="secondary"
                          className={`text-[10px] ${review.sentiment > 80 ? "text-green-600 bg-green-50" : "text-yellow-600 bg-yellow-50"}`}
                        >
                          {review.sentiment}% Positive
                        </Badge>
                        <span className="text-xs text-muted-foreground">by {review.user}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* --- Upgrade Dialog --- */}
        <Dialog open={showUpgradeDialog} onOpenChange={handleUpgradeDialogChange}>
          <DialogContent className="max-w-4xl">
            <DialogHeader className="text-center pb-6">
              <DialogTitle className="text-3xl font-bold">Choose your AI Co-Pilot</DialogTitle>
              <DialogDescription className="text-lg">Scale your book launch with the right tools.</DialogDescription>
            </DialogHeader>
            <div className="grid md:grid-cols-3 gap-6">
              {/* Scout */}
              <Card
                className="hover:border-primary/50 transition-all cursor-pointer"
                onClick={() => startCheckout("scout")}
              >
                <CardHeader>
                  <CardTitle>Scout</CardTitle>
                  <div className="text-3xl font-bold mt-2">
                    $49<span className="text-sm font-normal text-muted-foreground">/mo</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <p className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" /> AI Profiling
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" /> Discovery Engine
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" /> Basic CRM
                  </p>
                </CardContent>
              </Card>

              {/* Strategist */}
              <Card
                className="border-primary bg-primary/5 cursor-pointer relative"
                onClick={() => startCheckout("strategist")}
              >
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-bl-lg font-bold">
                  POPULAR
                </div>
                <CardHeader>
                  <CardTitle className="text-primary">Strategist</CardTitle>
                  <div className="text-3xl font-bold mt-2">
                    $99<span className="text-sm font-normal text-muted-foreground">/mo</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <p className="font-medium">Everything in Scout +</p>
                  <p className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" /> AI Email Writer
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" /> Sentiment Analysis
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" /> Priority Support
                  </p>
                </CardContent>
              </Card>

              {/* Agency */}
              <Card className="hover:border-primary/50 transition-all bg-muted/20">
                <CardHeader>
                  <CardTitle>Agency</CardTitle>
                  <div className="text-2xl font-bold mt-2">Custom</div>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <p className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" /> Multi-User
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" /> API Access
                  </p>
                  <Button variant="outline" className="w-full mt-4" asChild>
                    <a href="https://calendly.com/admin-neurobytelabs/arclium" target="_blank">
                      Contact Sales
                    </a>
                  </Button>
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
