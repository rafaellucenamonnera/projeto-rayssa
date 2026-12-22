CREATE OR REPLACE FUNCTION public.get_commercial_funnel_report(
  p_data_inicio timestamptz DEFAULT NULL,
  p_data_fim timestamptz DEFAULT NULL
)
RETURNS TABLE(etapa text, total_cards bigint)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = 'public'
AS $function$
  WITH etapas_funil AS (
    SELECT *
    FROM (VALUES
      ('novo_lead'::text, 1),
      ('reuniao_agendada'::text, 2),
      ('reuniao_realizada'::text, 3),
      ('proposta_enviada'::text, 4),
      ('lead_convertido'::text, 5),
      ('contrato_enviado'::text, 6),
      ('contrato_assinado'::text, 7)
    ) AS etapas(etapa, ordem)
  ),
  entradas AS (
    SELECT h.lead_id, h.etapa
    FROM public.lead_stage_history h
    JOIN public.leads l ON l.id = h.lead_id
    WHERE l.panel_id = 'comercial'
      AND h.etapa IN (
        'novo_lead',
        'reuniao_agendada',
        'reuniao_realizada',
        'proposta_enviada',
        'lead_convertido',
        'contrato_enviado',
        'contrato_assinado'
      )
      AND (p_data_inicio IS NULL OR h.data_entrada >= p_data_inicio)
      AND (p_data_fim IS NULL OR h.data_entrada < p_data_fim)
  ),
  totais AS (
    SELECT entradas.etapa, COUNT(DISTINCT entradas.lead_id)::bigint AS total_cards
    FROM entradas
    GROUP BY entradas.etapa
  )
  SELECT e.etapa, COALESCE(t.total_cards, 0)::bigint AS total_cards
  FROM etapas_funil e
  LEFT JOIN totais t ON t.etapa = e.etapa
  ORDER BY e.ordem;
$function$;

REVOKE EXECUTE ON FUNCTION public.get_commercial_funnel_report(timestamptz, timestamptz) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_commercial_funnel_report(timestamptz, timestamptz) TO authenticated, service_role;

COMMENT ON FUNCTION public.get_commercial_funnel_report(timestamptz, timestamptz) IS 'Relatório agregado do funil comercial: cards distintos por etapa, com RLS do usuário e filtro exclusivo de data final.';