import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Loader2, CreditCard, Calendar, CheckCircle2, XCircle, Sparkles, Crown, Zap, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Subscription() {
  const [loading, setLoading] = useState(true);
  const [subscribed, setSubscribed] = useState(false);
  const [managingSubscription, setManagingSubscription] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    checkSubscriptionStatus();
  }, []);

  const checkSubscriptionStatus = async () => {
    try {
      setLoading(true);
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        navigate("/auth?mode=signin");
        return;
      }

      const { data, error } = await supabase.functions.invoke("check-subscription", {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });

      if (error) throw error;
      setSubscribed(data?.subscribed || false);
    } catch (error) {
      console.error("Error checking subscription:", error);
      toast({
        title: "Error",
        description: "Failed to check subscription status",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleManageSubscription = async () => {
    try {
      setManagingSubscription(true);
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        navigate("/auth?mode=signin");
        return;
      }

      const { data, error } = await supabase.functions.invoke("customer-portal", {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });

      if (error) throw error;
      
      if (data?.url) {
        window.open(data.url, "_blank");
      }
    } catch (error) {
      console.error("Error opening customer portal:", error);
      toast({
        title: "Error",
        description: "Failed to open subscription management portal",
        variant: "destructive",
      });
    } finally {
      setManagingSubscription(false);
    }
  };

  const handleUpgrade = () => {
    navigate("/checkout");
  };

  if (loading) {
    return (
      <div className="container flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading subscription details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Header Section */}
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 ring-1 ring-primary/10">
              <Crown className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Subscription</h1>
              <p className="text-muted-foreground">Manage your subscription and billing</p>
            </div>
          </div>
        </div>

        {/* Status Card */}
        <Card className="overflow-hidden border-border/50 bg-gradient-to-br from-background to-muted/20">
          <CardHeader className="space-y-4 pb-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1">
                <CardTitle className="flex items-center gap-2 text-xl">
                  {subscribed ? (
                    <>
                      <Sparkles className="h-5 w-5 text-primary" />
                      Premium Plan
                    </>
                  ) : (
                    <>
                      Free Plan
                    </>
                  )}
                </CardTitle>
                <CardDescription>
                  {subscribed 
                    ? "You have full access to all features" 
                    : "Upgrade to unlock premium features"}
                </CardDescription>
              </div>
              <Badge 
                variant={subscribed ? "default" : "secondary"} 
                className={`flex w-fit items-center gap-1.5 px-3 py-1 ${
                  subscribed ? "bg-primary/10 text-primary hover:bg-primary/20" : ""
                }`}
              >
                {subscribed ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Active
                  </>
                ) : (
                  <>
                    <XCircle className="h-3.5 w-3.5" />
                    Inactive
                  </>
                )}
              </Badge>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {subscribed ? (
              <>
                <Separator className="bg-border/50" />
                
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="flex items-start gap-4 rounded-lg bg-background/50 p-4 ring-1 ring-border/50">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <CreditCard className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">Plan Type</p>
                      <p className="mt-1 text-sm text-muted-foreground">Premium Subscription</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 rounded-lg bg-background/50 p-4 ring-1 ring-border/50">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">Billing Cycle</p>
                      <p className="mt-1 text-sm text-muted-foreground">Monthly</p>
                    </div>
                  </div>
                </div>

                <Separator className="bg-border/50" />

                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button
                    onClick={handleManageSubscription}
                    disabled={managingSubscription}
                    size="lg"
                    className="flex-1"
                  >
                    {managingSubscription ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Opening Portal...
                      </>
                    ) : (
                      <>
                        <CreditCard className="mr-2 h-4 w-4" />
                        Manage Subscription
                      </>
                    )}
                  </Button>
                  <Button 
                    onClick={checkSubscriptionStatus} 
                    variant="outline" 
                    size="lg"
                    className="flex-1 sm:flex-initial"
                  >
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Refresh
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div className="rounded-lg border border-dashed border-border bg-muted/30 p-6 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                    <Zap className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">Unlock Premium Features</h3>
                  <p className="mb-6 text-sm text-muted-foreground">
                    Get unlimited ARC campaigns, advanced analytics, and priority support to maximize your book launch success.
                  </p>
                  <Button onClick={handleUpgrade} size="lg" className="w-full sm:w-auto">
                    <Sparkles className="mr-2 h-4 w-4" />
                    View Premium Plans
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Benefits Card */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Premium Benefits
            </CardTitle>
            <CardDescription>Everything included in your subscription</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: Zap, label: "Unlimited ARC campaigns", desc: "Launch as many campaigns as you need" },
                { icon: Sparkles, label: "Advanced analytics", desc: "Deep insights into campaign performance" },
                { icon: Crown, label: "Priority support", desc: "Get help when you need it most" },
                { icon: CheckCircle2, label: "Early access", desc: "Be first to try new features" }
              ].map((benefit, i) => (
                <div 
                  key={i} 
                  className="flex items-start gap-3 rounded-lg bg-muted/30 p-4 transition-all hover:bg-muted/50"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <benefit.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="font-medium text-foreground">{benefit.label}</p>
                    <p className="text-sm text-muted-foreground">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
