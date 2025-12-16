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

const log = (step: string, details?: unknown) => {
  console.log(`[CHECK-SUBSCRIPTION] ${step}`, details ?? "");
};

serve(async (req) => {
  const origin = req.headers.get("origin") || "";
  const corsHeaders = getCorsHeaders(origin);

  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  // Create Supabase client (anon key is enough to verify JWT and get user)
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_ANON_KEY") ?? "",
    { auth: { persistSession: false } }
  );

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) throw new Error("No authorization header provided");

    const token = authHeader.replace("Bearer ", "");
    const { data: userData, error: userErr } = await supabase.auth.getUser(token);
    if (userErr) throw new Error(`Authentication error: ${userErr.message}`);
    const user = userData.user;
    if (!user?.email) throw new Error("User not authenticated or email not available");
    log("User authenticated", { userId: user.id });

    // Check demo mode status from database
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('demo_mode')
      .eq('id', user.id)
      .maybeSingle();
    
    if (profileError) {
      log("Error fetching profile");
      throw new Error("Failed to verify user profile");
    }
    
    if (profile?.demo_mode === true) {
      log("User in demo mode, returning demo status");
      return new Response(JSON.stringify({ subscribed: false, demo_mode: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      });
    }
    log("User not in demo mode, checking Stripe subscription");

    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    if (!stripeKey) throw new Error("STRIPE_SECRET_KEY is not set");
    const stripe = new Stripe(stripeKey, { apiVersion: "2025-08-27.basil" });

    // Find Stripe customer by email
    const customers = await stripe.customers.list({ email: user.email, limit: 1 });
    if (customers.data.length === 0) {
      log("No Stripe customer found");
      return new Response(JSON.stringify({ subscribed: false }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      });
    }

    const customerId = customers.data[0].id;
    // Check active subscriptions
    const subscriptions = await stripe.subscriptions.list({
      customer: customerId,
      status: "active",
      limit: 1,
    });

    const hasActive = subscriptions.data.length > 0;
    let tier = null;
    let subscriptionEnd = null;

    if (hasActive) {
      const subscription = subscriptions.data[0];
      const priceId = subscription.items.data[0].price.id;
      subscriptionEnd = new Date(subscription.current_period_end * 1000).toISOString();
      
      // Map price IDs to tier names
      const PRICE_TO_TIER: Record<string, string> = {
        "price_1SDU4jP4nj4yODCz64Kt2hr5": "scout",
        "price_1SDU51P4nj4yODCzl3F5cnZF": "strategist",
      };
      tier = PRICE_TO_TIER[priceId] || null;
      log("Active subscription found", { tier });
    }
    
    log("Subscription check complete", { hasActive, tier });

    return new Response(JSON.stringify({ 
      subscribed: hasActive, 
      tier,
      subscription_end: subscriptionEnd
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    log("ERROR", { message });
    return new Response(JSON.stringify({ error: message, subscribed: false }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  }
});
