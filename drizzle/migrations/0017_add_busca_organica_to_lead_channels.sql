ALTER TABLE public.leads DROP CONSTRAINT leads_canal_check;

ALTER TABLE public.leads
  ADD CONSTRAINT leads_canal_check
  CHECK (canal IS NULL OR canal = ANY (ARRAY['parceiros'::text, 'prospeccao'::text, 'trafego_pago'::text, 'busca_organica'::text, 'eventos'::text]));