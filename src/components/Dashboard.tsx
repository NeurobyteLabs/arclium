import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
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
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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

  // Load demo mode and selected tier from database
  useEffect(() => {
    const loadUserPreferences = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Handle Google OAuth redirect - check for pending plan
      const pendingPlan = sessionStorage.getItem('pendingPlan');
      if (pendingPlan) {
        sessionStorage.removeItem('pendingPlan');
        await supabase
          .from('profiles')
          .update({ selected_tier: pendingPlan })
          .eq('id', user.id);
        setSelectedTier(pendingPlan);
      }

      // Check if returning from checkout or if user pressed back button
      const urlParams = new URLSearchParams(window.location.search);
      const checkoutStatus = urlParams.get('checkout');
      const wasRedirectedToCheckout = sessionStorage.getItem('checkoutInProgress');
      
      if (checkoutStatus === 'cancelled') {
        // User cancelled checkout, revert to demo mode
        await supabase
          .from('profiles')
          .update({ demo_mode: true })
          .eq('id', user.id);
        setDemoMode(true);
        sessionStorage.removeItem('checkoutInProgress');
        toast({ 
          title: "Checkout cancelled", 
          description: "You're back in demo mode. Toggle to live mode when ready to upgrade." 
        });
        // Clean up URL
        window.history.replaceState({}, '', '/dashboard');
      } else if (checkoutStatus === 'success') {
        // User completed checkout successfully
        sessionStorage.removeItem('checkoutInProgress');
        toast({ 
          title: "Welcome!", 
          description: "Your subscription is now active." 
        });
        // Clean up URL
        window.history.replaceState({}, '', '/dashboard');
      } else if (wasRedirectedToCheckout) {
        // User was redirected to checkout but didn't complete (pressed back button)
        await supabase
          .from('profiles')
          .update({ demo_mode: true })
          .eq('id', user.id);
        setDemoMode(true);
        sessionStorage.removeItem('checkoutInProgress');
        toast({ 
          title: "Checkout not completed", 
          description: "You're back in demo mode. Toggle to live mode when ready to upgrade." 
        });
      }

      const { data: profile } = await supabase
        .from('profiles')
        .select('demo_mode, selected_tier')
        .eq('id', user.id)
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
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Update demo_mode in database
      await supabase
        .from('profiles')
        .update({ demo_mode: false })
        .eq('id', user.id);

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
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      await supabase
        .from('profiles')
        .update({ demo_mode: true })
        .eq('id', user.id);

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
        sessionStorage.setItem('checkoutInProgress', 'true');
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

  const stats = [
    {
      label: "ARCs Distributed",
      value: "1,247",
      icon: BookOpen,
      change: "+12%",
      changeType: "positive",
    },
    {
      label: "Reviews Generated",
      value: "834",
      icon: Star,
      change: "+24%",
      changeType: "positive",
    },
    { label: "Active Campaigns", value: "8", icon: Activity, change: "+2", changeType: "neutral" },
    { label: "Response Rate", value: "67%", icon: Target, change: "+5%", changeType: "positive" },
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
    <div className="flex-1 space-y-4 sm:space-y-6 p-4 sm:p-6">
      {/* Demo/Live Toggle Banner */}
      <div className="rounded-lg border-2 border-primary/20 bg-primary/5 p-3 sm:p-4">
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
            <Switch
              id="mode-toggle"
              checked={!demoMode}
              onCheckedChange={handleToggleChange}
            />
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Dashboard</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Manage your ARC distribution and review campaigns</p>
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
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="transition-shadow hover:shadow-md">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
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
        <TabsList className="grid w-full max-w-md grid-cols-3 bg-secondary h-auto">
          <TabsTrigger value="overview" className="flex-col sm:flex-row gap-1 sm:gap-2 py-2 text-xs sm:text-sm">
            <BarChart3 className="h-4 w-4" />
            <span className="hidden sm:inline">Overview</span>
            <span className="sm:hidden">Stats</span>
          </TabsTrigger>
          <TabsTrigger value="arc-distribution" className="flex-col sm:flex-row gap-1 sm:gap-2 py-2 text-xs sm:text-sm">
            <BookOpen className="h-4 w-4" />
            <span className="hidden sm:inline">ARC Distribution</span>
            <span className="sm:hidden">ARCs</span>
          </TabsTrigger>
          <TabsTrigger value="review-management" className="flex-col sm:flex-row gap-1 sm:gap-2 py-2 text-xs sm:text-sm">
            <MessageSquare className="h-4 w-4" />
            <span className="hidden sm:inline">Review Management</span>
            <span className="sm:hidden">Reviews</span>
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Recent Activity */}
            <Card className="lg:col-span-2">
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
                    <div
                      key={index}
                      className="flex items-center gap-4 rounded-lg border bg-secondary/20 p-3"
                    >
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
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  <Upload className="mr-2 h-4 w-4" />
                  Upload New Book
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Send className="mr-2 h-4 w-4" />
                  Start ARC Campaign
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Create Review Campaign
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <BarChart3 className="mr-2 h-4 w-4" />
                  View Analytics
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
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold">ARC Distribution</h2>
              <p className="text-sm sm:text-base text-muted-foreground">Manage your Advanced Reader Copy campaigns</p>
            </div>
            <Button size="sm" className="w-full sm:w-auto">
              <Plus className="mr-2 h-4 w-4" />
              New ARC Campaign
            </Button>
          </div>

          {/* Active Campaigns */}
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

          {/* Campaign Analytics */}
          <Card>
            <CardHeader>
              <CardTitle>Campaign Analytics</CardTitle>
              <CardDescription>Performance metrics across all ARC campaigns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-4">
                <div className="text-center">
                  <div className="mb-2 text-3xl font-bold text-primary">89%</div>
                  <p className="text-sm text-muted-foreground">Email Open Rate</p>
                  <p className="text-xs text-green-600">+12% vs last month</p>
                </div>
                <div className="text-center">
                  <div className="mb-2 text-3xl font-bold text-blue-600">67%</div>
                  <p className="text-sm text-muted-foreground">Response Rate</p>
                  <p className="text-xs text-green-600">+8% vs industry avg</p>
                </div>
                <div className="text-center">
                  <div className="mb-2 text-3xl font-bold text-green-600">34%</div>
                  <p className="text-sm text-muted-foreground">Review Conversion</p>
                  <p className="text-xs text-green-600">+5% vs last month</p>
                </div>
                <div className="text-center">
                  <div className="mb-2 text-3xl font-bold text-purple-600">4.6★</div>
                  <p className="text-sm text-muted-foreground">Average Rating</p>
                  <p className="text-xs text-green-600">Quality reviewers</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Review Management Tab */}
        <TabsContent value="review-management" className="space-y-4 sm:space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold">Review Management</h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Manage pre-launch and post-launch review campaigns
              </p>
            </div>
            <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
              <Select defaultValue="all">
                <SelectTrigger className="w-full sm:w-32 text-xs sm:text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Campaigns</SelectItem>
                  <SelectItem value="pre-launch">Pre-Launch</SelectItem>
                  <SelectItem value="post-launch">Post-Launch</SelectItem>
                </SelectContent>
              </Select>
              <Button size="sm" className="whitespace-nowrap">
                <Plus className="mr-1 sm:mr-2 h-4 w-4" />
                <span className="hidden sm:inline">New Campaign</span>
                <span className="sm:hidden">New</span>
              </Button>
            </div>
          </div>

          {/* Campaign Types */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-l-4 border-l-blue-500">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge className="bg-blue-100 text-blue-800">Pre-Launch</Badge>
                  <Clock className="h-5 w-5 text-blue-600" />
                </div>
                <CardTitle>Pre-Launch Campaigns</CardTitle>
                <CardDescription>Build review momentum before your book releases</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between rounded-lg bg-secondary/50 border border-primary/20 p-3">
                    <div>
                      <p className="font-medium">The Digital Dawn - ARC Reviews</p>
                      <p className="text-sm text-muted-foreground">
                        47 ARCs sent • 12 reviews received
                      </p>
                    </div>
                    <Badge className="bg-primary/20 text-primary border border-primary/30">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-secondary/50 border p-3">
                    <div>
                      <p className="font-medium">Mystery Harbor - Pre-Orders</p>
                      <p className="text-sm text-muted-foreground">Launching March 20</p>
                    </div>
                    <Badge variant="secondary">Scheduled</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-green-500">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge className="bg-green-100 text-green-800">Post-Launch</Badge>
                  <Target className="h-5 w-5 text-green-600" />
                </div>
                <CardTitle>Post-Launch Campaigns</CardTitle>
                <CardDescription>Follow up with readers after purchase</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between rounded-lg bg-secondary/50 border border-accent/20 p-3">
                    <div>
                      <p className="font-medium">Romance Series #3 - Follow-ups</p>
                      <p className="text-sm text-muted-foreground">156 emails sent • 23 reviews</p>
                    </div>
                    <Badge className="bg-accent/20 text-accent-foreground border border-accent/30">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-secondary/50 border border-accent/20 p-3">
                    <div>
                      <p className="font-medium">Sci-Fi Adventure - Readers</p>
                      <p className="text-sm text-muted-foreground">89 follow-ups • 34 reviews</p>
                    </div>
                    <Badge className="bg-accent/20 text-accent-foreground border border-accent/30">Active</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Reviews */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Reviews</CardTitle>
                <Button variant="outline" size="sm">
                  <Eye className="mr-2 h-4 w-4" />
                  View All
                </Button>
              </div>
              <CardDescription>Latest reviews across all platforms</CardDescription>
            </CardHeader>
            <CardContent>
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
                      "Absolutely captivating! The world-building is incredible and the characters
                      feel so real..."
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">Sarah M. • 2 hours ago</p>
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
                      "Great cozy mystery with well-developed characters. Looking forward to the
                      next one!"
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">BookLover42 • 5 hours ago</p>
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
                      "This series keeps getting better! The chemistry between the leads is
                      perfect."
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">RomanceReader • 1 day ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Campaign Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Campaign Performance</CardTitle>
              <CardDescription>Review solicitation metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="text-center">
                  <div className="mb-2 text-3xl font-bold text-primary">67%</div>
                  <p className="text-sm text-muted-foreground">Email Response Rate</p>
                  <p className="text-xs text-green-600">+15% above industry average</p>
                </div>
                <div className="text-center">
                  <div className="mb-2 text-3xl font-bold text-green-600">4.6★</div>
                  <p className="text-sm text-muted-foreground">Average Review Rating</p>
                  <p className="text-xs text-green-600">Quality targeting working</p>
                </div>
                <div className="text-center">
                  <div className="mb-2 text-3xl font-bold text-blue-600">24hr</div>
                  <p className="text-sm text-muted-foreground">Avg Response Time</p>
                  <p className="text-xs text-green-600">Fast reviewer engagement</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Upgrade Dialog */}
      <Dialog open={showUpgradeDialog} onOpenChange={async (open) => {
        setShowUpgradeDialog(open);
        if (!open && !demoMode) {
          // User closed dialog without completing checkout, revert to demo mode
          const { data: { user } } = await supabase.auth.getUser();
          if (!user) return;
          
          setDemoMode(true);
          await supabase
            .from('profiles')
            .update({ demo_mode: true })
            .eq('id', user.id);
        }
      }}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle className="text-xl sm:text-2xl">Choose your plan</DialogTitle>
            <DialogDescription className="text-sm sm:text-base">Select a plan to unlock full features</DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 sm:gap-6 md:grid-cols-2 mt-4">
            <Card className="border-border/50 bg-card">
              <CardHeader>
                <CardTitle>Starter</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Ideal for your first launch or testing.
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
                      Up to <b>50 Secure, Watermarked ARCs</b>
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>
                      <b>AI-Enabled Genre Refinement</b> & Prediction Score
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>Basic Download & Click Tracking</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>Manual Review Reminder Notifications</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>
                      <b>Basic Compliance Checklist</b> & Email Support
                    </span>
                  </li>
                </ul>
                <Button className="w-full" disabled={checkoutLoading} onClick={() => startCheckout("starter")}>
                  {checkoutLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    "Continue with Starter"
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card">
              <CardHeader>
                <CardTitle>Professional</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Unlock full automation and higher conversion.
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
                      <b>Unlimited</b> Secure, Watermarked ARCs
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>
                      <b>Full AI Auto-Selection</b> (40% Higher Fit)
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>
                      <b>AI-Driven Outreach</b> & Automated Follow-Ups
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>
                      <b>Real-Time Review Analytics</b> & Tracking
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>
                      <b>Compliance Check</b> & Priority Support
                    </span>
                  </li>
                </ul>
                <Button className="w-full" disabled={checkoutLoading} onClick={() => startCheckout("professional")}>
                  {checkoutLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    "Continue with Professional"
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Dashboard;
