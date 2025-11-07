import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, X, Loader2, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Checkout() {
  const [params] = useSearchParams();
  const plan = (params.get("plan") || "").toLowerCase();
  const planIsValid = plan === "starter" || plan === "professional";
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [autoRedirecting, setAutoRedirecting] = useState(planIsValid);
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    document.title = "Choose your plan";
  }, []);

  // Countdown timer for auto-redirect
  useEffect(() => {
    if (!planIsValid || countdown <= 0) return;
    
    const timer = setTimeout(() => {
      setCountdown(prev => prev - 1);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [planIsValid, countdown]);

  // Auto-start checkout if plan is pre-selected from landing page
  useEffect(() => {
    if (planIsValid && countdown === 0) {
      setAutoRedirecting(true);
      startCheckout(plan).finally(() => setAutoRedirecting(false));
    }
  }, [planIsValid, plan, countdown]);

  const handleCancelRedirect = () => {
    setAutoRedirecting(false);
    setCountdown(3);
    navigate("/checkout");
  };

  const ensureAuth = async () => {
    const { data } = await supabase.auth.getSession();
    if (!data.session) {
      navigate(`/auth?mode=signup${plan ? `&plan=${plan}` : ""}`);
      return false;
    }
    return true;
  };

  const startCheckout = async (selectedPlan: string) => {
    const authed = await ensureAuth();
    if (!authed) return;
    try {
      setLoading(true);
      // Ensure user is in live mode before creating checkout
      const { data: userRes } = await supabase.auth.getUser();
      const userId = userRes.user?.id;
      if (userId) {
        await supabase.from('profiles').update({ demo_mode: false, selected_tier: selectedPlan }).eq('id', userId);
      }

      const { data, error } = await supabase.functions.invoke("create-checkout", {
        body: { plan: selectedPlan },
      });
      if (error) throw error;
      if (data?.url) {
        window.location.href = data.url; // Redirect to Stripe Checkout
      } else {
        throw new Error("No checkout URL returned");
      }
    } catch (err: any) {
      toast({ title: "Checkout failed", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  if (planIsValid || autoRedirecting) {
    return (
      <div className="container mx-auto max-w-4xl py-10">
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
          <h2 className="text-2xl font-semibold mb-2">
            {countdown > 0 ? `Redirecting to payment in ${countdown}...` : "Redirecting to payment..."}
          </h2>
          <p className="text-muted-foreground mb-6">Please wait while we prepare your {plan} plan payment.</p>
          {countdown > 0 && (
            <Button variant="outline" onClick={handleCancelRedirect} className="gap-2">
              <X className="h-4 w-4" />
              Cancel
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-6xl py-10">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-3xl font-bold sm:text-4xl">Simple, transparent pricing</h1>
        <p className="text-xl text-muted-foreground">Choose the perfect Co-Pilot for your publishing goals</p>
      </div>

      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
        {/* Starter Plan */}
        <Card className="group relative overflow-hidden border-border/50 bg-gradient-card transition-all duration-500 hover:shadow-glow hover:border-primary/50">
          <div className="absolute inset-0 bg-gradient-brand opacity-0 transition-opacity duration-500 group-hover:opacity-5"></div>
          <div className="relative">
            <CardHeader>
              <CardTitle>Starter</CardTitle>
              <CardDescription className="text-muted-foreground">
                The essential toolkit for a successful and safe launch.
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
                    Up to <b>3 Active Campaigns</b>
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>
                    <b>AI-Assisted List Building</b> (150 candidates/mo)
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>
                    <b>Author-Controlled Verification</b> Workflow
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>
                    <b>Guided Outreach Drafts</b> (Manual Send)
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Traceable, Watermarked ARCs</span>
                </li>
              </ul>
              <Button className="w-full" disabled={loading} onClick={() => startCheckout("starter")}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Get Started"
                )}
              </Button>
            </CardContent>
          </div>
        </Card>

        {/* Professional Plan */}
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
              <CardTitle>Professional</CardTitle>
              <CardDescription className="text-muted-foreground">
                The complete AI Co-Pilot for career authors.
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
                    <b>Unlimited Active Campaigns</b>
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>
                    <b>Full AI Co-Pilot Suite</b> (Unlimited Candidates)
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>
                    <b>One-Click Guided Follow-up System</b>
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>
                    <b>Post-Launch Review Tracking</b>
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Reviewer Relationship Manager (CRM)</span>
                </li>
              </ul>
              <Button className="w-full" disabled={loading} onClick={() => startCheckout("professional")}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Start My AI-Powered Launch"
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
                    Everything in <b>Professional</b>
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
                  <span>AI Sentiment & Thematic Analysis</span>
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
    </div>
  );
}
