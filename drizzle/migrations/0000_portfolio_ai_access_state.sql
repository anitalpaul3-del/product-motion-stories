CREATE TABLE public.portfolio_ai_access_state (id text PRIMARY KEY, status integer NOT NULL DEFAULT 403, message text NOT NULL, updated_at timestamptz NOT NULL DEFAULT now());
GRANT ALL ON public.portfolio_ai_access_state TO service_role;
REVOKE ALL ON public.portfolio_ai_access_state FROM anon, authenticated;
ALTER TABLE public.portfolio_ai_access_state ENABLE ROW LEVEL SECURITY;