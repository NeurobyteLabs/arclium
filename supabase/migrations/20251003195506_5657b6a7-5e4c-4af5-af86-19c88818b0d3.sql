-- Add author information fields to profiles table
ALTER TABLE public.profiles
ADD COLUMN author_name TEXT,
ADD COLUMN pen_name TEXT,
ADD COLUMN primary_genre TEXT,
ADD COLUMN onboarding_completed BOOLEAN DEFAULT false;

-- Update the trigger to mark onboarding as incomplete for new users
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, onboarding_completed)
  VALUES (new.id, new.email, false);
  RETURN new;
END;
$$;