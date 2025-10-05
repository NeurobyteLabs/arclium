import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, X, Loader2 } from "lucide-react";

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
            {countdown > 0 ? `Redirecting to checkout in ${countdown}...` : "Redirecting to checkout..."}
          </h2>
          <p className="text-muted-foreground mb-6">Please wait while we prepare your {plan} plan checkout.</p>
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
    <div className="container mx-auto max-w-4xl py-10">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold">Complete your subscription</h1>
        <p className="text-muted-foreground">Select a plan to continue to secure checkout.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className={`border-border/50 bg-card ${plan === "starter" ? "ring-2 ring-primary" : ""}`}>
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
            <Button className="w-full" disabled={loading} onClick={() => startCheckout("starter")}>
              {loading ? (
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

        <Card className={`border-border/50 bg-card ${plan === "professional" ? "ring-2 ring-primary" : ""}`}>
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
            <Button className="w-full" disabled={loading} onClick={() => startCheckout("professional")}>
              {loading ? (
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
    </div>
  );
}
