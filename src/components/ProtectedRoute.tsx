import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Loader2 } from "lucide-react";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [needsOnboarding, setNeedsOnboarding] = useState(false);
  const location = useLocation();

  useEffect(() => {
    let isMounted = true;

    const checkAccess = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        
        if (!isMounted) return;

        if (!session) {
          setIsAuthenticated(false);
          setNeedsOnboarding(false);
          setLoading(false);
          return;
        }

        setIsAuthenticated(true);
        
        // Check onboarding status only if not on welcome page
        if (location.pathname !== "/welcome") {
          const { data: profile } = await supabase
            .from("profiles")
            .select("onboarding_completed")
            .eq("id", session.user.id)
            .single();

          if (!isMounted) return;

          if (profile && !profile.onboarding_completed) {
            setNeedsOnboarding(true);
            setLoading(false);
            return;
          }
        }
        
        setNeedsOnboarding(false);
        setLoading(false);
      } catch (error) {
        console.error('Error checking access:', error);
        if (isMounted) {
          setIsAuthenticated(false);
          setNeedsOnboarding(false);
          setLoading(false);
        }
      }
    };

    checkAccess();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (isMounted) {
        if (event === 'SIGNED_OUT') {
          setIsAuthenticated(false);
          setNeedsOnboarding(false);
        } else if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
          checkAccess();
        }
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [location.pathname]);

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

  return <>{children}</>;
}
