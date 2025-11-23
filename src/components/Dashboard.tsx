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
  LayoutDashboard,
  Search,
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // State
  const [activeTab, setActiveTab] = useState("overview");
  const [demoMode, setDemoMode] = useState(true);
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [showUpgradeDialog, setShowUpgradeDialog] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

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

  // --- LOGIC: Load User Data ---
  useEffect(() => {
    const loadUserPreferences = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Handle Stripe Redirects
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
        toast({ title: "Checkout cancelled", description: "You're back in demo mode." });
        window.history.replaceState({}, "", "/dashboard");
      } else if (checkoutStatus === "success") {
        toast({ title: "Welcome!", description: "Subscription active." });
        window.history.replaceState({}, "", "/dashboard");
      }

      const { data: profile } = await supabase.from("profiles").select("demo_mode, selected_tier").eq("id", user.id).single();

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

  // --- LOGIC: Handlers ---
  const handleToggleChange = async (checked: boolean) => {
    const newDemoMode = !checked;
    const { data: { user } } = await supabase.auth.getUser();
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

  // --- DATA: Tour Steps ---
  const dashboardTourSteps: TourStep[] = demoMode ? [
    { target: '[data-tour="demo-toggle"]', title: "Mode Switch", description: "Toggle between Demo and Live data.", position: "bottom", tab: "overview" },
    { target: '[data-tour="stats-overview"]', title: "Core Metrics", description: "Your high-level campaign health.", position: "bottom", tab: "overview" },
    { target: '[data-tour="quick-actions"]', title: "AI Tools", description: "Fast access to discovery and analysis.", position: "left", tab: "overview" },
    { target: '[data-tour="active-campaigns"]', title: "Campaigns", description: "Manage your book launches.", position: "top", tab: "arc-distribution" },
    { target: '[data-tour="ai-profiler"]', title: "AI Profiler", description: "Analyze any reviewer URL instantly.", position: "top", tab: "reviewer-analysis" },
    { target: '[data-tour="review-feed"]', title: "Review Feed", description: "Real-time sentiment tracking.", position: "left", tab: "review-management" },
  ] : [];

  if (loading) return <div className="h-screen flex items-center justify-center bg-slate-50"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;

  // --- RENDER ---
  return (
    <div className="flex min-h-screen w-full bg-[#FAFAFA] text-slate-900 font-sans">
      {demoMode && <GuidedTour steps={dashboardTourSteps} tourId="dashboard-rehaul" onTabChange={setActiveTab} />}

      {/* MOBILE SIDEBAR OVERLAY */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setIsSidebarOpen(false)} />
      )}

      {/* SIDEBAR NAVIGATION */}
      <aside className={cn(
        "fixed lg:static inset-y-0 left-0 z-50 w-64 transform bg-white border-r border-slate-200 transition-transform duration-200 ease-in-out lg:translate-x-0 flex flex-col",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="h-16 flex items-center px-6 border-b border-slate-100">
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
            Arclium AI
          </span>
          <button onClick={() => setIsSidebarOpen(false)} className="ml-auto lg:hidden">
            <X className="h-5 w-5 text-slate-500" />
          </button>
        </div>

        <div className="flex-1 py-6 px-4 space-y-2">
          {[
            { id: "overview", label: "Overview", icon: LayoutDashboard },
            { id: "arc-distribution", label: "Campaigns", icon: Rocket },
            { id: "reviewer-analysis", label: "AI Profiler", icon: Brain },
            { id: "review-management", label: "Review Monitor", icon: Activity },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setIsSidebarOpen(false); }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all",
                activeTab === item.id 
                  ? "bg-indigo-50 text-indigo-700 shadow-sm ring-1 ring-indigo-100" 
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <item.icon className={cn("h-5 w-5", activeTab === item.id ? "text-indigo-600" : "text-slate-400")} />
              {item.label}
            </button>
          ))}
        </div>

        <div className="p-4 border-t border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3 mb-4" data-tour="demo-toggle">
             <Switch id="mode-toggle" checked={!demoMode} onCheckedChange={handleToggleChange} className="data-[state=checked]:bg-green-600 scale-75" />
             <div className="flex flex-col">
               <Label htmlFor="mode-toggle" className="text-xs font-semibold cursor-pointer">
                 {demoMode ? "Demo Mode" : "Live Mode"}
               </Label>
               <span className="text-[10px] text-muted-foreground">{demoMode ? "Sample Data" : "Production"}</span>
             </div>
          </div>
          <Card className="bg-indigo-600 border-none text-white shadow-lg overflow-hidden relative">
             <div className="absolute top-0 right-0 p-4 opacity-10"><Sparkles className="h-20 w-20" /></div>
             <CardContent className="p-4 relative z-10">
               <h4 className="font-bold text-sm mb-1">Upgrade to Strategist</h4>
               <p className="text-[10px] text-indigo-100 mb-3">Unlock unlimited AI profiling.</p>
               <Button size="sm" variant="secondary" className="w-full text-xs h-7 text-indigo-700 font-bold" onClick={() => setShowUpgradeDialog(true)}>Upgrade</Button>
             </CardContent>
          </Card>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* HEADER */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30 px-4 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 -ml-2 text-slate-500 hover:text-slate-700">
               <Menu className="h-6 w-6" />
             </button>
             <h1 className="text-lg font-semibold text-slate-800 hidden sm:block">
               {activeTab === "overview" && "Dashboard Overview"}
               {activeTab === "arc-distribution" && "ARC Distribution Campaigns"}
               {activeTab === "reviewer-analysis" && "AI Reviewer Intelligence"}
               {activeTab === "review-management" && "Sentiment Monitor"}
             </h1>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
             <Button variant="outline" size="sm" className="hidden sm:flex border-slate-200">
               <Download className="h-4 w-4 mr-2 text-slate-500" /> Export
             </Button>
             <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 shadow-sm shadow-indigo-200">
               <Plus className="h-4 w-4 mr-2" /> <span className="hidden sm:inline">Quick Create</span><span className="sm:hidden">New</span>
             </Button>
          </div>
        </header>

        {/* SCROLLABLE CONTENT */}
        <div className="flex-1 overflow-auto p-4 sm:p-8 space-y-8 scroll-smooth">
          
          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <div className="space-y-6 animate-in fade-in duration-500">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" data-tour="stats-overview">
                {[
                  { label: "Total Discovered", val: "1,847", change: "+12%", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
                  { label: "Active ARCs", val: "834", change: "+5%", icon: BookOpen, color: "text-purple-600", bg: "bg-purple-50" },
                  { label: "Reviews Tracked", val: "128", change: "+18%", icon: Star, color: "text-amber-500", bg: "bg-amber-50" },
                  { label: "Avg Sentiment", val: "94%", change: "+2%", icon: Activity, color: "text-emerald-600", bg: "bg-emerald-50" }
                ].map((stat, i) => (
                  <Card key={i} className="border-slate-100 shadow-sm hover:shadow-md transition-all">
                    <CardContent className="p-5">
                      <div className="flex justify-between items-start mb-4">
                        <div className={cn("p-2 rounded-lg", stat.bg)}>
                          <stat.icon className={cn("h-5 w-5", stat.color)} />
                        </div>
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-100">{stat.change}</Badge>
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-2xl font-bold text-slate-900">{stat.val}</h3>
                        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{stat.label}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Activity */}
                <Card className="lg:col-span-2 border-slate-100 shadow-sm" data-tour="recent-activity">
                  <CardHeader className="border-b border-slate-50 pb-4">
                    <CardTitle className="text-base font-semibold">Live Feed</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="relative border-l border-slate-100 ml-3 space-y-8">
                      {[
                        { title: "New 5-star Review", desc: "The Digital Dawn on Amazon", time: "2h ago", icon: Star, color: "bg-amber-500" },
                        { title: "Campaign Milestone", desc: "Mystery Harbor reached 100 sends", time: "5h ago", icon: CheckCircle, color: "bg-green-500" },
                        { title: "ARC Batch Sent", desc: "12 emails delivered successfully", time: "8h ago", icon: Send, color: "bg-blue-500" },
                      ].map((item, i) => (
                        <div key={i} className="relative pl-8">
                          <span className={cn("absolute -left-2 top-1 h-4 w-4 rounded-full border-2 border-white ring-2 ring-slate-50", item.color)} />
                          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center bg-slate-50/50 p-3 rounded-lg border border-slate-100 hover:bg-white hover:shadow-sm transition-all">
                            <div>
                              <p className="text-sm font-semibold text-slate-800">{item.title}</p>
                              <p className="text-xs text-slate-500">{item.desc}</p>
                            </div>
                            <span className="text-[10px] text-slate-400 mt-2 sm:mt-0 font-medium">{item.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card className="border-slate-100 shadow-sm h-fit" data-tour="quick-actions">
                  <CardHeader className="bg-slate-50/50 border-b border-slate-100">
                    <CardTitle className="text-base font-semibold flex items-center gap-2">
                      <Zap className="h-4 w-4 text-amber-500" /> AI Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    {[
                      { label: "Discover New Reviewers", sub: "Scan the open web", icon: Search },
                      { label: "Generate Outreach Email", sub: "Using 'Strategist' tone", icon: FileText },
                      { label: "Analyze Competitor", sub: "Compare book stats", icon: BarChart3 }
                    ].map((action, i) => (
                      <button key={i} className="w-full flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0 text-left group">
                        <div className="h-10 w-10 rounded-full bg-indigo-50 flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                          <action.icon className="h-5 w-5 text-indigo-600 group-hover:text-white transition-colors" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-900">{action.label}</p>
                          <p className="text-xs text-slate-500">{action.sub}</p>
                        </div>
                        <ChevronRight className="h-4 w-4 ml-auto text-slate-300 group-hover:text-indigo-500" />
                      </button>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* ARC DISTRIBUTION TAB */}
          {activeTab === "arc-distribution" && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4" data-tour="active-campaigns">
                <div>
                   <h2 className="text-xl font-bold text-slate-900">Distribution Funnels</h2>
                   <p className="text-sm text-slate-500">Track your ARCs from sent to reviewed.</p>
                </div>
                <Button className="bg-indigo-600"><Plus className="mr-2 h-4 w-4" /> New Campaign</Button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 {/* Enhanced Campaign Card */}
                 <Card className="overflow-hidden border-slate-200 shadow-md group">
                    <div className="h-2 bg-gradient-to-r from-blue-400 to-indigo-500" />
                    <CardContent className="p-6">
                       <div className="flex gap-4">
                          {/* Mock Book Cover */}
                          <div className="w-20 h-28 bg-slate-200 rounded shadow-inner flex items-center justify-center text-slate-400 text-xs text-center p-2">
                             Cover Img
                          </div>
                          <div className="flex-1">
                             <div className="flex justify-between items-start">
                                <div>
                                   <h3 className="font-bold text-lg text-slate-800">The Digital Dawn</h3>
                                   <p className="text-sm text-slate-500">Sci-Fi Romance • Launching Mar 15</p>
                                </div>
                                <Badge className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border-indigo-200">Pre-Launch</Badge>
                             </div>
                             
                             <div className="mt-4 space-y-2">
                                <div className="flex justify-between text-sm font-medium">
                                   <span className="text-slate-600">Distribution Progress</span>
                                   <span className="text-indigo-600">78%</span>
                                </div>
                                <Progress value={78} className="h-2" />
                             </div>
                          </div>
                       </div>

                       {/* Funnel Metrics */}
                       <div className="mt-6 grid grid-cols-3 divide-x divide-slate-100 border-t border-slate-100 pt-4">
                          <div className="text-center px-2">
                             <div className="text-lg font-bold text-slate-800">47</div>
                             <div className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Sent</div>
                          </div>
                          <div className="text-center px-2">
                             <div className="text-lg font-bold text-blue-600">32</div>
                             <div className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Opened</div>
                          </div>
                          <div className="text-center px-2">
                             <div className="text-lg font-bold text-green-600">12</div>
                             <div className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Reviews</div>
                          </div>
                       </div>
                    </CardContent>
                 </Card>

                 {/* Completed Campaign */}
                 <Card className="overflow-hidden border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <div className="h-2 bg-gradient-to-r from-emerald-400 to-green-500" />
                    <CardContent className="p-6">
                       <div className="flex gap-4">
                          <div className="w-20 h-28 bg-slate-100 rounded shadow-inner flex items-center justify-center text-slate-400 text-xs text-center p-2">Cover Img</div>
                          <div className="flex-1">
                             <div className="flex justify-between items-start">
                                <div>
                                   <h3 className="font-bold text-lg text-slate-800">Mystery Harbor</h3>
                                   <p className="text-sm text-slate-500">Cozy Mystery • Released Feb 28</p>
                                </div>
                                <Badge className="bg-green-50 text-green-700 hover:bg-green-100 border-green-200">Live</Badge>
                             </div>
                             <div className="mt-4 space-y-2">
                                <div className="flex justify-between text-sm font-medium">
                                   <span className="text-slate-600">Campaign Status</span>
                                   <span className="text-green-600">Complete</span>
                                </div>
                                <Progress value={100} className="h-2 bg-slate-100" />
                             </div>
                          </div>
                       </div>
                       <div className="mt-6 grid grid-cols-3 divide-x divide-slate-100 border-t border-slate-100 pt-4">
                          <div className="text-center px-2">
                             <div className="text-lg font-bold text-slate-800">85</div>
                             <div className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Sent</div>
                          </div>
                          <div className="text-center px-2">
                             <div className="text-lg font-bold text-blue-600">67</div>
                             <div className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Opened</div>
                          </div>
                          <div className="text-center px-2">
                             <div className="text-lg font-bold text-green-600">34</div>
                             <div className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Reviews</div>
                          </div>
                       </div>
                    </CardContent>
                 </Card>
              </div>
            </div>
          )}

          {/* REVIEWER ANALYSIS TAB */}
          {activeTab === "reviewer-analysis" && (
            <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
              
              {/* Input Section - Styled as a "Search Engine" */}
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 text-center space-y-6 max-w-3xl mx-auto" data-tour="ai-profiler">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="h-3 w-3" /> AI Powered
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">Reviewer Intelligence Engine</h2>
                  <p className="text-slate-500 max-w-lg mx-auto">Paste a URL from YouTube, TikTok, or Instagram. Our AI will analyze their taste, predict their rating, and write your pitch.</p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <Select value={reviewerPlatform} onValueChange={setReviewerPlatform}>
                    <SelectTrigger className="w-full sm:w-48 h-12 bg-slate-50 border-slate-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="youtube">YouTube</SelectItem>
                      <SelectItem value="instagram">Instagram</SelectItem>
                      <SelectItem value="tiktok">TikTok</SelectItem>
                      <SelectItem value="podcasts">Podcast</SelectItem>
                      <SelectItem value="blog">Blog</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input 
                    placeholder={platformPlaceholders[reviewerPlatform]} 
                    value={reviewerUrl} 
                    onChange={(e) => setReviewerUrl(e.target.value)} 
                    className="flex-1 h-12 bg-slate-50 border-slate-200 text-sm" 
                  />
                  <Button 
                    onClick={analyzeReviewer} 
                    disabled={analyzing} 
                    className="bg-indigo-600 hover:bg-indigo-700 h-12 px-8 font-semibold whitespace-nowrap shadow-lg shadow-indigo-200"
                  >
                    {analyzing ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</> : <><Brain className="mr-2 h-4 w-4" /> Analyze</>}
                  </Button>
                </div>
              </div>

              {/* Results Section */}
              {reviewerAnalysis && (
                <Card className="border-slate-200 shadow-lg max-w-5xl mx-auto">
                  <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-slate-100">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl font-bold text-slate-900">{reviewerAnalysis.name || "Reviewer Profile"}</CardTitle>
                        <CardDescription className="text-slate-600 mt-1">{reviewerAnalysis.platform || reviewerPlatform}</CardDescription>
                      </div>
                      {reviewerAnalysis.profile_url && (
                        <Button variant="outline" size="sm" asChild>
                          <a href={reviewerAnalysis.profile_url} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4 mr-2" /> View Profile
                          </a>
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6">
                    {reviewerAnalysis.insights && (
                      <div className="space-y-4">
                        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                          <Sparkles className="h-5 w-5 text-indigo-600" /> Actionable Insights
                        </h3>
                        
                        {reviewerAnalysis.insights.do && reviewerAnalysis.insights.do.length > 0 && (
                          <div className="space-y-2">
                            <h4 className="text-sm font-semibold text-green-700 flex items-center gap-2">
                              <CheckCircle className="h-4 w-4" /> Do This
                            </h4>
                            <ul className="space-y-1">
                              {reviewerAnalysis.insights.do.map((item: string, i: number) => (
                                <li key={i} className="text-sm text-slate-700 pl-6 relative before:content-['✓'] before:absolute before:left-0 before:text-green-600 before:font-bold">
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {reviewerAnalysis.insights.dont && reviewerAnalysis.insights.dont.length > 0 && (
                          <div className="space-y-2">
                            <h4 className="text-sm font-semibold text-red-700 flex items-center gap-2">
                              <AlertCircle className="h-4 w-4" /> Avoid This
                            </h4>
                            <ul className="space-y-1">
                              {reviewerAnalysis.insights.dont.map((item: string, i: number) => (
                                <li key={i} className="text-sm text-slate-700 pl-6 relative before:content-['✗'] before:absolute before:left-0 before:text-red-600 before:font-bold">
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* REVIEW MANAGEMENT TAB */}
          {activeTab === "review-management" && (
            <div className="space-y-6 animate-in slide-in-from-left-4 duration-500">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4" data-tour="review-feed">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Live Review Monitor</h2>
                  <p className="text-sm text-slate-500">Real-time sentiment tracking across platforms.</p>
                </div>
                <Button variant="outline" className="border-slate-200">
                  <Filter className="mr-2 h-4 w-4" /> Filter
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { title: "Couldn't put it down!", rating: 5, platform: "Amazon", book: "The Digital Dawn", reviewer: "Sarah M.", sentiment: "positive" },
                  { title: "Engaging but slow start", rating: 4, platform: "Goodreads", book: "Mystery Harbor", reviewer: "BookLover23", sentiment: "mixed" },
                  { title: "Absolutely brilliant!", rating: 5, platform: "BookBub", book: "The Digital Dawn", reviewer: "Jane D.", sentiment: "positive" }
                ].map((review, i) => (
                  <Card key={i} className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, j) => (
                            <Star key={j} className={cn("h-4 w-4", j < review.rating ? "fill-amber-400 text-amber-400" : "text-slate-200")} />
                          ))}
                        </div>
                        <Badge variant="outline" className={cn(
                          review.sentiment === "positive" ? "bg-green-50 text-green-700 border-green-200" : 
                          review.sentiment === "mixed" ? "bg-amber-50 text-amber-700 border-amber-200" : 
                          "bg-slate-50 text-slate-700 border-slate-200"
                        )}>{review.platform}</Badge>
                      </div>
                      <h4 className="font-semibold text-slate-900 mb-2 text-sm">{review.title}</h4>
                      <p className="text-xs text-slate-500 mb-3">{review.book} • by {review.reviewer}</p>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1 text-xs h-7">View Full</Button>
                        <Button variant="outline" size="sm" className="flex-1 text-xs h-7">Respond</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>

      {/* UPGRADE DIALOG */}
      <Dialog open={showUpgradeDialog} onOpenChange={setShowUpgradeDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Choose Your Plan</DialogTitle>
            <DialogDescription>Select the tier that fits your launch goals.</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {[
              { name: "Scout", price: "$29", features: ["50 AI Analyses/mo", "1 Active Campaign", "Email Support"], id: "scout" },
              { name: "Strategist", price: "$79", features: ["Unlimited AI", "5 Campaigns", "Priority Support"], id: "strategist" }
            ].map((plan) => (
              <Card key={plan.id} className="border-slate-200 hover:border-indigo-300 transition-colors cursor-pointer">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                  <div className="text-3xl font-bold text-indigo-600 mb-4">{plan.price}<span className="text-sm text-slate-500">/mo</span></div>
                  <ul className="space-y-2 mb-6">
                    {plan.features.map((f, i) => (
                      <li key={i} className="text-sm text-slate-600 flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full bg-indigo-600 hover:bg-indigo-700" 
                    onClick={() => { setSelectedTier(plan.id); startCheckout(plan.id); }}
                    disabled={checkoutLoading}
                  >
                    {checkoutLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Select {plan.name}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Dashboard;