import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { FcGoogle } from "react-icons/fc";

const emailSchema = z.string().email();
const passwordSchema = z.string().min(6, "Password must be at least 6 characters");

export default function Auth() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const mode = (params.get("mode") || "signin").toLowerCase();
  const plan = params.get("plan") || undefined;
  const verified = params.get("verified") === "1";
  const returnTo = params.get("returnTo") || (plan ? `/checkout?plan=${plan}` : "/checkout");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(verified);

  useEffect(() => {
    document.title = mode === "signup" ? "Create your account" : "Sign in";
  }, [mode]);

  // Handle OAuth redirect and email verification
  useEffect(() => {
    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      // Handle email verification redirect (email/password flow)
      if (verified && session?.user) {
        setIsRedirecting(true);
        navigate(returnTo, { replace: true });
        return;
      }

      // Handle Google OAuth redirect: always go to checkout flow first
      if (params.get('provider') === 'google' && session?.user) {
        setIsRedirecting(true);
        const pendingPlan = sessionStorage.getItem('pendingPlan');
        sessionStorage.removeItem('pendingPlan');

        if (pendingPlan) {
          navigate(`/checkout?plan=${pendingPlan}`, { replace: true });
        } else {
          navigate('/checkout', { replace: true });
        }
      }
    });

    // Also check immediately in case session already exists
    if (verified) {
      supabase.auth.getSession().then(({ data }) => {
        if (data.session?.user) {
          setIsRedirecting(true);
          navigate(returnTo, { replace: true });
        }
      });
    }

    return () => listener.subscription.unsubscribe();
  }, [navigate, returnTo, verified, params]);

  const activeTab = useMemo(() => (mode === "signup" ? "signup" : "signin"), [mode]);

  const handleSignIn = async () => {
    try {
      setLoading(true);
      const emailParsed = emailSchema.safeParse(email);
      const passParsed = passwordSchema.safeParse(password);
      if (!emailParsed.success || !passParsed.success) {
        toast({ title: "Invalid credentials", description: "Check your email and password." });
        return;
      }
      const { error, data } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;

      toast({ title: "Signed in", description: "Welcome back!" });

      // In dev mode or with bypass flag, skip subscription check and go directly to dashboard
      if (import.meta.env.DEV || import.meta.env.VITE_BYPASS_SUBSCRIPTION_CHECK === 'true') {
        console.log('[DEV MODE] Skipping subscription check on sign-in');
        navigate("/dashboard", { replace: true });
        return;
      }

      // Check if user has an active subscription
      const { data: subscriptions } = await supabase
        .from('subscriptions')
        .select('status')
        .eq('user_id', data.user.id)
        .eq('status', 'active')
        .limit(1);

      const hasSubscription = subscriptions && subscriptions.length > 0;
      
      // Redirect based on subscription status
      if (hasSubscription) {
        navigate("/dashboard", { replace: true });
      } else {
        navigate("/checkout", { replace: true });
      }
    } catch (err: any) {
      toast({ title: "Sign in failed", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async () => {
    try {
      setLoading(true);
      const emailParsed = emailSchema.safeParse(email);
      const passParsed = passwordSchema.safeParse(password);
      if (!emailParsed.success || !passParsed.success) {
        toast({ title: "Invalid input", description: "Enter a valid email and password." });
        return;
      }
      
      const returnToParam = plan ? `/checkout?plan=${plan}` : "/checkout";
      const redirectUrl = `${window.location.origin}/auth?verified=1&returnTo=${encodeURIComponent(returnToParam)}`;
      
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: redirectUrl },
      });
      
      if (error) throw error;
      
      // Send verification email via edge function
      const { error: emailError } = await supabase.functions.invoke('send-verification-email', {
        body: {
          email,
          verificationLink: redirectUrl,
        }
      });
      
      if (emailError) {
        console.error('Error sending verification email:', emailError);
      }
      
      toast({
        title: "Check your email",
        description: "We've sent you a verification link to complete signup.",
      });
    } catch (err: any) {
      toast({ title: "Sign up failed", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true);
      // Store plan in sessionStorage so we can access it after OAuth redirect
      if (plan) {
        sessionStorage.setItem('pendingPlan', plan);
      }
      
      const redirectUrl = `${window.location.origin}/auth?provider=google`;
      
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl,
        }
      });
      
      if (error) throw error;
    } catch (err: any) {
      toast({ title: "Google sign-in failed", description: err.message, variant: "destructive" });
      setLoading(false);
    }
  };


  const handleTabChange = (value: string) => {
    const newParams = new URLSearchParams(params);
    newParams.set("mode", value);
    navigate(`/auth?${newParams.toString()}`, { replace: true });
  };

  // Show loading state during redirect to prevent flash
  if (isRedirecting) {
    return (
      <div className="container mx-auto max-w-md py-10 flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p className="text-muted-foreground">Redirecting to plan selection...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-md py-10">
      <Card className="border-border/50 bg-card">
        <CardHeader>
          <CardTitle className="text-center">{activeTab === "signup" ? "Create account" : "Sign in"}</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="signin">Sign In</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>

            <TabsContent value="signin" className="mt-4">
              <div className="space-y-4">
                <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <Button className="w-full" onClick={handleSignIn} disabled={loading}>{loading ? "Signing in..." : "Sign In"}</Button>
                
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-border" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleGoogleSignIn}
                  disabled={loading}
                >
                  <FcGoogle className="mr-2 h-5 w-5" />
                  Google
                </Button>
                
                <p className="text-center text-sm text-muted-foreground">
                  Don't have an account? <Link className="text-primary underline" to={plan ? `/auth?mode=signup&plan=${plan}` : "/auth?mode=signup"}>Sign up</Link>
                </p>
              </div>
            </TabsContent>

            <TabsContent value="signup" className="mt-4">
              <div className="space-y-4">
                <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <Button className="w-full" onClick={handleSignUp} disabled={loading}>{loading ? "Creating account..." : "Create Account"}</Button>
                
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-border" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleGoogleSignIn}
                  disabled={loading}
                >
                  <FcGoogle className="mr-2 h-5 w-5" />
                  Google
                </Button>
                
                {plan && (
                  <p className="text-center text-xs text-muted-foreground">Selected plan: <span className="font-medium">{plan}</span>. You'll be redirected to checkout after verification.</p>
                )}
                <p className="text-center text-sm text-muted-foreground">
                  Already have an account? <Link className="text-primary underline" to={plan ? `/auth?mode=signin&plan=${plan}` : "/auth?mode=signin"}>Sign in</Link>
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
