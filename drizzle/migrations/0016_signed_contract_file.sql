ALTER TABLE public.leads ADD COLUMN IF NOT EXISTS contrato_assinado_url text;
ALTER TABLE public.leads ADD COLUMN IF NOT EXISTS contrato_assinado_nome text;
COMMENT ON COLUMN public.leads.contrato_assinado_url IS 'Caminho no bucket propostas (contratos-assinados/{lead_id}/...) do contrato assinado enviado ao mover o card para Contrato Assinado.';