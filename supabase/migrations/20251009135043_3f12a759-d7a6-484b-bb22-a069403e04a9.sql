-- Add demo_mode and selected_tier columns to profiles table
ALTER TABLE public.profiles
ADD COLUMN demo_mode BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN selected_tier TEXT;

COMMENT ON COLUMN public.profiles.demo_mode IS 'When true, user is in demo mode and can explore the dashboard before subscribing';
COMMENT ON COLUMN public.profiles.selected_tier IS 'Stores the pricing tier selected from pricing cards (if any)';