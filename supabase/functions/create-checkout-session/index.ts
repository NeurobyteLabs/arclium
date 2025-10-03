import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@18.5.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Helper logging util for better debugging in logs
const logStep = (step: string, details?: any) => {
  try {
    const info = details ? ` - ${JSON.stringify(details)}` : "";
    console.log(`[CREATE-CHECKOUT] ${step}${info}`);
  } catch (_) {
    console.log(`[CREATE-CHECKOUT] ${step}`);
  }
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const supabaseClient = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_ANON_KEY") ?? ""
  );

  try {
    logStep("Function started");

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      logStep("Missing Authorization header");
      return new Response(JSON.stringify({ error: "Missing Authorization header" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 401,
      });
    }

    const token = authHeader.replace("Bearer ", "");
    logStep("Decoding JWT");
    let userId = "";
    let userEmail = "";
    try {
      const payloadPart = token.split(".")[1];
      const payloadJson = JSON.parse(atob(payloadPart));
      userId = payloadJson.sub || "";
      userEmail = payloadJson.email || payloadJson.user_metadata?.email || "";
    } catch (_) {
      // ignore
    }

    if (!userId || !userEmail) {
      logStep("JWT missing required claims", { hasUserId: !!userId, hasEmail: !!userEmail });
      return new Response(JSON.stringify({ error: "Authentication failed" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 401,
      });
    }

    logStep("User authenticated", { userId, email: userEmail });
    
    const { priceId, planId } = await req.json().catch(() => ({}) as any);
    if (!priceId) {
      logStep("Missing priceId in body");
      return new Response(JSON.stringify({ error: "Price ID is required" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 400,
      });
    }

    const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", {
      apiVersion: "2025-08-27.basil",
    });

    // Check if customer exists
    const customers = await stripe.customers.list({ email: userEmail, limit: 1 });
    let customerId: string;
    
    if (customers.data.length > 0) {
      customerId = customers.data[0].id;
    } else {
      const customer = await stripe.customers.create({
        email: userEmail,
        metadata: {
          supabase_user_id: userId,
        },
      });
      customerId = customer.id;
    }

    // Determine origin for redirect URLs with a safe fallback
    const originFromHeader = req.headers.get("origin");
    const originFromReferrer = (() => {
      const ref = req.headers.get("referer");
      try { return ref ? new URL(ref).origin : ""; } catch { return ""; }
    })();
    const origin = originFromHeader || originFromReferrer;
    if (!origin) {
      logStep("Missing origin and referer headers");
      return new Response(JSON.stringify({ error: "Unable to determine origin for redirects" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 400,
      });
    }

    // Create checkout session with metadata
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${origin}/welcome`,
      cancel_url: `${origin}/checkout?plan=${planId}`,
      metadata: {
        supabase_user_id: userId,
        user_email: userEmail,
      },
    });

    return new Response(JSON.stringify({ url: session.url }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});
