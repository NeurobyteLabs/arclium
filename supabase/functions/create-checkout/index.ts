import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@18.5.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_ANON_KEY") ?? ""
  );

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Missing authorization header" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 401,
      });
    }

    const token = authHeader.replace("Bearer ", "");
    const { data: userData, error: userError } = await supabase.auth.getUser(token);
    if (userError || !userData.user?.email) {
      return new Response(JSON.stringify({ error: "Authentication failed" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 401,
      });
    }
    const userEmail = userData.user.email!;
    const userId = userData.user.id;

    // Validate demo mode status before allowing checkout
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('demo_mode')
      .eq('id', userId)
      .maybeSingle();
    
    if (profileError) {
      console.log("Error fetching profile:", profileError.message);
      return new Response(JSON.stringify({ error: "Failed to verify user profile" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      });
    }
    
    if (profile?.demo_mode === true) {
      console.log("Checkout blocked: user in demo mode");
      return new Response(
        JSON.stringify({ 
          error: "Cannot create checkout while in demo mode. Please disable demo mode to access paid features." 
        }), 
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 403,
        }
      );
    }

    const { plan, priceId } = await req.json().catch(() => ({ }));

    // Determine origin for redirects
    const originHeader = req.headers.get("origin") || "";
    const referer = req.headers.get("referer") || "";
    const origin = originHeader || (referer ? new URL(referer).origin : "");
    if (!origin) {
      return new Response(JSON.stringify({ error: "Could not determine request origin" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 400,
      });
    }

    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY") || "";
    const stripe = new Stripe(stripeKey, { apiVersion: "2025-08-27.basil" });

    const PLAN_PRICE: Record<string, string> = {
      starter: "price_1SDU4jP4nj4yODCz64Kt2hr5",
      professional: "price_1SDU51P4nj4yODCzl3F5cnZF",
    };

    const resolvedPrice = (priceId as string) || PLAN_PRICE[(plan || "").toLowerCase()];
    if (!resolvedPrice || resolvedPrice.startsWith("price_") === false) {
      return new Response(JSON.stringify({ error: "Invalid or missing price configuration" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 400,
      });
    }

    // Find or create Stripe customer
    const customers = await stripe.customers.list({ email: userEmail, limit: 1 });
    const customerId = customers.data.length ? customers.data[0].id : undefined;

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      customer_email: customerId ? undefined : userEmail,
      line_items: [
        { price: resolvedPrice, quantity: 1 },
      ],
      mode: "subscription",
      allow_promotion_codes: true,
      success_url: `${origin}/dashboard?checkout=success`,
      cancel_url: `${origin}/dashboard?checkout=cancelled`,
    });

    return new Response(JSON.stringify({ url: session.url }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message ?? "Unknown error" }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
