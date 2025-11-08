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
  const planIsValid = plan === "scout" || plan === "strategist";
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
        {/* Scout Plan */}
        <Card className="group relative overflow-hidden border-border/50 bg-gradient-card transition-all duration-500 hover:shadow-glow hover:border-primary/50">
          <div className="absolute inset-0 bg-gradient-brand opacity-0 transition-opacity duration-500 group-hover:opacity-5"></div>
          <div className="relative">
            <CardHeader>
              <CardTitle>Scout</CardTitle>
              <CardDescription className="text-muted-foreground">
                The essential AI-Data toolkit for finding and profiling reviewers.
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
                    <b>AI Reviewer Profiling</b> (Pet Peeves, Style)
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>
                    <b>AI Review Prediction Engine</b> (Rating, Sentiment)
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>
                    <b>AI-Powered Discovery</b> (Unlimited Candidates)
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Reviewer CRM You Own</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Secure ARC Distribution</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Basic Campaign Analytics</span>
                </li>
              </ul>
              <Button className="w-full" disabled={loading} onClick={() => startCheckout("scout")}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Start Scouting"
                )}
              </Button>
            </CardContent>
          </div>
        </Card>

        {/* Strategist Plan */}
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
              <CardTitle>Strategist</CardTitle>
              <CardDescription className="text-muted-foreground">
                The complete AI Co-Pilot to build and run your campaign.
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
                    <b>Everything in Scout</b>
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>
                    <b>AI Campaign Strategy Generator</b>
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>
                    <b>AI Email Optimization Engine</b>
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>
                    <b>AI Campaign Intelligence Dashboard</b>
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Daily AI Recommendations</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Post-Launch Review Tracking</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>AI Review Sentiment Analysis</span>
                </li>
              </ul>
              <Button className="w-full" disabled={loading} onClick={() => startCheckout("strategist")}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Get Your AI Strategist →"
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
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>API Access & White-Label Options</span>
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
