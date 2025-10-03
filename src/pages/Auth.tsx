import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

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
  const [resendLoading, setResendLoading] = useState(false);
  const [showResendButton, setShowResendButton] = useState(false);

  useEffect(() => {
    document.title = mode === "signup" ? "Create your account" : "Sign in";
  }, [mode]);

  // If redirected back after email verification, wait for session then continue to plan selection / checkout
  useEffect(() => {
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (verified && session?.user) {
        navigate(returnTo, { replace: true });
      }
    });
    // Also check immediately in case session already exists
    supabase.auth.getSession().then(({ data }) => {
      if (verified && data.session?.user) {
        navigate(returnTo, { replace: true });
      }
    });
    return () => listener.subscription.unsubscribe();
  }, [navigate, returnTo, verified]);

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
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      toast({ title: "Signed in", description: "Welcome back!" });
      navigate("/welcome", { replace: true });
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
      
      const redirectUrl = `${window.location.origin}/auth?verified=1${plan ? `&plan=${plan}` : ""}`;
      
      // Sign up the user
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: redirectUrl },
      });
      if (error) throw error;
      
      // After successful signup, generate OTP for email verification
      if (data.user && !data.user.email_confirmed_at) {
        const { error: otpError } = await supabase.auth.signInWithOtp({
          email,
          options: {
            emailRedirectTo: redirectUrl,
            shouldCreateUser: false,
          }
        });
        
        if (!otpError) {
          // Now send the custom email via our edge function
          await supabase.functions.invoke("send-verification-email", {
            body: { 
              email, 
              verificationLink: redirectUrl 
            },
          });
        }
      }
      
      setShowResendButton(true);
      toast({
        title: "Verify your email",
        description: "We've sent you a verification link. Check your email to continue.",
      });
    } catch (err: any) {
      toast({ title: "Sign up failed", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    try {
      setResendLoading(true);
      const emailParsed = emailSchema.safeParse(email);
      if (!emailParsed.success) {
        toast({ title: "Invalid email", description: "Please enter a valid email address." });
        return;
      }
      
      const redirectUrl = `${window.location.origin}/auth?verified=1${plan ? `&plan=${plan}` : ""}`;
      
      // Request new OTP
      const { error: otpError } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: redirectUrl,
          shouldCreateUser: false,
        }
      });
      
      if (otpError) throw otpError;
      
      // Send custom email
      await supabase.functions.invoke("send-verification-email", {
        body: { 
          email, 
          verificationLink: redirectUrl 
        },
      });
      
      toast({
        title: "Email sent",
        description: "Verification email has been resent. Check your inbox.",
      });
    } catch (err: any) {
      toast({ title: "Failed to resend", description: err.message, variant: "destructive" });
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-md py-10">
      <Card className="border-border/50 bg-card">
        <CardHeader>
          <CardTitle className="text-center">{activeTab === "signup" ? "Create account" : "Sign in"}</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="signin">Sign In</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>

            <TabsContent value="signin" className="mt-4">
              <div className="space-y-4">
                <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <Button className="w-full" onClick={handleSignIn} disabled={loading}>{loading ? "Signing in..." : "Sign In"}</Button>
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
                {showResendButton && (
                  <Button 
                    variant="outline" 
                    className="w-full" 
                    onClick={handleResendVerification} 
                    disabled={resendLoading}
                  >
                    {resendLoading ? "Sending..." : "Resend Verification Email"}
                  </Button>
                )}
                {plan && (
                  <p className="text-center text-xs text-muted-foreground">Selected plan: <span className="font-medium">{plan}</span>. You'll choose or confirm during checkout.</p>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
