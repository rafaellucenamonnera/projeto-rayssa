CREATE OR REPLACE FUNCTION public.consolidate_source_into_card(p_card_id uuid, p_source text, p_source_record_id uuid, p_fields jsonb, p_evidence jsonb DEFAULT '{}'::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  k text;
  v text;
  v_current text;
  v_status text;
  v_consolidated jsonb := '[]'::jsonb;
  v_divergent jsonb := '[]'::jsonb;
BEGIN
  IF NOT public.has_role(auth.uid(),'admin') THEN
    RAISE EXCEPTION 'Somente administradores podem consolidar dados no card';
  END IF;

  FOR k, v IN SELECT key, value::text FROM jsonb_each_text(COALESCE(p_fields,'{}'::jsonb)) LOOP
    IF COALESCE(btrim(v),'') = '' THEN CONTINUE; END IF;

    -- Só campos de texto existentes no card; campos de controle nunca são gravados por aqui.
    IF k IN ('id','panel_id','stage_id','responsible_user_id','created_by_user_id','created_at','updated_at')
       OR NOT EXISTS (
         SELECT 1 FROM information_schema.columns c
         WHERE c.table_schema = 'public'
           AND c.table_name = 'representative_cards'
           AND c.column_name = k
           AND c.data_type IN ('text','character varying')
       ) THEN
      RAISE EXCEPTION 'Campo não permitido para consolidação: %', k;
    END IF;

    EXECUTE format('SELECT (to_jsonb(t) ->> %L) FROM public.representative_cards t WHERE t.id = $1', k)
      INTO v_current USING p_card_id;

    IF v_current IS NULL OR btrim(v_current) = '' THEN
      EXECUTE format('UPDATE public.representative_cards SET %I = $1 WHERE id = $2', k) USING v, p_card_id;
      v_status := 'consolidado';
      v_consolidated := v_consolidated || jsonb_build_object('field', k, 'value', v);
    ELSIF lower(btrim(v_current)) = lower(btrim(v)) THEN
      v_status := 'consolidado';
      v_consolidated := v_consolidated || jsonb_build_object('field', k, 'value', v);
    ELSE
      v_status := 'divergente';
      v_divergent := v_divergent || jsonb_build_object('field', k, 'card_value', v_current, 'source_value', v);
    END IF;

    INSERT INTO public.card_field_provenance
      (card_id, field_name, field_value, source, source_record_id, evidence, status, created_by)
    VALUES (p_card_id, k, v, p_source, p_source_record_id,
            COALESCE(p_evidence ->> k, p_evidence ->> 'evidence'), v_status, auth.uid());
  END LOOP;

  PERFORM public.record_automation_run('consolidacao_origem',
    CASE WHEN jsonb_array_length(v_divergent) > 0 THEN 'duplicado' ELSE 'sucesso' END,
    p_card_id, NULL, p_source,
    jsonb_build_object('consolidados', v_consolidated, 'divergentes', v_divergent));

  RETURN jsonb_build_object('consolidados', v_consolidated, 'divergentes', v_divergent);
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.consolidate_source_into_card(uuid, text, uuid, jsonb, jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consolidate_source_into_card(uuid, text, uuid, jsonb, jsonb) TO service_role;