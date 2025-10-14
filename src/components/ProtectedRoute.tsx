import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Loader2 } from "lucide-react";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const [loading, setLoading] = useState(true);
  const [hasSubscription, setHasSubscription] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [needsOnboarding, setNeedsOnboarding] = useState(false);
  const location = useLocation();

  useEffect(() => {
    checkAccess();
  }, []);

  const checkAccess = async () => {
    try {
      // Check authentication
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        setIsAuthenticated(false);
        setLoading(false);
        return;
      }

      setIsAuthenticated(true);
      
      // Check if onboarding is completed (skip if already on welcome page)
      if (location.pathname !== "/welcome") {
        const { data: profile } = await supabase
          .from("profiles")
          .select("onboarding_completed")
          .eq("id", session.user.id)
          .single();

        if (profile && !profile.onboarding_completed) {
          setNeedsOnboarding(true);
          setLoading(false);
          return;
        }
      }
      
      // Allow access to dashboard - users can access in demo mode
      setHasSubscription(true);
      setLoading(false);
    } catch (error) {
      console.error('Error checking access:', error);
      setHasSubscription(false);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth?mode=signin" replace />;
  }

  if (needsOnboarding) {
    return <Navigate to="/welcome" replace />;
  }

  if (!hasSubscription) {
    return <Navigate to="/checkout" replace />;
  }

  return <>{children}</>;
}
