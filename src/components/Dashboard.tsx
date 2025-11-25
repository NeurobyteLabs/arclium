import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import GuidedTour, { TourStep } from "@/components/GuidedTour";
import {
  BookOpen,
  MessageSquare,
  TrendingUp,
  Upload,
  Star,
  Activity,
  Users,
  CheckCircle,
  Plus,
  Send,
  Target,
  AlertCircle,
  Download,
  Loader2,
  Sparkles,
  Brain,
  Search,
  Zap,
  Globe,
  Youtube,
  Instagram,
  Menu,
  X,
  Settings,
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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("overview");

  // Default to true to protect the view until loaded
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

  // 1. ROBUST INITIALIZATION LOGIC
  useEffect(() => {
    const loadUserPreferences = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      // Check URL parameters for Stripe Redirects
      const urlParams = new URLSearchParams(window.location.search);
      const checkoutStatus = urlParams.get("checkout");

      // Check if we were waiting for a checkout
      const wasRedirectedToCheckout = sessionStorage.getItem("checkoutInProgress");

      // --- SCENARIO A: SUCCESSFUL CHECKOUT ---
      if (checkoutStatus === "success") {
        // 1. Clear the flag
        sessionStorage.removeItem("checkoutInProgress");

        // 2. Update DB to Live Mode & Set Plan (if passed in metadata, usually handled by webhook, but we set UI state here)
        await supabase.from("profiles").update({ demo_mode: false }).eq("id", user.id);

        // 3. Update Local State
        setDemoMode(false);
        toast({ title: "Welcome to Live Mode!", description: "Your subscription is active." });

        // 4. Clean URL
        window.history.replaceState({}, "", "/dashboard");
      }

      // --- SCENARIO B: CANCELLED OR BACK BUTTON FROM STRIPE ---
      else if (checkoutStatus === "cancelled" || (wasRedirectedToCheckout && !checkoutStatus)) {
        // If we were expecting a checkout but didn't get 'success' (back button or cancel)

        // 1. Clear the flag
        sessionStorage.removeItem("checkoutInProgress");

        // 2. Revert to Demo Mode in DB
        await supabase.from("profiles").update({ demo_mode: true }).eq("id", user.id);

        // 3. Revert Local State
        setDemoMode(true);

        toast({
          title: "Checkout not completed",
          description: "You are back in Demo Mode.",
          variant: "default",
        });

        // 4. Clean URL if needed
        if (checkoutStatus) window.history.replaceState({}, "", "/dashboard");
      }

      // --- SCENARIO C: NORMAL LOAD ---
      else {
        // Fetch profile
        const { data: profile } = await supabase
          .from("profiles")
          .select("demo_mode, selected_tier")
          .eq("id", user.id)
          .single();

        if (profile) {
          // Safety Check: If they have no tier, they MUST be in demo mode
          if (!profile.selected_tier) {
            setDemoMode(true);
            if (profile.demo_mode === false) {
              // Correction: DB says live, but no tier. Fix DB.
              await supabase.from("profiles").update({ demo_mode: true }).eq("id", user.id);
            }
          } else {
            setDemoMode(profile.demo_mode ?? true);
            setSelectedTier(profile.selected_tier);
          }
        }
      }

      // Fetch latest campaign for genre context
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

  // 2. STRICT TOGGLE LOGIC
  const handleToggleChange = async (checked: boolean) => {
    const isSwitchingToLive = checked; // Switch checked = Live Mode

    if (isSwitchingToLive) {
      // Case 1: User already has a plan
      if (selectedTier) {
        setDemoMode(false);
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (user) await supabase.from("profiles").update({ demo_mode: false }).eq("id", user.id);
        toast({ title: "Live Mode Active", description: "Real data enabled." });
      }
      // Case 2: User has NO plan -> Show Dialog, but keep Visuals in Demo until success
      else {
        // We technically toggle the UI switch to 'on' momentarily or keep it off?
        // Better UX: Let it toggle visually, show dialog. If dialog closes, revert.
        setDemoMode(false);
        setShowUpgradeDialog(true);
      }
    } else {
      // Switching back to Demo Mode
      setDemoMode(true);
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) await supabase.from("profiles").update({ demo_mode: true }).eq("id", user.id);
      toast({ title: "Demo Mode", description: "Viewing sample data." });
    }
  };

  // 3. CHECKOUT TRIGGER
  const startCheckout = async (plan: string) => {
    try {
      setCheckoutLoading(true);
      const { data, error } = await supabase.functions.invoke("create-checkout", { body: { plan } });
      if (error) throw error;

      if (data?.url) {
        // Set flag so we know they went to Stripe
        sessionStorage.setItem("checkoutInProgress", "true");
        window.location.href = data.url;
      } else {
        throw new Error("No checkout URL returned");
      }
    } catch (err: any) {
      toast({ title: "Checkout failed", description: err.message || "Please try again.", variant: "destructive" });
      setCheckoutLoading(false);
      // If checkout fails to start, revert to demo
      setDemoMode(true);
      setShowUpgradeDialog(false);
    }
  };

  // 4. ANALYSIS FUNCTION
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

      <div className="min-h-screen w-full bg-background text-foreground transition-colors duration-300">
        <div className="mx-auto max-w-[1600px] p-4 sm:p-6 lg:p-8 space-y-6 lg:space-y-8">
          {/* Status Bar */}
          <div
            className="flex flex-col sm:flex-row sm:items-center justify-between rounded-xl border border-border bg-card/80 px-4 py-3 shadow-sm backdrop-blur-xl sticky top-2 z-40 transition-all duration-300 hover:shadow-md"
            data-tour="demo-toggle"
          >
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative flex items-center justify-center">
                <div
                  className={`h-3 w-3 rounded-full shadow-sm transition-all duration-500 ${demoMode ? "bg-orange-500 shadow-orange-500/50 animate-pulse" : "bg-green-500 shadow-green-500/50"}`}
                />
                <div
                  className={`absolute inset-0 rounded-full ${demoMode ? "bg-orange-500/20" : "bg-green-500/20"} animate-ping`}
                />
              </div>

              <div className="flex flex-col">
                <span className="text-sm font-semibold text-foreground tracking-tight leading-none">
                  {demoMode ? "Demo Mode" : "Live Mode"}
                </span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium mt-0.5">
                  {demoMode ? "System Visualizer" : "System Active"}
                </span>
              </div>

              <Separator orientation="vertical" className="h-8 mx-2 hidden md:block" />
              <p className="text-xs text-muted-foreground hidden md:block max-w-md truncate">
                {demoMode
                  ? "Viewing sample data. Upgrade to connect real accounts."
                  : "All systems operational. Real-time tracking enabled."}
              </p>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3 mt-3 sm:mt-0 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-border/50">
              <Label htmlFor="mode-toggle" className="text-xs font-medium text-muted-foreground cursor-pointer">
                {demoMode ? "GO LIVE" : "VIEW DEMO"}
              </Label>
              <Switch id="mode-toggle" checked={!demoMode} onCheckedChange={handleToggleChange} />
            </div>
          </div>

          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6">
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">Dashboard</h1>
              <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
                Your AI Co-Pilot for Reviewer Discovery, Compliance, and Growth.
              </p>
            </div>
            <div className="flex gap-2 sm:gap-3 w-full md:w-auto">
              <Button variant="outline" className="flex-1 md:flex-none gap-2 shadow-sm">
                <Download className="h-4 w-4" /> <span className="hidden sm:inline">Export</span>
              </Button>
              <Button className="flex-1 md:flex-none gap-2 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 bg-primary text-primary-foreground">
                <Plus className="h-4 w-4" /> New Campaign
              </Button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} data-tour="tabs" className="space-y-6">
            <div className="border-b sticky top-[80px] z-30 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
              <ScrollArea className="w-full whitespace-nowrap rounded-md">
                <TabsList className="flex h-auto w-full justify-start gap-2 sm:gap-6 bg-transparent p-0 pb-1">
                  {[
                    { id: "overview", label: "Overview", icon: Activity },
                    { id: "discovery", label: "Discovery", icon: Globe },
                    { id: "analysis", label: "Analysis", icon: Brain },
                    { id: "arc-distribution", label: "ARCs", icon: BookOpen },
                    { id: "review-management", label: "Reviews", icon: Star },
                  ].map((tab) => (
                    <TabsTrigger
                      key={tab.id}
                      value={tab.id}
                      className="relative rounded-none border-b-2 border-transparent px-4 py-3 font-medium text-muted-foreground shadow-none transition-colors hover:text-foreground data-[state=active]:border-primary data-[state=active]:text-primary"
                    >
                      <div className="flex items-center gap-2 text-sm">
                        <tab.icon className="h-4 w-4" />
                        <span>{tab.label}</span>
                      </div>
                    </TabsTrigger>
                  ))}
                </TabsList>
                <ScrollBar orientation="horizontal" className="invisible" />
              </ScrollArea>
            </div>

            {/* --- OVERVIEW TAB --- */}
            <TabsContent value="overview" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" data-tour="stats-overview">
                {[
                  { label: "Reviewers Discovered", val: "1,847", change: "+156", icon: Users },
                  { label: "Active Campaigns", val: "8", change: "+2", icon: Activity },
                  { label: "Reviews Tracked", val: "834", change: "+47", icon: Star },
                  { label: "Avg Response Rate", val: "67%", change: "+5%", icon: TrendingUp },
                ].map((s, i) => (
                  <Card
                    key={i}
                    className="border-l-4 border-l-primary/50 shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                      <CardTitle className="text-sm font-medium text-muted-foreground">{s.label}</CardTitle>
                      <s.icon className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold tracking-tight">{s.val}</div>
                      <p className="text-xs text-muted-foreground mt-1 flex items-center">
                        <span className="text-emerald-600 font-medium bg-emerald-50 px-1 rounded mr-1">{s.change}</span>{" "}
                        this week
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 border-none shadow-md bg-card/50 backdrop-blur-sm">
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
                          className="flex items-start sm:items-center gap-4 p-3 rounded-lg hover:bg-secondary/50 transition-colors cursor-default"
                        >
                          <div className={`p-2 rounded-full ${item.color} mt-1 sm:mt-0 shrink-0`}>
                            <item.icon className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-sm font-medium leading-tight">{item.text}</p>
                            <p className="text-xs text-muted-foreground mt-1">{item.sub}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-md h-fit">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Zap className="h-4 w-4 text-yellow-500 fill-yellow-500" /> Quick Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-3">
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left h-auto py-3 px-4 hover:border-primary/50 transition-colors group"
                    >
                      <div className="bg-primary/10 p-2 rounded-md mr-3 group-hover:bg-primary/20 transition-colors">
                        <Search className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium text-sm">Find Reviewers</div>
                        <div className="text-[10px] text-muted-foreground">AI Discovery</div>
                      </div>
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left h-auto py-3 px-4 hover:border-primary/50 transition-colors group"
                    >
                      <div className="bg-purple-100 p-2 rounded-md mr-3 group-hover:bg-purple-200 transition-colors">
                        <Brain className="h-4 w-4 text-purple-600" />
                      </div>
                      <div>
                        <div className="font-medium text-sm">Analyze Profile</div>
                        <div className="text-[10px] text-muted-foreground">Check fit</div>
                      </div>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* --- DISCOVERY TAB --- */}
            <TabsContent value="discovery" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="rounded-xl bg-gradient-to-r from-primary/10 via-background to-background border p-4 sm:p-6 lg:p-8">
                <div className="max-w-3xl space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Globe className="h-6 w-6 text-primary" />
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold">The Open Ocean</h2>
                  </div>
                  <p className="text-sm sm:text-base text-muted-foreground">
                    Scan millions of public profiles on YouTube, TikTok, Instagram, and Blogs to find reviewers who
                    match your book's genre.
                  </p>

                  <div className="flex flex-col md:flex-row gap-3 mt-6 pt-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search by genre (e.g. 'Sci-Fi', 'Romance') or keywords..."
                        className="pl-9 h-11 bg-background shadow-sm"
                        value={discoveryQuery}
                        onChange={(e) => setDiscoveryQuery(e.target.value)}
                      />
                    </div>
                    <div className="flex gap-3">
                      <Select value={discoveryPlatform} onValueChange={setDiscoveryPlatform}>
                        <SelectTrigger className="w-full md:w-[180px] h-11 bg-background shadow-sm">
                          <SelectValue placeholder="Platform" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Platforms</SelectItem>
                          <SelectItem value="youtube">YouTube</SelectItem>
                          <SelectItem value="tiktok">TikTok</SelectItem>
                          <SelectItem value="instagram">Instagram</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button className="h-11 px-6 shadow-md hover:shadow-lg transition-all">Search</Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {[
                  { name: "BooksAndCoffee", plat: "Instagram", match: 98, subs: "12k", genre: "Romance" },
                  { name: "SciFi Explorer", plat: "YouTube", match: 94, subs: "45k", genre: "Sci-Fi" },
                  { name: "The Cozy Nook", plat: "Blog", match: 89, subs: "5k", genre: "Mystery" },
                  { name: "TokReads", plat: "TikTok", match: 85, subs: "120k", genre: "YA" },
                  { name: "Fantasy Realm", plat: "YouTube", match: 82, subs: "22k", genre: "Fantasy" },
                  { name: "ThrillerSeeker", plat: "Instagram", match: 78, subs: "8k", genre: "Thriller" },
                ].map((reviewer, i) => (
                  <Card key={i} className="group hover:border-primary/50 transition-all duration-300 hover:shadow-md">
                    <CardHeader className="flex flex-row items-start justify-between pb-2 space-y-0">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-xs font-bold shrink-0">
                          {reviewer.name.substring(0, 2)}
                        </div>
                        <div className="min-w-0">
                          <CardTitle className="text-base truncate">{reviewer.name}</CardTitle>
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
                        <Button size="sm" className="w-full gap-1 shadow-sm">
                          <Plus className="h-3 w-3" /> Add
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* --- ANALYSIS TAB --- */}
            <TabsContent value="analysis" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Brain className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle>Deep Profile Analysis</CardTitle>
                  </div>
                  <CardDescription>
                    Paste a specific profile URL to analyze reviewing style, predict ratings, and generate hooks.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-col md:flex-row gap-3">
                    <Select value={reviewerPlatform} onValueChange={setReviewerPlatform}>
                      <SelectTrigger className="w-full md:w-[180px] bg-background h-11">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="youtube">YouTube</SelectItem>
                        <SelectItem value="instagram">Instagram</SelectItem>
                        <SelectItem value="tiktok">TikTok</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input
                      placeholder="Paste profile URL (e.g., https://...)"
                      value={reviewerUrl}
                      onChange={(e) => setReviewerUrl(e.target.value)}
                      className="bg-background h-11 flex-1"
                    />
                    <Button onClick={analyzeReviewer} disabled={analyzing} className="h-11 px-6 w-full md:w-auto">
                      {analyzing ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Sparkles className="mr-2 h-4 w-4" />
                      )}
                      Analyze
                    </Button>
                  </div>

                  {reviewerAnalysis && (
                    <div className="mt-6 rounded-xl border bg-background/50 backdrop-blur-sm p-4 sm:p-6 animate-in zoom-in-95 duration-300">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-2">
                        <h3 className="text-lg font-bold">Analysis Results</h3>
                        <Badge variant="outline" className="border-green-500 text-green-600 bg-green-50 w-fit">
                          {reviewerAnalysis.confidence}% Confidence
                        </Badge>
                      </div>

                      <div className="grid gap-6 lg:grid-cols-2">
                        <div className="space-y-4">
                          {/* Primary Genres - Featured prominently */}
                          {reviewerAnalysis.analysis?.primary_genres && (
                            <div className="rounded-lg border p-4 bg-gradient-to-br from-primary/10 to-primary/5">
                              <div className="text-sm font-semibold mb-3 text-primary flex items-center gap-2">
                                <Target className="h-4 w-4" />
                                Primary Genres
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {(Array.isArray(reviewerAnalysis.analysis.primary_genres)
                                  ? reviewerAnalysis.analysis.primary_genres
                                  : [reviewerAnalysis.analysis.primary_genres]
                                ).map((genre: string, i: number) => (
                                  <Badge key={i} variant="secondary" className="text-xs font-medium px-3 py-1">
                                    {genre}
                                  </Badge>
                                ))}
                              </div>
                              {reviewerAnalysis.analysis?.genre_evidence && (
                                <p className="text-xs text-muted-foreground mt-3 italic">
                                  Evidence: {reviewerAnalysis.analysis.genre_evidence}
                                </p>
                              )}
                            </div>
                          )}

                          {/* Activity Metrics */}
                          <div className="rounded-lg border p-4 bg-secondary/20">
                            <div className="text-sm font-medium mb-3 text-muted-foreground">Activity & Response</div>
                            <div className="space-y-3">
                              {reviewerAnalysis.analysis?.recent_activity && (
                                <div className="flex items-start gap-3 p-2 rounded bg-background/50">
                                  <Activity className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                                  <div className="flex-1">
                                    <div className="text-xs font-medium text-muted-foreground mb-1">Recent Activity</div>
                                    <div className="text-sm">{reviewerAnalysis.analysis.recent_activity}</div>
                                  </div>
                                </div>
                              )}
                              {reviewerAnalysis.analysis?.posting_frequency && (
                                <div className="flex items-start gap-3 p-2 rounded bg-background/50">
                                  <TrendingUp className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                                  <div className="flex-1">
                                    <div className="text-xs font-medium text-muted-foreground mb-1">Posting Frequency</div>
                                    <div className="text-sm">{reviewerAnalysis.analysis.posting_frequency}</div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Quick Stats */}
                          <div className="rounded-lg border p-4 bg-secondary/20">
                            <div className="text-sm font-medium mb-3 text-muted-foreground">Match Scores</div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <div className="text-2xl sm:text-3xl font-bold">
                                  {reviewerAnalysis.analysis?.genre_match_score}%
                                </div>
                                <div className="text-xs text-muted-foreground uppercase tracking-wider">
                                  Genre Match
                                </div>
                              </div>
                              <div>
                                <div className="text-2xl sm:text-3xl font-bold">
                                  {reviewerAnalysis.analysis?.response_likelihood}%
                                </div>
                                <div className="text-xs text-muted-foreground uppercase tracking-wider">
                                  Reply Chance
                                </div>
                              </div>
                            </div>
                          </div>

                          {reviewerAnalysis.actionableInsights?.hook && (
                            <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
                              <div className="flex items-center gap-2 mb-2 text-primary font-semibold text-sm">
                                <Sparkles className="h-3 w-3" /> AI Outreach Hook
                              </div>
                              <p className="text-sm italic opacity-90 leading-relaxed">
                                "{reviewerAnalysis.actionableInsights.hook}"
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="grid gap-3">
                          <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-4">
                            <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase mb-3">
                              <CheckCircle className="h-4 w-4" /> Do This
                            </div>
                            <ul className="space-y-2">
                              {reviewerAnalysis.actionableInsights?.do?.map((item: any, i: number) => (
                                <li key={i} className="text-xs sm:text-sm text-emerald-900 flex items-start gap-2">
                                  <span className="mt-1.5 h-1 w-1 rounded-full bg-emerald-500 shrink-0" />
                                  {typeof item === "string" ? item : item.action}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="rounded-lg border border-red-200 bg-red-50/50 p-4">
                            <div className="flex items-center gap-2 text-red-700 font-bold text-xs uppercase mb-3">
                              <AlertCircle className="h-4 w-4" /> Avoid This
                            </div>
                            <ul className="space-y-2">
                              {reviewerAnalysis.actionableInsights?.dont?.map((item: any, i: number) => (
                                <li key={i} className="text-xs sm:text-sm text-red-900 flex items-start gap-2">
                                  <span className="mt-1.5 h-1 w-1 rounded-full bg-red-500 shrink-0" />
                                  {typeof item === "string" ? item : item.action}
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
            <TabsContent
              value="arc-distribution"
              className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500"
            >
              <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                <Card className="border-l-4 border-l-blue-500 shadow-sm hover:shadow-md transition-all">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <Badge className="w-fit mb-2 bg-blue-100 text-blue-700 hover:bg-blue-100">Pre-Launch</Badge>
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <Settings className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </div>
                    <CardTitle className="text-lg">The Digital Dawn</CardTitle>
                    <CardDescription>Sci-Fi • Release: March 15</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span className="font-bold">47/60 Sent</span>
                    </div>
                    <Progress value={78} className="h-2" />
                    <div className="flex justify-between pt-2 border-t text-center">
                      <div className="flex flex-col">
                        <span className="text-lg font-bold">32</span>
                        <span className="text-[10px] uppercase text-muted-foreground font-medium">Opens</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-lg font-bold text-purple-600">12</span>
                        <span className="text-[10px] uppercase text-muted-foreground font-medium">Reviews</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-dashed border-2 flex flex-col items-center justify-center p-6 hover:bg-secondary/20 transition-colors cursor-pointer min-h-[200px]">
                  <div className="rounded-full bg-secondary p-4 mb-3 group-hover:scale-110 transition-transform">
                    <Upload className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <div className="text-sm font-medium">Create New Campaign</div>
                  <div className="text-xs text-muted-foreground mt-1">Upload book files</div>
                </Card>
              </div>
            </TabsContent>

            {/* --- REVIEW MANAGEMENT TAB --- */}
            <TabsContent
              value="review-management"
              className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500"
            >
              <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
                <Card className="bg-gradient-to-br from-card to-green-50/50 dark:to-green-900/10">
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
                    <div key={i} className="border rounded-lg p-4 hover:bg-secondary/20 transition-colors">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2 gap-1">
                        <div className="flex gap-1 text-yellow-400">
                          {[...Array(5)].map((_, idx) => (
                            <Star key={idx} className="h-3 w-3 fill-current" />
                          ))}
                        </div>
                        <span className="text-xs text-muted-foreground">Amazon • 2h ago</span>
                      </div>
                      <p className="text-sm text-foreground/80 mb-3 leading-relaxed">
                        "This book was absolutely fantastic. The pacing was perfect and I couldn't put it down until the
                        very end..."
                      </p>
                      <Badge
                        variant="outline"
                        className="text-green-600 bg-green-50 border-green-200 text-[10px] w-fit"
                      >
                        Sentiment: Positive (94%)
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* UPGRADE DIALOG - 5. REVERT ON CLOSE */}
          <Dialog
            open={showUpgradeDialog}
            onOpenChange={(isOpen) => {
              setShowUpgradeDialog(isOpen);
              // If closing AND user doesn't have a plan yet, revert to Demo Mode
              if (!isOpen && !selectedTier) {
                setDemoMode(true);
              }
            }}
          >
            <DialogContent className="max-w-[95vw] w-full lg:max-w-6xl max-h-[90vh] overflow-y-auto p-0 gap-0 border-none">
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

                  <div className="mx-auto grid max-w-5xl gap-6 grid-cols-1 md:grid-cols-3 px-2 sm:px-4">
                    {/* Scout Plan */}
                    <Card className="group relative overflow-hidden border-border/50 bg-gradient-card transition-all duration-500 hover:shadow-lg hover:border-primary/50 flex flex-col">
                      <div className="relative h-full flex flex-col">
                        <CardHeader>
                          <CardTitle>Scout</CardTitle>
                          <CardDescription className="text-muted-foreground">Find & profile reviewers</CardDescription>
                          <div className="text-3xl font-bold mt-2">
                            $49<span className="text-sm font-normal text-muted-foreground">/mo</span>
                          </div>
                        </CardHeader>
                        <CardContent className="flex-1 flex flex-col">
                          <ul className="space-y-3 text-sm mb-6 flex-1">
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                              <span>
                                <b>50 Discoveries</b>/mo
                              </span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                              <span>
                                <b>AI Profile Analysis</b>
                              </span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                              <span>
                                <b>Success Predictions</b>
                              </span>
                            </li>
                          </ul>
                          <Button
                            onClick={() => startCheckout("scout")}
                            variant="outline"
                            className="w-full mt-auto"
                            disabled={checkoutLoading}
                          >
                            {checkoutLoading ? <Loader2 className="animate-spin h-4 w-4" /> : "Start With Scout"}
                          </Button>
                        </CardContent>
                      </div>
                    </Card>

                    {/* Strategist Plan */}
                    <Card className="group relative overflow-visible border-2 border-primary bg-gradient-card shadow-lg shadow-primary/10 transition-all duration-500 md:scale-105 z-10 flex flex-col">
                      <Badge className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2 transform rounded-full border-2 border-primary bg-background px-4 py-1.5 text-xs font-semibold text-primary shadow-sm whitespace-nowrap">
                        <span className="inline-flex items-center gap-1">
                          <Sparkles className="h-3 w-3" /> Most Popular
                        </span>
                      </Badge>
                      <div className="relative h-full flex flex-col">
                        <CardHeader className="pt-8">
                          <CardTitle className="text-primary">Strategist</CardTitle>
                          <CardDescription className="text-muted-foreground">
                            Complete AI Campaign Co-Pilot
                          </CardDescription>
                          <div className="text-3xl font-bold mt-2">
                            $99<span className="text-sm font-normal text-muted-foreground">/mo</span>
                          </div>
                        </CardHeader>
                        <CardContent className="flex-1 flex flex-col">
                          <ul className="space-y-3 text-sm mb-6 flex-1">
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                              <span>
                                <b>200 Discoveries</b>/mo
                              </span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                              <span>
                                <b>100 AI Emails</b>/mo
                              </span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                              <span>
                                <b>Daily AI Tasks</b>
                              </span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                              <span>
                                <b>AI Campaign Strategy</b>
                              </span>
                            </li>
                          </ul>
                          <Button
                            onClick={() => startCheckout("strategist")}
                            className="w-full mt-auto shadow-md"
                            disabled={checkoutLoading}
                          >
                            {checkoutLoading ? (
                              <Loader2 className="animate-spin h-4 w-4" />
                            ) : (
                              "Get Your AI Strategist →"
                            )}
                          </Button>
                        </CardContent>
                      </div>
                    </Card>

                    {/* Agency Plan */}
                    <Card className="group relative overflow-hidden border-border/50 bg-gradient-card transition-all duration-500 hover:shadow-lg hover:border-primary/50 flex flex-col">
                      <div className="relative h-full flex flex-col">
                        <CardHeader>
                          <CardTitle>Agency</CardTitle>
                          <CardDescription className="text-muted-foreground">Teams & Multiple Authors</CardDescription>
                          <div className="text-2xl font-bold mt-3">Contact Sales</div>
                        </CardHeader>
                        <CardContent className="flex-1 flex flex-col">
                          <ul className="space-y-3 text-sm mb-6 flex-1">
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                              <span>
                                Everything in <b>Strategist</b>
                              </span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                              <span>
                                <b>Multi-User Access</b>
                              </span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                              <span>Central Dashboard</span>
                            </li>
                          </ul>
                          <Button asChild className="w-full mt-auto" variant="secondary">
                            <a
                              href="https://calendly.com/admin-neurobytelabs/arclium"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Book Consultation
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
      </div>
    </>
  );
};

export default Dashboard;
