-- Create a validation trigger to prevent direct modification of sensitive fields
CREATE OR REPLACE FUNCTION public.validate_profile_update()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Prevent users from modifying sensitive fields directly
  -- These fields should only be modified by server-side operations
  IF OLD.demo_mode IS DISTINCT FROM NEW.demo_mode THEN
    RAISE EXCEPTION 'Cannot modify demo_mode directly';
  END IF;
  
  IF OLD.selected_tier IS DISTINCT FROM NEW.selected_tier THEN
    RAISE EXCEPTION 'Cannot modify selected_tier directly';
  END IF;
  
  IF OLD.email IS DISTINCT FROM NEW.email THEN
    RAISE EXCEPTION 'Cannot modify email directly';
  END IF;
  
  RETURN NEW;
END;
$$;

-- Create trigger to enforce validation on profile updates
DROP TRIGGER IF EXISTS validate_profile_update_trigger ON public.profiles;
CREATE TRIGGER validate_profile_update_trigger
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.validate_profile_update();

-- Create a secure function to update subscription status (server-side only)
CREATE OR REPLACE FUNCTION public.update_subscription_status(
  p_user_id UUID,
  p_demo_mode BOOLEAN DEFAULT NULL,
  p_selected_tier TEXT DEFAULT NULL
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.profiles
  SET 
    demo_mode = COALESCE(p_demo_mode, demo_mode),
    selected_tier = COALESCE(p_selected_tier, selected_tier),
    updated_at = NOW()
  WHERE id = p_user_id;
END;
$$;

-- Revoke direct execute from public, only service role should call this
REVOKE EXECUTE ON FUNCTION public.update_subscription_status FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.update_subscription_status FROM anon;
REVOKE EXECUTE ON FUNCTION public.update_subscription_status FROM authenticated;