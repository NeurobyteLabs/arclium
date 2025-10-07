import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Loader2 } from "lucide-react";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const [loading, setLoading] = useState(true);
  const [hasSubscription, setHasSubscription] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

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

      // Skip subscription check in development mode or when bypass flag is set
      if (import.meta.env.DEV || import.meta.env.VITE_BYPASS_SUBSCRIPTION_CHECK === 'true') {
        console.log('[DEV MODE] Skipping subscription check');
        setHasSubscription(true);
        setLoading(false);
        return;
      }

      // Check for active subscription via backend function (Stripe)
      const { data, error } = await supabase.functions.invoke('check-subscription');
      if (error) {
        console.error('check-subscription error:', error);
        setHasSubscription(false);
      } else {
        setHasSubscription(Boolean(data?.subscribed));
      }
    } catch (error) {
      console.error('Error checking access:', error);
      setHasSubscription(false);
    } finally {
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

  if (!hasSubscription) {
    return <Navigate to="/checkout" replace />;
  }

  return <>{children}</>;
}
