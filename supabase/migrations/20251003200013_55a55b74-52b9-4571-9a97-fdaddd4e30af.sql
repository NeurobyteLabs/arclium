-- Create campaigns table to store book/campaign data
CREATE TABLE public.campaigns (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  book_title TEXT NOT NULL,
  book_genre TEXT NOT NULL,
  release_date DATE,
  target_platforms TEXT[] NOT NULL DEFAULT '{}',
  arc_goal INTEGER,
  arcs_distributed INTEGER DEFAULT 0,
  reviews_received INTEGER DEFAULT 0,
  email_open_rate DECIMAL(5,2),
  response_rate DECIMAL(5,2),
  average_rating DECIMAL(3,2),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'paused', 'completed')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view own campaigns"
ON public.campaigns
FOR SELECT
USING (user_id IN (SELECT id FROM public.profiles WHERE id = auth.uid()));

CREATE POLICY "Users can create own campaigns"
ON public.campaigns
FOR INSERT
WITH CHECK (user_id IN (SELECT id FROM public.profiles WHERE id = auth.uid()));

CREATE POLICY "Users can update own campaigns"
ON public.campaigns
FOR UPDATE
USING (user_id IN (SELECT id FROM public.profiles WHERE id = auth.uid()));

CREATE POLICY "Users can delete own campaigns"
ON public.campaigns
FOR DELETE
USING (user_id IN (SELECT id FROM public.profiles WHERE id = auth.uid()));

-- Add trigger for automatic timestamp updates
CREATE TRIGGER update_campaigns_updated_at
BEFORE UPDATE ON public.campaigns
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create index for faster queries
CREATE INDEX idx_campaigns_user_id ON public.campaigns(user_id);
CREATE INDEX idx_campaigns_status ON public.campaigns(status);