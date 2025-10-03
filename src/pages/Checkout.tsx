import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export default function Checkout() {
  const [params] = useSearchParams();
  const plan = (params.get("plan") || "").toLowerCase();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = "Choose your plan";
  }, []);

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
          </CardHeader>
          <CardContent>
            <Button className="w-full" disabled={loading} onClick={() => startCheckout("starter")}>Continue with Starter</Button>
          </CardContent>
        </Card>

        <Card className={`border-border/50 bg-card ${plan === "professional" ? "ring-2 ring-primary" : ""}`}>
          <CardHeader>
            <CardTitle>Professional</CardTitle>
          </CardHeader>
          <CardContent>
            <Button className="w-full" disabled={loading} onClick={() => startCheckout("professional")}>Continue with Professional</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
