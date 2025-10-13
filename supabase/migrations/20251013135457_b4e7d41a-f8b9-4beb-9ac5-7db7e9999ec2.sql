-- Create password_history table to store hashed passwords
CREATE TABLE IF NOT EXISTS public.password_history (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.password_history ENABLE ROW LEVEL SECURITY;

-- Create policy: users can only read their own password history (admin access via service role)
CREATE POLICY "Users can view their own password history"
  ON public.password_history
  FOR SELECT
  USING (auth.uid() = user_id);

-- Create index for faster lookups
CREATE INDEX idx_password_history_user_id ON public.password_history(user_id);

-- Create index for created_at to help with cleanup queries
CREATE INDEX idx_password_history_created_at ON public.password_history(created_at);