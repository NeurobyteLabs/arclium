import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const PLANS = {
  starter: {
    id: "prod_T9ngME6rq6gVIp",
    priceId: "price_1SDU4jP4nj4yODCz64Kt2hr5",
    name: "Starter",
    price: "$49/month",
    features: [
      "Up to 50 Secure, Watermarked ARCs",
      "AI-Enabled Genre Refinement",
      "Basic Download & Click Tracking",
      "Manual Review Reminders",
      "Basic Compliance Checklist",
    ],
  },
  professional: {
    id: "prod_T9ng2c7VeR0iw5",
    priceId: "price_1SDU51P4nj4yODCzl3F5cnZF",
    name: "Professional",
    price: "$99/month",
    features: [
      "Unlimited Secure, Watermarked ARCs",
      "Full AI-Powered Reviewer Matchmaking",
      "Automated Pre & Post-Launch Follow-ups",
      "Advanced Analytics Dashboard",
      "Priority Email Support",
    ],
  },
  enterprise: {
    id: "prod_T9mzP54nqJSWkJ",
    priceId: "price_1SDTP5P4nj4yODCzCbsjS6sI",
    name: "Enterprise",
    price: "$249/month",
    features: [
      "Everything in Professional",
      "Unlimited Multi-Book Campaigns",
      "Advanced Thematic Review Analysis",
      "White-Glove Onboarding",
      "Dedicated Account Manager",
      "Custom Integrations",
    ],
  },
};

type PlanKey = keyof typeof PLANS;

const Checkout = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PlanKey>(
    (searchParams.get("plan") as PlanKey) || "professional"
  );

  useEffect(() => {
    const planParam = searchParams.get("plan") as PlanKey;
    const skipSelection = searchParams.get("skipSelection") === "true";
    
    if (planParam && PLANS[planParam]) {
      setSelectedPlan(planParam);
    }

    // Check authentication and handle auto-checkout flow
    const checkAuthAndProceed = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      // If not authenticated, redirect to auth
      if (!session) {
        if (skipSelection) {
          navigate(`/auth?plan=${planParam || selectedPlan}&skipSelection=true&returnTo=/checkout`);
        }
        return;
      }

      // If authenticated and skipSelection is true, auto-redirect to Stripe
      if (skipSelection && planParam && PLANS[planParam]) {
        setLoading(true);
        try {
          const { data, error } = await supabase.functions.invoke("create-checkout-session", {
            body: {
              priceId: PLANS[planParam].priceId,
              planId: PLANS[planParam].id,
            },
          });

          if (error) throw error;

          if (data?.url) {
            window.location.href = data.url;
          } else {
            throw new Error("No checkout URL returned");
          }
        } catch (error: any) {
          console.error("Checkout error:", error);
          toast({
            title: "Checkout Error",
            description: error.message || "Failed to create checkout session",
            variant: "destructive",
          });
          setLoading(false);
        }
      }
    };

    if (skipSelection) {
      checkAuthAndProceed();
    }
  }, [searchParams, navigate, selectedPlan, toast]);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      // If no session, redirect to auth with return URL
      if (!session) {
        const skipSelection = searchParams.get("skipSelection") === "true";
        navigate(`/auth?plan=${selectedPlan}${skipSelection ? '&skipSelection=true' : ''}&returnTo=/checkout`);
        return;
      }

      // Create checkout session
      const { data, error } = await supabase.functions.invoke("create-checkout-session", {
        body: {
          priceId: PLANS[selectedPlan].priceId,
          planId: PLANS[selectedPlan].id,
        },
      });

      if (error) throw error;

      if (data?.url) {
        window.location.href = data.url;
      } else {
        throw new Error("No checkout URL returned");
      }
    } catch (error: any) {
      console.error("Checkout error:", error);
      toast({
        title: "Checkout Error",
        description: error.message || "Failed to create checkout session",
        variant: "destructive",
      });
      setLoading(false);
    }
  };

  const skipSelection = searchParams.get("skipSelection") === "true";

  // Show loading state when auto-triggering checkout
  if (loading && skipSelection) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
          <p className="mt-4 text-lg text-muted-foreground">Redirecting to checkout...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8 text-center">
          <h1 className="mb-4 text-4xl font-bold">Complete Your Subscription</h1>
          <p className="text-xl text-muted-foreground">
            Choose your plan and start automating your book launch today
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
          {Object.entries(PLANS).map(([key, plan]) => (
            <Card
              key={key}
              className={`cursor-pointer transition-all ${
                selectedPlan === key
                  ? "border-2 border-primary shadow-lg"
                  : "border-border/50 hover:border-primary/50"
              }`}
              onClick={() => setSelectedPlan(key as PlanKey)}
            >
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <CardDescription className="text-2xl font-bold">{plan.price}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-600" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button
            size="lg"
            onClick={handleCheckout}
            disabled={loading}
            className="px-12 py-6 text-lg"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Processing...
              </>
            ) : (
              `Continue to Checkout - ${PLANS[selectedPlan].price}`
            )}
          </Button>
          <p className="mt-4 text-sm text-muted-foreground">
            Secure payment powered by Stripe • Cancel anytime
          </p>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
