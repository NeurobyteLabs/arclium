import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@18.5.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.2";

const allowedOrigins = [
  "https://58b08afa-2a08-4382-975a-fc7806bfc15a.lovableproject.com",
  "http://localhost:5173",
  "http://localhost:3000",
];

const getCorsHeaders = (origin: string) => ({
  "Access-Control-Allow-Origin": allowedOrigins.includes(origin) ? origin : allowedOrigins[0],
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
});

serve(async (req) => {
  const origin = req.headers.get("origin") || "";
  const corsHeaders = getCorsHeaders(origin);

  console.log("[CREATE-CHECKOUT] Function invoked", { method: req.method });
  
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_ANON_KEY") ?? ""
  );

  try {
    console.log("[CREATE-CHECKOUT] Processing request");
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      console.log("[CREATE-CHECKOUT] ERROR: Missing authorization header");
      return new Response(JSON.stringify({ error: "Missing authorization header" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 401,
      });
    }

    const token = authHeader.replace("Bearer ", "");
    const { data: userData, error: userError } = await supabase.auth.getUser(token);
    if (userError || !userData.user?.email) {
      console.log("[CREATE-CHECKOUT] ERROR: Authentication failed");
      return new Response(JSON.stringify({ error: "Authentication failed" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 401,
      });
    }
    const userEmail = userData.user.email!;
    const userId = userData.user.id;
    console.log("[CREATE-CHECKOUT] User authenticated", { userId });

    // Validate demo mode status before allowing checkout
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('demo_mode')
      .eq('id', userId)
      .maybeSingle();
    
    if (profileError) {
      console.log("[CREATE-CHECKOUT] Error fetching profile");
      return new Response(JSON.stringify({ error: "Failed to verify user profile" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      });
    }
    
    if (profile?.demo_mode === true) {
      console.log("[CREATE-CHECKOUT] Checkout blocked: user in demo mode");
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
    console.log("[CREATE-CHECKOUT] Request body", { plan, priceId });

    // Determine origin for redirects
    const originHeader = req.headers.get("origin") || "";
    const referer = req.headers.get("referer") || "";
    const redirectOrigin = originHeader || (referer ? new URL(referer).origin : "");
    if (!redirectOrigin) {
      return new Response(JSON.stringify({ error: "Could not determine request origin" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 400,
      });
    }

    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY") || "";
    const stripe = new Stripe(stripeKey, { apiVersion: "2025-08-27.basil" });

    const PLAN_PRICE: Record<string, string> = {
      starter: "price_1SDU4jP4nj4yODCz64Kt2hr5",
      scout: "price_1SDU4jP4nj4yODCz64Kt2hr5",
      professional: "price_1SDU51P4nj4yODCzl3F5cnZF",
      strategist: "price_1SDU51P4nj4yODCzl3F5cnZF",
    };

    const resolvedPrice = (priceId as string) || PLAN_PRICE[(plan || "").toLowerCase()];
    console.log("[CREATE-CHECKOUT] Resolved price", { resolvedPrice, plan });
    if (!resolvedPrice || resolvedPrice.startsWith("price_") === false) {
      console.log("[CREATE-CHECKOUT] ERROR: Invalid price configuration");
      return new Response(JSON.stringify({ error: "Invalid or missing price configuration" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 400,
      });
    }

    // Find or create Stripe customer
    console.log("[CREATE-CHECKOUT] Finding Stripe customer");
    const customers = await stripe.customers.list({ email: userEmail, limit: 1 });
    const customerId = customers.data.length ? customers.data[0].id : undefined;
    console.log("[CREATE-CHECKOUT] Customer lookup complete", { found: !!customerId });

    console.log("[CREATE-CHECKOUT] Creating checkout session");
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      customer_email: customerId ? undefined : userEmail,
      line_items: [
        { price: resolvedPrice, quantity: 1 },
      ],
      mode: "subscription",
      allow_promotion_codes: true,
      success_url: `${redirectOrigin}/dashboard?checkout=success`,
      cancel_url: `${redirectOrigin}/dashboard?checkout=cancelled`,
    });

    console.log("[CREATE-CHECKOUT] Checkout session created", { sessionId: session.id });
    return new Response(JSON.stringify({ url: session.url }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error: any) {
    console.log("[CREATE-CHECKOUT] ERROR:", error.message);
    return new Response(JSON.stringify({ error: error.message ?? "Unknown error" }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
