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
  const returnTo = "/dashboard"; // Always redirect to dashboard after verification

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(verified);
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [signupSuccess, setSignupSuccess] = useState(false);

  useEffect(() => {
    document.title = mode === "signup" ? "Create your account" : "Sign in";
  }, [mode]);

  // Check if this is a password recovery redirect
  useEffect(() => {
    const hashParams = new URLSearchParams(window.location.hash.substring(1));
    const type = hashParams.get("type");
    if (type === "recovery") {
      setShowResetPassword(true);
    }
  }, []);

  // Handle OAuth redirect and email verification
  useEffect(() => {
    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      // Handle email verification redirect (email/password flow)
      if (verified && session?.user) {
        // Save plan to profile if it exists in URL
        if (plan) {
          await supabase.from("profiles").update({ selected_tier: plan }).eq("id", session.user.id);
        }
        setIsRedirecting(true);
        navigate(returnTo, { replace: true });
        return;
      }
    });

    // Also check immediately in case session already exists
    if (verified) {
      supabase.auth.getSession().then(async ({ data }) => {
        if (data.session?.user) {
          // Save plan to profile if it exists in URL
          if (plan) {
            await supabase.from("profiles").update({ selected_tier: plan }).eq("id", data.session.user.id);
          }
          setIsRedirecting(true);
          navigate(returnTo, { replace: true });
        }
      });
    }

    return () => listener.subscription.unsubscribe();
  }, [navigate, returnTo, verified, plan]);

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

      // Check onboarding status to determine redirect
      const { data: profile } = await supabase
        .from("profiles")
        .select("onboarding_completed")
        .eq("id", data.user.id)
        .single();

      if (profile && !profile.onboarding_completed) {
        navigate("/welcome", { replace: true });
      } else {
        navigate("/dashboard", { replace: true });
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

      // Include plan in redirect URL to preserve it after email verification
      const redirectUrl = plan
        ? `${window.location.origin}/auth?verified=1&plan=${plan}`
        : `${window.location.origin}/auth?verified=1`;

      const { error, data } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: redirectUrl },
      });

      if (error) throw error;

      // Save selected tier to profile if plan was selected
      if (plan && data.user) {
        await supabase.from("profiles").update({ selected_tier: plan }).eq("id", data.user.id);
      }

      // Send verification email via edge function
      const { error: emailError } = await supabase.functions.invoke("send-verification-email", {
        body: {
          email,
          verificationLink: redirectUrl,
        },
      });

      if (emailError) {
        console.error("Error sending verification email:", emailError);
      }

      setSignupSuccess(true);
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

  const handleForgotPassword = async () => {
    try {
      setLoading(true);
      const emailParsed = emailSchema.safeParse(email);
      if (!emailParsed.success) {
        toast({ title: "Invalid email", description: "Please enter a valid email address." });
        return;
      }

      const redirectUrl = `${window.location.origin}/auth`;

      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: redirectUrl,
      });

      if (error) throw error;

      toast({
        title: "Check your email",
        description: "We've sent you a password reset link.",
      });
    } catch (err: any) {
      toast({ title: "Password reset failed", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    try {
      setLoading(true);
      const passParsed = passwordSchema.safeParse(newPassword);
      if (!passParsed.success) {
        toast({ title: "Invalid password", description: "Password must be at least 6 characters." });
        return;
      }

      // Call the edge function to reset password with history validation
      const { data, error } = await supabase.functions.invoke("reset-password", {
        body: { newPassword },
      });

      if (error) throw error;
      
      if (data?.error) {
        toast({ 
          title: "Cannot use this password", 
          description: data.error, 
          variant: "destructive" 
        });
        return;
      }

      toast({ title: "Password updated", description: "Your password has been successfully reset." });
      setShowResetPassword(false);
      navigate("/dashboard", { replace: true });
    } catch (err: any) {
      toast({ title: "Password reset failed", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true);
      // Store plan in sessionStorage so we can access it after OAuth redirect
      if (plan) {
        sessionStorage.setItem("pendingPlan", plan);
      }

      // Redirect directly to dashboard to avoid flash
      const redirectUrl = `${window.location.origin}/dashboard`;

      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: redirectUrl,
        },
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
          <p className="text-muted-foreground">Redirecting to dashboard...</p>
        </div>
      </div>
    );
  }

  // Show password reset form if this is a recovery redirect
  if (showResetPassword) {
    return (
      <div className="container mx-auto max-w-md py-10">
        <Card className="border-border/50 bg-card">
          <CardHeader>
            <CardTitle className="text-center">Reset Your Password</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              <Button className="w-full" onClick={handleResetPassword} disabled={loading}>
                {loading ? "Updating..." : "Update Password"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-md py-10">
      <Card className="border-border/50 bg-card">
        <CardHeader>
          <CardTitle className="text-center">{activeTab === "signup" ? "Create Account" : "Sign In"}</CardTitle>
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
                <Input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Button className="w-full" onClick={handleSignIn} disabled={loading}>
                  {loading ? "Signing in..." : "Sign In"}
                </Button>

                <button
                  type="button"
                  onClick={handleForgotPassword}
                  disabled={loading}
                  className="text-sm text-primary hover:underline text-center w-full"
                >
                  Forgot password?
                </button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-border" />
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                  </div>
                </div>

                <Button variant="outline" className="w-full" onClick={handleGoogleSignIn} disabled={loading}>
                  <FcGoogle className="mr-2 h-5 w-5" />
                  Google
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  Don't have an account?{" "}
                  <Link
                    className="text-primary underline"
                    to={plan ? `/auth?mode=signup&plan=${plan}` : "/auth?mode=signup"}
                  >
                    Sign up
                  </Link>
                </p>
              </div>
            </TabsContent>

            <TabsContent value="signup" className="mt-4">
              {signupSuccess ? (
                <div className="space-y-4 text-center py-6">
                  <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <svg
                      className="w-8 h-8 text-primary"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 19v-8.93a2 2 0 01.89-1.664l7-4.666a2 2 0 012.22 0l7 4.666A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-1.14.76a2 2 0 01-2.22 0l-1.14-.76"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold">Check your email</h3>
                  <p className="text-muted-foreground">
                    We've sent a verification link to <span className="font-medium text-foreground">{email}</span>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Click the link in the email to verify your account and complete the signup process.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-4"
                    onClick={() => {
                      setSignupSuccess(false);
                      setEmail("");
                      setPassword("");
                    }}
                  >
                    Back to signup
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                  <Input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <Button className="w-full" onClick={handleSignUp} disabled={loading}>
                    {loading ? "Creating account..." : "Create Account"}
                  </Button>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-border" />
                    </div>
                    <div className="relative flex justify-center text-xs">
                      <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full" onClick={handleGoogleSignIn} disabled={loading}>
                    <FcGoogle className="mr-2 h-5 w-5" />
                    Google
                  </Button>

                  {plan && (
                    <p className="text-center text-xs text-muted-foreground">
                      Selected plan: <span className="font-medium">{plan}</span>. You can upgrade from the dashboard after
                      verification.
                    </p>
                  )}
                  <p className="text-center text-sm text-muted-foreground">
                    Already have an account?{" "}
                    <Link
                      className="text-primary underline"
                      to={plan ? `/auth?mode=signin&plan=${plan}` : "/auth?mode=signin"}
                    >
                      Sign in
                    </Link>
                  </p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
