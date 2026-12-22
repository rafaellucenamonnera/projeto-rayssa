export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      ambassador_card_comment_attachments: {
        Row: {
          ambassador_card_id: string
          comment_id: string
          created_at: string
          created_by: string
          file_name: string
          id: string
          mime_type: string
          size_bytes: number
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          ambassador_card_id: string
          comment_id: string
          created_at?: string
          created_by: string
          file_name: string
          id?: string
          mime_type: string
          size_bytes: number
          storage_path: string
        }
        Update: {
          ambassador_card_id?: string
          comment_id?: string
          created_at?: string
          created_by?: string
          file_name?: string
          id?: string
          mime_type?: string
          size_bytes?: number
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "ambassador_card_comment_attachments_ambassador_card_id_fkey"
            columns: ["ambassador_card_id"]
            isOneToOne: false
            referencedRelation: "ambassador_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ambassador_card_comment_attachments_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "ambassador_card_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ambassador_card_comment_attachments_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      ambassador_card_comments: {
        Row: {
          ambassador_card_id: string
          comentario: string
          data_comentario: string
          etapa: string
          id: string
          user_id: string
          usuario: string
        }
        ComputedFields: never
        Insert: {
          ambassador_card_id: string
          comentario: string
          data_comentario?: string
          etapa: string
          id?: string
          user_id: string
          usuario: string
        }
        Update: {
          ambassador_card_id?: string
          comentario?: string
          data_comentario?: string
          etapa?: string
          id?: string
          user_id?: string
          usuario?: string
        }
        Relationships: [
          {
            foreignKeyName: "ambassador_card_comments_ambassador_card_id_fkey"
            columns: ["ambassador_card_id"]
            isOneToOne: false
            referencedRelation: "ambassador_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ambassador_card_comments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      ambassador_card_tasks: {
        Row: {
          ambassador_card_id: string
          assigned_to: string
          completed_at: string | null
          completed_note: string | null
          created_at: string
          created_by: string | null
          due_at: string
          due_date: string | null
          id: string
          status: string
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ambassador_card_id: string
          assigned_to: string
          completed_at?: string | null
          completed_note?: string | null
          created_at?: string
          created_by?: string | null
          due_at: string
          due_date?: string | null
          id?: string
          status?: string
          titulo: string
          updated_at?: string
        }
        Update: {
          ambassador_card_id?: string
          assigned_to?: string
          completed_at?: string | null
          completed_note?: string | null
          created_at?: string
          created_by?: string | null
          due_at?: string
          due_date?: string | null
          id?: string
          status?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ambassador_card_tasks_ambassador_card_id_fkey"
            columns: ["ambassador_card_id"]
            isOneToOne: false
            referencedRelation: "ambassador_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ambassador_card_tasks_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "ambassador_card_tasks_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      ambassador_cards: {
        Row: {
          city: string | null
          cnpj: string | null
          created_at: string
          created_by_user_id: string
          csv_import_batch_id: string | null
          email: string
          full_name: string
          id: string
          notes: string | null
          panel_id: string
          parceiro_id: string | null
          partner_code: string | null
          phone: string
          region: string | null
          responsible_user_id: string
          source: string | null
          stage_id: string
          state: string | null
          status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          cnpj?: string | null
          created_at?: string
          created_by_user_id: string
          csv_import_batch_id?: string | null
          email: string
          full_name: string
          id?: string
          notes?: string | null
          panel_id: string
          parceiro_id?: string | null
          partner_code?: string | null
          phone: string
          region?: string | null
          responsible_user_id: string
          source?: string | null
          stage_id: string
          state?: string | null
          status?: string | null
          updated_at?: string
        }
        Update: {
          city?: string | null
          cnpj?: string | null
          created_at?: string
          created_by_user_id?: string
          csv_import_batch_id?: string | null
          email?: string
          full_name?: string
          id?: string
          notes?: string | null
          panel_id?: string
          parceiro_id?: string | null
          partner_code?: string | null
          phone?: string
          region?: string | null
          responsible_user_id?: string
          source?: string | null
          stage_id?: string
          state?: string | null
          status?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ambassador_cards_created_by_user_id_fkey"
            columns: ["created_by_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "ambassador_cards_panel_id_fkey"
            columns: ["panel_id"]
            isOneToOne: false
            referencedRelation: "pipeline_panels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ambassador_cards_panel_stage_fk"
            columns: ["panel_id", "stage_id"]
            isOneToOne: false
            referencedRelation: "pipeline_stages_config"
            referencedColumns: ["panel_key", "value"]
          },
          {
            foreignKeyName: "ambassador_cards_parceiro_id_fkey"
            columns: ["parceiro_id"]
            isOneToOne: false
            referencedRelation: "parceiros_comerciais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ambassador_cards_responsible_user_id_fkey"
            columns: ["responsible_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      automation_runs: {
        Row: {
          attempt: number
          card_id: string | null
          cursor: string | null
          error: string | null
          finished_at: string | null
          id: string
          origin: string | null
          payload: NonNullable<Json>
          stage: string
          started_at: string
          status: string
        }
        ComputedFields: never
        Insert: {
          attempt?: number
          card_id?: string | null
          cursor?: string | null
          error?: string | null
          finished_at?: string | null
          id?: string
          origin?: string | null
          payload?: NonNullable<Json>
          stage: string
          started_at?: string
          status?: string
        }
        Update: {
          attempt?: number
          card_id?: string | null
          cursor?: string | null
          error?: string | null
          finished_at?: string | null
          id?: string
          origin?: string | null
          payload?: NonNullable<Json>
          stage?: string
          started_at?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "automation_runs_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "representative_cards"
            referencedColumns: ["id"]
          },
        ]
      }
      canva_material_generations: {
        Row: {
          card_id: string
          cnpj: string | null
          codigo_monnera: string
          created_at: string
          created_by: string | null
          design_id: string
          edit_url: string | null
          edited_page: number | null
          id: string
          metadata: NonNullable<Json>
          public_url: string | null
          public_url_kind: string | null
          source: string
          template_design_id: string | null
          test_mode: boolean
          version: number
          view_url: string | null
        }
        ComputedFields: never
        Insert: {
          card_id: string
          cnpj?: string | null
          codigo_monnera: string
          created_at?: string
          created_by?: string | null
          design_id: string
          edit_url?: string | null
          edited_page?: number | null
          id?: string
          metadata?: NonNullable<Json>
          public_url?: string | null
          public_url_kind?: string | null
          source?: string
          template_design_id?: string | null
          test_mode?: boolean
          version?: number
          view_url?: string | null
        }
        Update: {
          card_id?: string
          cnpj?: string | null
          codigo_monnera?: string
          created_at?: string
          created_by?: string | null
          design_id?: string
          edit_url?: string | null
          edited_page?: number | null
          id?: string
          metadata?: NonNullable<Json>
          public_url?: string | null
          public_url_kind?: string | null
          source?: string
          template_design_id?: string | null
          test_mode?: boolean
          version?: number
          view_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "canva_material_generations_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "representative_cards"
            referencedColumns: ["id"]
          },
        ]
      }
      card_field_provenance: {
        Row: {
          card_id: string
          confidence: string | null
          created_at: string
          created_by: string | null
          evidence: string | null
          field_name: string
          field_value: string | null
          id: string
          source: string
          source_record_id: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          card_id: string
          confidence?: string | null
          created_at?: string
          created_by?: string | null
          evidence?: string | null
          field_name: string
          field_value?: string | null
          id?: string
          source: string
          source_record_id?: string | null
          status?: string
        }
        Update: {
          card_id?: string
          confidence?: string | null
          created_at?: string
          created_by?: string | null
          evidence?: string | null
          field_name?: string
          field_value?: string | null
          id?: string
          source?: string
          source_record_id?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "card_field_provenance_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "representative_cards"
            referencedColumns: ["id"]
          },
        ]
      }
      card_source_links: {
        Row: {
          active: boolean
          card_id: string
          created_at: string
          created_by: string | null
          id: string
          justification: string | null
          link_mode: string
          source: string
          source_record_id: string | null
          thread_id: string | null
          unlink_justification: string | null
          unlinked_at: string | null
          unlinked_by: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          card_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          justification?: string | null
          link_mode?: string
          source: string
          source_record_id?: string | null
          thread_id?: string | null
          unlink_justification?: string | null
          unlinked_at?: string | null
          unlinked_by?: string | null
        }
        Update: {
          active?: boolean
          card_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          justification?: string | null
          link_mode?: string
          source?: string
          source_record_id?: string | null
          thread_id?: string | null
          unlink_justification?: string | null
          unlinked_at?: string | null
          unlinked_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "card_source_links_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "representative_cards"
            referencedColumns: ["id"]
          },
        ]
      }
      commercial_proposals: {
        Row: {
          acceptance_canceled_at: string | null
          acceptance_canceled_by: string | null
          acceptance_cancellation_reason: string | null
          accepted_at: string | null
          accepted_by_email: string | null
          accepted_by_name: string | null
          accepted_ip: string | null
          accepted_user_agent: string | null
          created_at: string
          created_by_user_id: string | null
          id: string
          last_opened_at: string | null
          lead_id: string
          omit_financials: boolean
          omit_financials_reason: string | null
          open_count: number
          opened_at: string | null
          payload: NonNullable<Json>
          pdf_attempts: number
          pdf_error: string | null
          pdf_generated_at: string | null
          pdf_path: string | null
          pdf_processing_started_at: string | null
          pdf_status: string
          proposal_canceled_at: string | null
          proposal_canceled_by: string | null
          proposal_cancellation_reason: string | null
          proposal_name: string | null
          public_url: string | null
          superseded_at: string | null
          superseded_by: string | null
          token: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          acceptance_canceled_at?: string | null
          acceptance_canceled_by?: string | null
          acceptance_cancellation_reason?: string | null
          accepted_at?: string | null
          accepted_by_email?: string | null
          accepted_by_name?: string | null
          accepted_ip?: string | null
          accepted_user_agent?: string | null
          created_at?: string
          created_by_user_id?: string | null
          id?: string
          last_opened_at?: string | null
          lead_id: string
          omit_financials?: boolean
          omit_financials_reason?: string | null
          open_count?: number
          opened_at?: string | null
          payload?: NonNullable<Json>
          pdf_attempts?: number
          pdf_error?: string | null
          pdf_generated_at?: string | null
          pdf_path?: string | null
          pdf_processing_started_at?: string | null
          pdf_status?: string
          proposal_canceled_at?: string | null
          proposal_canceled_by?: string | null
          proposal_cancellation_reason?: string | null
          proposal_name?: string | null
          public_url?: string | null
          superseded_at?: string | null
          superseded_by?: string | null
          token: string
          updated_at?: string
          version?: number
        }
        Update: {
          acceptance_canceled_at?: string | null
          acceptance_canceled_by?: string | null
          acceptance_cancellation_reason?: string | null
          accepted_at?: string | null
          accepted_by_email?: string | null
          accepted_by_name?: string | null
          accepted_ip?: string | null
          accepted_user_agent?: string | null
          created_at?: string
          created_by_user_id?: string | null
          id?: string
          last_opened_at?: string | null
          lead_id?: string
          omit_financials?: boolean
          omit_financials_reason?: string | null
          open_count?: number
          opened_at?: string | null
          payload?: NonNullable<Json>
          pdf_attempts?: number
          pdf_error?: string | null
          pdf_generated_at?: string | null
          pdf_path?: string | null
          pdf_processing_started_at?: string | null
          pdf_status?: string
          proposal_canceled_at?: string | null
          proposal_canceled_by?: string | null
          proposal_cancellation_reason?: string | null
          proposal_name?: string | null
          public_url?: string | null
          superseded_at?: string | null
          superseded_by?: string | null
          token?: string
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "commercial_proposals_created_by_user_id_fkey"
            columns: ["created_by_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "commercial_proposals_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commercial_proposals_superseded_by_fkey"
            columns: ["superseded_by"]
            isOneToOne: false
            referencedRelation: "commercial_proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      contracts: {
        Row: {
          arquivo_proposta_url: string | null
          contrato_pdf_url: string | null
          created_at: string
          data_geracao: string | null
          id: string
          lead_id: string
          numero_proposta: string | null
        }
        ComputedFields: never
        Insert: {
          arquivo_proposta_url?: string | null
          contrato_pdf_url?: string | null
          created_at?: string
          data_geracao?: string | null
          id?: string
          lead_id: string
          numero_proposta?: string | null
        }
        Update: {
          arquivo_proposta_url?: string | null
          contrato_pdf_url?: string | null
          created_at?: string
          data_geracao?: string | null
          id?: string
          lead_id?: string
          numero_proposta?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contracts_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      cross_onboarding_steps: {
        Row: {
          attempt: number
          card_id: string
          codigo_monnera: string | null
          created_at: string
          error: string | null
          finished_at: string | null
          gate_result: Json | null
          id: string
          jira_issue_key: string | null
          message_id: string | null
          payload: Json | null
          started_at: string | null
          status: string
          step: string
          thread_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempt?: number
          card_id: string
          codigo_monnera?: string | null
          created_at?: string
          error?: string | null
          finished_at?: string | null
          gate_result?: Json | null
          id?: string
          jira_issue_key?: string | null
          message_id?: string | null
          payload?: Json | null
          started_at?: string | null
          status?: string
          step: string
          thread_id?: string | null
          updated_at?: string
        }
        Update: {
          attempt?: number
          card_id?: string
          codigo_monnera?: string | null
          created_at?: string
          error?: string | null
          finished_at?: string | null
          gate_result?: Json | null
          id?: string
          jira_issue_key?: string | null
          message_id?: string | null
          payload?: Json | null
          started_at?: string | null
          status?: string
          step?: string
          thread_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cross_onboarding_steps_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "representative_cards"
            referencedColumns: ["id"]
          },
        ]
      }
      documentation_articles: {
        Row: {
          answer: string
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          question: string
          tags: string[]
          title: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          answer: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          question: string
          tags?: string[]
          title: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          answer?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          question?: string
          tags?: string[]
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      documentation_attachments: {
        Row: {
          article_id: string
          created_at: string
          created_by: string | null
          file_name: string
          id: string
          mime_type: string | null
          size_bytes: number | null
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          article_id: string
          created_at?: string
          created_by?: string | null
          file_name: string
          id?: string
          mime_type?: string | null
          size_bytes?: number | null
          storage_path: string
        }
        Update: {
          article_id?: string
          created_at?: string
          created_by?: string | null
          file_name?: string
          id?: string
          mime_type?: string | null
          size_bytes?: number | null
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "documentation_attachments_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "documentation_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      gmail_activation_control: {
        Row: {
          enabled: boolean
          id: boolean
          max_per_execution: number
          stop_reason: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          enabled?: boolean
          id?: boolean
          max_per_execution?: number
          stop_reason?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          enabled?: boolean
          id?: boolean
          max_per_execution?: number
          stop_reason?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      gmail_processed_messages: {
        Row: {
          analysis_result: string | null
          attachments: NonNullable<Json>
          attachments_count: number
          body_snippet: string | null
          cnpj_candidates: NonNullable<Json>
          cnpj_snippet: string | null
          cnpj_source: string | null
          codigo_encontrado: string | null
          conflict_notes: NonNullable<Json>
          created_at: string
          error: string | null
          extracted: NonNullable<Json>
          from_address: string | null
          id: string
          jira_issue_key: string | null
          last_correction_at: string | null
          linked_at: string | null
          linked_by: string | null
          linked_card_snapshot: Json | null
          manual_overrides: NonNullable<Json>
          matched_card_id: string | null
          message_id: string
          mode: string
          observacoes: string | null
          operational_status: string
          origin_domain: string | null
          origin_match_evidence: string | null
          origin_match_type: string | null
          origin_sender: string | null
          pending_reason: string | null
          pending_reason_manual: string | null
          pending_reasons: NonNullable<Json>
          received_at: string | null
          release_rule: string | null
          release_stage: string | null
          released_at: string | null
          released_by: string | null
          representative_card_id: string | null
          reprocessed_at: string | null
          responsavel: string | null
          review_decision: string | null
          review_notes: string | null
          reviewed: boolean
          reviewed_at: string | null
          reviewed_by: string | null
          run_id: string | null
          status: string
          subject: string | null
          test_mode: boolean
          thread_domains: Json | null
          thread_id: string | null
          thread_participants: Json | null
          to_address: string | null
          updated_at: string
          gmail_triage_recompute: Json | null
        }
        ComputedFields: "gmail_triage_recompute"
        Insert: {
          analysis_result?: string | null
          attachments?: NonNullable<Json>
          attachments_count?: number
          body_snippet?: string | null
          cnpj_candidates?: NonNullable<Json>
          cnpj_snippet?: string | null
          cnpj_source?: string | null
          codigo_encontrado?: string | null
          conflict_notes?: NonNullable<Json>
          created_at?: string
          error?: string | null
          extracted?: NonNullable<Json>
          from_address?: string | null
          id?: string
          jira_issue_key?: string | null
          last_correction_at?: string | null
          linked_at?: string | null
          linked_by?: string | null
          linked_card_snapshot?: Json | null
          manual_overrides?: NonNullable<Json>
          matched_card_id?: string | null
          message_id: string
          mode?: string
          observacoes?: string | null
          operational_status?: string
          origin_domain?: string | null
          origin_match_evidence?: string | null
          origin_match_type?: string | null
          origin_sender?: string | null
          pending_reason?: string | null
          pending_reason_manual?: string | null
          pending_reasons?: NonNullable<Json>
          received_at?: string | null
          release_rule?: string | null
          release_stage?: string | null
          released_at?: string | null
          released_by?: string | null
          representative_card_id?: string | null
          reprocessed_at?: string | null
          responsavel?: string | null
          review_decision?: string | null
          review_notes?: string | null
          reviewed?: boolean
          reviewed_at?: string | null
          reviewed_by?: string | null
          run_id?: string | null
          status?: string
          subject?: string | null
          test_mode?: boolean
          thread_domains?: Json | null
          thread_id?: string | null
          thread_participants?: Json | null
          to_address?: string | null
          updated_at?: string
        }
        Update: {
          analysis_result?: string | null
          attachments?: NonNullable<Json>
          attachments_count?: number
          body_snippet?: string | null
          cnpj_candidates?: NonNullable<Json>
          cnpj_snippet?: string | null
          cnpj_source?: string | null
          codigo_encontrado?: string | null
          conflict_notes?: NonNullable<Json>
          created_at?: string
          error?: string | null
          extracted?: NonNullable<Json>
          from_address?: string | null
          id?: string
          jira_issue_key?: string | null
          last_correction_at?: string | null
          linked_at?: string | null
          linked_by?: string | null
          linked_card_snapshot?: Json | null
          manual_overrides?: NonNullable<Json>
          matched_card_id?: string | null
          message_id?: string
          mode?: string
          observacoes?: string | null
          operational_status?: string
          origin_domain?: string | null
          origin_match_evidence?: string | null
          origin_match_type?: string | null
          origin_sender?: string | null
          pending_reason?: string | null
          pending_reason_manual?: string | null
          pending_reasons?: NonNullable<Json>
          received_at?: string | null
          release_rule?: string | null
          release_stage?: string | null
          released_at?: string | null
          released_by?: string | null
          representative_card_id?: string | null
          reprocessed_at?: string | null
          responsavel?: string | null
          review_decision?: string | null
          review_notes?: string | null
          reviewed?: boolean
          reviewed_at?: string | null
          reviewed_by?: string | null
          run_id?: string | null
          status?: string
          subject?: string | null
          test_mode?: boolean
          thread_domains?: Json | null
          thread_id?: string | null
          thread_participants?: Json | null
          to_address?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gmail_processed_messages_matched_card_id_fkey"
            columns: ["matched_card_id"]
            isOneToOne: false
            referencedRelation: "representative_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gmail_processed_messages_representative_card_id_fkey"
            columns: ["representative_card_id"]
            isOneToOne: false
            referencedRelation: "representative_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gmail_processed_messages_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "gmail_sync_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      gmail_sync_runs: {
        Row: {
          created_at: string
          created_count: number
          error_count: number
          error_details: string | null
          fetched_count: number
          finished_at: string | null
          id: string
          mode: string
          processed_count: number
          skipped_count: number
          started_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_count?: number
          error_count?: number
          error_details?: string | null
          fetched_count?: number
          finished_at?: string | null
          id?: string
          mode?: string
          processed_count?: number
          skipped_count?: number
          started_at?: string
        }
        Update: {
          created_at?: string
          created_count?: number
          error_count?: number
          error_details?: string | null
          fetched_count?: number
          finished_at?: string | null
          id?: string
          mode?: string
          processed_count?: number
          skipped_count?: number
          started_at?: string
        }
        Relationships: []
      }
      gmail_triage_corrections: {
        Row: {
          created_at: string
          created_by: string | null
          evidence: NonNullable<Json>
          field: string
          gmail_message_row_id: string
          id: string
          justification: string
          new_value: string | null
          old_value: string | null
          origin: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          evidence?: NonNullable<Json>
          field: string
          gmail_message_row_id: string
          id?: string
          justification: string
          new_value?: string | null
          old_value?: string | null
          origin?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          evidence?: NonNullable<Json>
          field?: string
          gmail_message_row_id?: string
          id?: string
          justification?: string
          new_value?: string | null
          old_value?: string | null
          origin?: string
        }
        Relationships: [
          {
            foreignKeyName: "gmail_triage_corrections_gmail_message_row_id_fkey"
            columns: ["gmail_message_row_id"]
            isOneToOne: false
            referencedRelation: "gmail_processed_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      jira_sync_state: {
        Row: {
          id: string
          last_error: string | null
          last_issue_key: string | null
          last_issue_updated_at: string | null
          last_run_at: string | null
          locked_until: string | null
          paused: boolean
          read_only: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          last_error?: string | null
          last_issue_key?: string | null
          last_issue_updated_at?: string | null
          last_run_at?: string | null
          locked_until?: string | null
          paused?: boolean
          read_only?: boolean
          updated_at?: string
        }
        Update: {
          id?: string
          last_error?: string | null
          last_issue_key?: string | null
          last_issue_updated_at?: string | null
          last_run_at?: string | null
          locked_until?: string | null
          paused?: boolean
          read_only?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      kit_argumentos: {
        Row: {
          created_at: string
          id: string
          objecao: string
          ordem: number
          pilar: string
          pilar_descricao: string | null
          resposta: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          objecao: string
          ordem?: number
          pilar?: string
          pilar_descricao?: string | null
          resposta: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          objecao?: string
          ordem?: number
          pilar?: string
          pilar_descricao?: string | null
          resposta?: string
          updated_at?: string
        }
        Relationships: []
      }
      kit_portfolio: {
        Row: {
          ativo: boolean
          created_at: string
          id: string
          pdf_url: string
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          id?: string
          pdf_url: string
          titulo?: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          id?: string
          pdf_url?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      kit_redes_sociais: {
        Row: {
          comentario: string | null
          created_at: string
          id: string
          imagem_url: string | null
          link: string
          ordem: number
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          comentario?: string | null
          created_at?: string
          id?: string
          imagem_url?: string | null
          link: string
          ordem?: number
          titulo: string
          updated_at?: string
        }
        Update: {
          comentario?: string | null
          created_at?: string
          id?: string
          imagem_url?: string | null
          link?: string
          ordem?: number
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      kit_videos: {
        Row: {
          created_at: string
          descricao: string | null
          id: string
          ordem: number
          subtitulo: string | null
          thumbnail_url: string | null
          titulo: string
          updated_at: string
          video_url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          descricao?: string | null
          id?: string
          ordem?: number
          subtitulo?: string | null
          thumbnail_url?: string | null
          titulo: string
          updated_at?: string
          video_url: string
        }
        Update: {
          created_at?: string
          descricao?: string | null
          id?: string
          ordem?: number
          subtitulo?: string | null
          thumbnail_url?: string | null
          titulo?: string
          updated_at?: string
          video_url?: string
        }
        Relationships: []
      }
      kit_whatsapp_messages: {
        Row: {
          created_at: string
          id: string
          imagem_url: string | null
          mensagem: string
          ordem: number
          subtitulo: string | null
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          imagem_url?: string | null
          mensagem: string
          ordem?: number
          subtitulo?: string | null
          titulo: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          imagem_url?: string | null
          mensagem?: string
          ordem?: number
          subtitulo?: string | null
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      lead_campaign_links: {
        Row: {
          campaign_lead_id: string
          created_at: string
          id: string
          opening_task_id: string | null
          requested_by_user_id: string | null
          success_lead_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign_lead_id: string
          created_at?: string
          id?: string
          opening_task_id?: string | null
          requested_by_user_id?: string | null
          success_lead_id: string
          updated_at?: string
        }
        Update: {
          campaign_lead_id?: string
          created_at?: string
          id?: string
          opening_task_id?: string | null
          requested_by_user_id?: string | null
          success_lead_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_campaign_links_campaign_lead_id_fkey"
            columns: ["campaign_lead_id"]
            isOneToOne: true
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_campaign_links_opening_task_id_fkey"
            columns: ["opening_task_id"]
            isOneToOne: false
            referencedRelation: "lead_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_campaign_links_success_lead_id_fkey"
            columns: ["success_lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_comment_attachments: {
        Row: {
          comment_id: string
          created_at: string
          created_by: string
          file_name: string
          id: string
          lead_id: string
          mime_type: string
          size_bytes: number
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          comment_id: string
          created_at?: string
          created_by: string
          file_name: string
          id?: string
          lead_id: string
          mime_type: string
          size_bytes: number
          storage_path: string
        }
        Update: {
          comment_id?: string
          created_at?: string
          created_by?: string
          file_name?: string
          id?: string
          lead_id?: string
          mime_type?: string
          size_bytes?: number
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_comment_attachments_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "lead_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_comment_attachments_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_comment_mentions: {
        Row: {
          comment_id: string
          created_at: string
          created_by: string
          id: string
          lead_id: string
          mentioned_user_id: string
        }
        ComputedFields: never
        Insert: {
          comment_id: string
          created_at?: string
          created_by: string
          id?: string
          lead_id: string
          mentioned_user_id: string
        }
        Update: {
          comment_id?: string
          created_at?: string
          created_by?: string
          id?: string
          lead_id?: string
          mentioned_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_comment_mentions_comment_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "lead_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_comment_mentions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "lead_comment_mentions_lead_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_comment_mentions_mentioned_fkey"
            columns: ["mentioned_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      lead_comments: {
        Row: {
          comentario: string
          data_comentario: string
          etapa: string
          id: string
          lead_id: string
          user_id: string
          usuario: string
        }
        ComputedFields: never
        Insert: {
          comentario: string
          data_comentario?: string
          etapa: string
          id?: string
          lead_id: string
          user_id: string
          usuario: string
        }
        Update: {
          comentario?: string
          data_comentario?: string
          etapa?: string
          id?: string
          lead_id?: string
          user_id?: string
          usuario?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_comments_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_contatos: {
        Row: {
          cargo: string | null
          comentario: string | null
          created_at: string
          created_by: string | null
          email: string | null
          empresa: string | null
          id: string
          lead_id: string | null
          nome: string
          observacao: string | null
          principal: boolean
          telefone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cargo?: string | null
          comentario?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          empresa?: string | null
          id?: string
          lead_id?: string | null
          nome: string
          observacao?: string | null
          principal?: boolean
          telefone?: string | null
          updated_at?: string
        }
        Update: {
          cargo?: string | null
          comentario?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          empresa?: string | null
          id?: string
          lead_id?: string | null
          nome?: string
          observacao?: string | null
          principal?: boolean
          telefone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      lead_onboarding_links: {
        Row: {
          commercial_lead_id: string
          created_at: string
          id: string
          onboarding_lead_id: string
        }
        ComputedFields: never
        Insert: {
          commercial_lead_id: string
          created_at?: string
          id?: string
          onboarding_lead_id: string
        }
        Update: {
          commercial_lead_id?: string
          created_at?: string
          id?: string
          onboarding_lead_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_onboarding_links_commercial_lead_id_fkey"
            columns: ["commercial_lead_id"]
            isOneToOne: true
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_onboarding_links_onboarding_lead_id_fkey"
            columns: ["onboarding_lead_id"]
            isOneToOne: true
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_stage_history: {
        Row: {
          data_entrada: string
          data_saida: string | null
          dias_na_etapa: number | null
          etapa: string
          id: string
          lead_id: string
          moved_by: string | null
        }
        ComputedFields: never
        Insert: {
          data_entrada?: string
          data_saida?: string | null
          dias_na_etapa?: number | null
          etapa: string
          id?: string
          lead_id: string
          moved_by?: string | null
        }
        Update: {
          data_entrada?: string
          data_saida?: string | null
          dias_na_etapa?: number | null
          etapa?: string
          id?: string
          lead_id?: string
          moved_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_stage_history_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_task_participants: {
        Row: {
          created_at: string
          id: string
          task_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          task_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_task_participants_task_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "lead_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_task_participants_user_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      lead_tasks: {
        Row: {
          assigned_to: string | null
          completed_at: string | null
          completed_note: string | null
          created_at: string
          created_by: string | null
          due_at: string | null
          due_date: string | null
          id: string
          lead_id: string
          reminder_24h_sent_at: string | null
          reminder_48h_sent_at: string | null
          status: string
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          completed_at?: string | null
          completed_note?: string | null
          created_at?: string
          created_by?: string | null
          due_at?: string | null
          due_date?: string | null
          id?: string
          lead_id: string
          reminder_24h_sent_at?: string | null
          reminder_48h_sent_at?: string | null
          status?: string
          titulo: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          completed_at?: string | null
          completed_note?: string | null
          created_at?: string
          created_by?: string | null
          due_at?: string | null
          due_date?: string | null
          id?: string
          lead_id?: string
          reminder_24h_sent_at?: string | null
          reminder_48h_sent_at?: string | null
          status?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_tasks_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "lead_tasks_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "lead_tasks_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_training_panel_campaign_links: {
        Row: {
          campaign_lead_id: string
          created_at: string
          id: string
          source_lead_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_lead_id: string
          created_at?: string
          id?: string
          source_lead_id: string
        }
        Update: {
          campaign_lead_id?: string
          created_at?: string
          id?: string
          source_lead_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_training_panel_campaign_links_campaign_lead_id_fkey"
            columns: ["campaign_lead_id"]
            isOneToOne: true
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_training_panel_campaign_links_source_lead_id_fkey"
            columns: ["source_lead_id"]
            isOneToOne: true
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          auto_lost_at: string | null
          auto_lost_reason: string | null
          cadastro_cliente_data: Json | null
          cadastro_cliente_recebido_at: string | null
          campaign_status_current: string | null
          campaign_status_current_month: string | null
          campaign_status_previous: string | null
          campaign_status_previous_month: string | null
          canal: string | null
          canal_tracao: string | null
          cargo_participante: string | null
          categoria: string | null
          cidade: string | null
          cnpj: string | null
          comissao_vitalicia: boolean
          completion_token: string | null
          consultor: string | null
          contrato_assinado_nome: string | null
          contrato_assinado_url: string | null
          contrato_url: string | null
          csat: number | null
          csat_current: number | null
          csat_current_month: string | null
          csat_direction: string | null
          csat_previous: number | null
          csat_previous_month: string | null
          csat_variation: number | null
          dados_completos: boolean
          data_cadastro: string
          data_contrato_assinado: string | null
          descricao_necessidade: string | null
          email_responsavel: string | null
          endereco_cep: string | null
          endereco_estado: string | null
          endereco_numero: string | null
          endereco_rua: string | null
          erp_utilizado: string | null
          financeiro_editado_em: string | null
          financeiro_editado_por: string | null
          financeiro_preenchido_em: string | null
          financeiro_preenchido_por: string | null
          health_status: string | null
          id: string
          impact_level: string | null
          impacto: string | null
          juros_recebidos: number | null
          mercado: string | null
          modelo_campanha: string | null
          motivo_perda: string | null
          mrr: number | null
          multas_recebidas: number | null
          nome_fantasia: string
          nome_responsavel: string
          numero_funcionarios: number | null
          numero_proposta: string | null
          numero_vendedores: number | null
          origem: string
          panel_id: string
          parceiro_id: string
          parcelas_pagas: number | null
          participantes_reuniao: string | null
          percentual_consultor: number | null
          proposta_status: string | null
          proposta_status_at: string | null
          proposta_url: string | null
          qtd_parcelas: number | null
          quantidade_funcionarios: number | null
          quantidade_lojas: number | null
          razao_social: string | null
          receita_taxa_boleto: number | null
          responsavel_comercial_email: string | null
          responsavel_comercial_nome: string | null
          responsavel_comercial_telefone: string | null
          responsavel_rh_email: string | null
          responsavel_rh_nome: string | null
          responsavel_rh_telefone: string | null
          responsavel_tecnico_email: string | null
          responsavel_tecnico_nome: string | null
          responsavel_tecnico_telefone: string | null
          responsible_user_id: string | null
          revenue_current: number | null
          revenue_current_month: string | null
          revenue_previous: number | null
          revenue_previous_month: string | null
          revenue_total: number
          revenue_variation: number | null
          risco: string | null
          status: string
          status_lead: string
          telefone_responsavel: string
          temperatura: string | null
          teste_monnera_last_diagnostic_id: string | null
          teste_monnera_priority: string | null
          teste_monnera_recommendation: string | null
          teste_monnera_result_color: string | null
          teste_monnera_scores: Json | null
          teste_monnera_solicitou_reuniao: boolean
          teste_monnera_submitted_at: string | null
          tipo_empresa: string | null
          tipo_negocio: string | null
          ultima_atualizacao_at: string | null
          valor_campanhas: number | null
          valor_campanhas_anterior: number | null
          valor_mensalidade: number | null
          valor_mensalidade_anterior: number | null
          valor_pagamento: number | null
          valor_pagamento_anterior: number | null
          valor_setup: number | null
          volume_premiacao_comissao: number | null
        }
        ComputedFields: never
        Insert: {
          auto_lost_at?: string | null
          auto_lost_reason?: string | null
          cadastro_cliente_data?: Json | null
          cadastro_cliente_recebido_at?: string | null
          campaign_status_current?: string | null
          campaign_status_current_month?: string | null
          campaign_status_previous?: string | null
          campaign_status_previous_month?: string | null
          canal?: string | null
          canal_tracao?: string | null
          cargo_participante?: string | null
          categoria?: string | null
          cidade?: string | null
          cnpj?: string | null
          comissao_vitalicia?: boolean
          completion_token?: string | null
          consultor?: string | null
          contrato_assinado_nome?: string | null
          contrato_assinado_url?: string | null
          contrato_url?: string | null
          csat?: number | null
          csat_current?: number | null
          csat_current_month?: string | null
          csat_direction?: string | null
          csat_previous?: number | null
          csat_previous_month?: string | null
          csat_variation?: number | null
          dados_completos?: boolean
          data_cadastro?: string
          data_contrato_assinado?: string | null
          descricao_necessidade?: string | null
          email_responsavel?: string | null
          endereco_cep?: string | null
          endereco_estado?: string | null
          endereco_numero?: string | null
          endereco_rua?: string | null
          erp_utilizado?: string | null
          financeiro_editado_em?: string | null
          financeiro_editado_por?: string | null
          financeiro_preenchido_em?: string | null
          financeiro_preenchido_por?: string | null
          health_status?: string | null
          id?: string
          impact_level?: string | null
          impacto?: string | null
          juros_recebidos?: number | null
          mercado?: string | null
          modelo_campanha?: string | null
          motivo_perda?: string | null
          mrr?: number | null
          multas_recebidas?: number | null
          nome_fantasia: string
          nome_responsavel: string
          numero_funcionarios?: number | null
          numero_proposta?: string | null
          numero_vendedores?: number | null
          origem?: string
          panel_id?: string
          parceiro_id: string
          parcelas_pagas?: number | null
          participantes_reuniao?: string | null
          percentual_consultor?: number | null
          proposta_status?: string | null
          proposta_status_at?: string | null
          proposta_url?: string | null
          qtd_parcelas?: number | null
          quantidade_funcionarios?: number | null
          quantidade_lojas?: number | null
          razao_social?: string | null
          receita_taxa_boleto?: number | null
          responsavel_comercial_email?: string | null
          responsavel_comercial_nome?: string | null
          responsavel_comercial_telefone?: string | null
          responsavel_rh_email?: string | null
          responsavel_rh_nome?: string | null
          responsavel_rh_telefone?: string | null
          responsavel_tecnico_email?: string | null
          responsavel_tecnico_nome?: string | null
          responsavel_tecnico_telefone?: string | null
          responsible_user_id?: string | null
          revenue_current?: number | null
          revenue_current_month?: string | null
          revenue_previous?: number | null
          revenue_previous_month?: string | null
          revenue_total?: number
          revenue_variation?: number | null
          risco?: string | null
          status?: string
          status_lead?: string
          telefone_responsavel: string
          temperatura?: string | null
          teste_monnera_last_diagnostic_id?: string | null
          teste_monnera_priority?: string | null
          teste_monnera_recommendation?: string | null
          teste_monnera_result_color?: string | null
          teste_monnera_scores?: Json | null
          teste_monnera_solicitou_reuniao?: boolean
          teste_monnera_submitted_at?: string | null
          tipo_empresa?: string | null
          tipo_negocio?: string | null
          ultima_atualizacao_at?: string | null
          valor_campanhas?: number | null
          valor_campanhas_anterior?: number | null
          valor_mensalidade?: number | null
          valor_mensalidade_anterior?: number | null
          valor_pagamento?: number | null
          valor_pagamento_anterior?: number | null
          valor_setup?: number | null
          volume_premiacao_comissao?: number | null
        }
        Update: {
          auto_lost_at?: string | null
          auto_lost_reason?: string | null
          cadastro_cliente_data?: Json | null
          cadastro_cliente_recebido_at?: string | null
          campaign_status_current?: string | null
          campaign_status_current_month?: string | null
          campaign_status_previous?: string | null
          campaign_status_previous_month?: string | null
          canal?: string | null
          canal_tracao?: string | null
          cargo_participante?: string | null
          categoria?: string | null
          cidade?: string | null
          cnpj?: string | null
          comissao_vitalicia?: boolean
          completion_token?: string | null
          consultor?: string | null
          contrato_assinado_nome?: string | null
          contrato_assinado_url?: string | null
          contrato_url?: string | null
          csat?: number | null
          csat_current?: number | null
          csat_current_month?: string | null
          csat_direction?: string | null
          csat_previous?: number | null
          csat_previous_month?: string | null
          csat_variation?: number | null
          dados_completos?: boolean
          data_cadastro?: string
          data_contrato_assinado?: string | null
          descricao_necessidade?: string | null
          email_responsavel?: string | null
          endereco_cep?: string | null
          endereco_estado?: string | null
          endereco_numero?: string | null
          endereco_rua?: string | null
          erp_utilizado?: string | null
          financeiro_editado_em?: string | null
          financeiro_editado_por?: string | null
          financeiro_preenchido_em?: string | null
          financeiro_preenchido_por?: string | null
          health_status?: string | null
          id?: string
          impact_level?: string | null
          impacto?: string | null
          juros_recebidos?: number | null
          mercado?: string | null
          modelo_campanha?: string | null
          motivo_perda?: string | null
          mrr?: number | null
          multas_recebidas?: number | null
          nome_fantasia?: string
          nome_responsavel?: string
          numero_funcionarios?: number | null
          numero_proposta?: string | null
          numero_vendedores?: number | null
          origem?: string
          panel_id?: string
          parceiro_id?: string
          parcelas_pagas?: number | null
          participantes_reuniao?: string | null
          percentual_consultor?: number | null
          proposta_status?: string | null
          proposta_status_at?: string | null
          proposta_url?: string | null
          qtd_parcelas?: number | null
          quantidade_funcionarios?: number | null
          quantidade_lojas?: number | null
          razao_social?: string | null
          receita_taxa_boleto?: number | null
          responsavel_comercial_email?: string | null
          responsavel_comercial_nome?: string | null
          responsavel_comercial_telefone?: string | null
          responsavel_rh_email?: string | null
          responsavel_rh_nome?: string | null
          responsavel_rh_telefone?: string | null
          responsavel_tecnico_email?: string | null
          responsavel_tecnico_nome?: string | null
          responsavel_tecnico_telefone?: string | null
          responsible_user_id?: string | null
          revenue_current?: number | null
          revenue_current_month?: string | null
          revenue_previous?: number | null
          revenue_previous_month?: string | null
          revenue_total?: number
          revenue_variation?: number | null
          risco?: string | null
          status?: string
          status_lead?: string
          telefone_responsavel?: string
          temperatura?: string | null
          teste_monnera_last_diagnostic_id?: string | null
          teste_monnera_priority?: string | null
          teste_monnera_recommendation?: string | null
          teste_monnera_result_color?: string | null
          teste_monnera_scores?: Json | null
          teste_monnera_solicitou_reuniao?: boolean
          teste_monnera_submitted_at?: string | null
          tipo_empresa?: string | null
          tipo_negocio?: string | null
          ultima_atualizacao_at?: string | null
          valor_campanhas?: number | null
          valor_campanhas_anterior?: number | null
          valor_mensalidade?: number | null
          valor_mensalidade_anterior?: number | null
          valor_pagamento?: number | null
          valor_pagamento_anterior?: number | null
          valor_setup?: number | null
          volume_premiacao_comissao?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "leads_panel_id_fkey"
            columns: ["panel_id"]
            isOneToOne: false
            referencedRelation: "pipeline_panels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_parceiro_id_fkey"
            columns: ["parceiro_id"]
            isOneToOne: false
            referencedRelation: "parceiros_comerciais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_teste_monnera_last_diagnostic_id_fkey"
            columns: ["teste_monnera_last_diagnostic_id"]
            isOneToOne: false
            referencedRelation: "teste_monnera_diagnosticos"
            referencedColumns: ["id"]
          },
        ]
      }
      links_parceiros: {
        Row: {
          ativo: boolean
          codigo_link: string
          data_criacao: string
          id: string
          parceiro_id: string
          url_link: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          codigo_link: string
          data_criacao?: string
          id?: string
          parceiro_id: string
          url_link: string
        }
        Update: {
          ativo?: boolean
          codigo_link?: string
          data_criacao?: string
          id?: string
          parceiro_id?: string
          url_link?: string
        }
        Relationships: [
          {
            foreignKeyName: "links_parceiros_parceiro_id_fkey"
            columns: ["parceiro_id"]
            isOneToOne: false
            referencedRelation: "parceiros_comerciais"
            referencedColumns: ["id"]
          },
        ]
      }
      lojas: {
        Row: {
          cnpj: string
          created_at: string
          id: string
          lead_id: string
          nome_interno: string
          razao_social: string
        }
        ComputedFields: never
        Insert: {
          cnpj: string
          created_at?: string
          id?: string
          lead_id: string
          nome_interno: string
          razao_social: string
        }
        Update: {
          cnpj?: string
          created_at?: string
          id?: string
          lead_id?: string
          nome_interno?: string
          razao_social?: string
        }
        Relationships: [
          {
            foreignKeyName: "lojas_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      module_permissions: {
        Row: {
          acao: string
          id: string
          modulo: string
          permitido: boolean
          updated_at: string
          updated_by: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          acao: string
          id?: string
          modulo: string
          permitido?: boolean
          updated_at?: string
          updated_by?: string | null
          user_id: string
        }
        Update: {
          acao?: string
          id?: string
          modulo?: string
          permitido?: boolean
          updated_at?: string
          updated_by?: string | null
          user_id?: string
        }
        Relationships: []
      }
      notification_deliveries: {
        Row: {
          channel: string
          created_at: string
          delivery_key: string | null
          error: string | null
          id: string
          notification_id: string
          sent_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          channel: string
          created_at?: string
          delivery_key?: string | null
          error?: string | null
          id?: string
          notification_id: string
          sent_at?: string | null
          status?: string
        }
        Update: {
          channel?: string
          created_at?: string
          delivery_key?: string | null
          error?: string | null
          id?: string
          notification_id?: string
          sent_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_deliveries_notification_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          action_url: string | null
          actor_user_id: string | null
          comment_id: string | null
          created_at: string
          id: string
          lead_id: string | null
          message: string
          metadata: NonNullable<Json>
          read_at: string | null
          recipient_user_id: string
          representative_card_id: string | null
          task_id: string | null
          title: string
          type: string
        }
        ComputedFields: never
        Insert: {
          action_url?: string | null
          actor_user_id?: string | null
          comment_id?: string | null
          created_at?: string
          id?: string
          lead_id?: string | null
          message: string
          metadata?: NonNullable<Json>
          read_at?: string | null
          recipient_user_id: string
          representative_card_id?: string | null
          task_id?: string | null
          title: string
          type: string
        }
        Update: {
          action_url?: string | null
          actor_user_id?: string | null
          comment_id?: string | null
          created_at?: string
          id?: string
          lead_id?: string | null
          message?: string
          metadata?: NonNullable<Json>
          read_at?: string | null
          recipient_user_id?: string
          representative_card_id?: string | null
          task_id?: string | null
          title?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_actor_fkey"
            columns: ["actor_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "notifications_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "lead_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_recipient_fkey"
            columns: ["recipient_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "notifications_representative_card_id_fkey"
            columns: ["representative_card_id"]
            isOneToOne: false
            referencedRelation: "representative_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "lead_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_email_sends: {
        Row: {
          assunto: string
          card_id: string | null
          codigo_parceiro: string
          created_at: string
          created_by: string | null
          destinatarios: string[]
          erro_mensagem: string | null
          gmail_account: string | null
          html_snapshot: string | null
          id: string
          is_resend: boolean
          link_material: string
          message_id: string | null
          nome_parceiro: string
          resend_of: string | null
          sent_at: string | null
          status: string
          template_name: string
          template_version: string
          test_mode: boolean
          thread_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assunto: string
          card_id?: string | null
          codigo_parceiro: string
          created_at?: string
          created_by?: string | null
          destinatarios?: string[]
          erro_mensagem?: string | null
          gmail_account?: string | null
          html_snapshot?: string | null
          id?: string
          is_resend?: boolean
          link_material: string
          message_id?: string | null
          nome_parceiro: string
          resend_of?: string | null
          sent_at?: string | null
          status?: string
          template_name?: string
          template_version?: string
          test_mode?: boolean
          thread_id?: string | null
          updated_at?: string
        }
        Update: {
          assunto?: string
          card_id?: string | null
          codigo_parceiro?: string
          created_at?: string
          created_by?: string | null
          destinatarios?: string[]
          erro_mensagem?: string | null
          gmail_account?: string | null
          html_snapshot?: string | null
          id?: string
          is_resend?: boolean
          link_material?: string
          message_id?: string | null
          nome_parceiro?: string
          resend_of?: string | null
          sent_at?: string | null
          status?: string
          template_name?: string
          template_version?: string
          test_mode?: boolean
          thread_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_email_sends_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "representative_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_email_sends_resend_of_fkey"
            columns: ["resend_of"]
            isOneToOne: false
            referencedRelation: "onboarding_email_sends"
            referencedColumns: ["id"]
          },
        ]
      }
      pagamentos_consultores: {
        Row: {
          created_at: string
          data_competencia: string | null
          data_pagamento: string | null
          id: string
          lead_id: string | null
          parceiro_id: string
          status_pagamento: string
          updated_at: string
          valor_comissao: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_competencia?: string | null
          data_pagamento?: string | null
          id?: string
          lead_id?: string | null
          parceiro_id: string
          status_pagamento?: string
          updated_at?: string
          valor_comissao?: number
        }
        Update: {
          created_at?: string
          data_competencia?: string | null
          data_pagamento?: string | null
          id?: string
          lead_id?: string | null
          parceiro_id?: string
          status_pagamento?: string
          updated_at?: string
          valor_comissao?: number
        }
        Relationships: [
          {
            foreignKeyName: "pagamentos_consultores_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pagamentos_consultores_parceiro_id_fkey"
            columns: ["parceiro_id"]
            isOneToOne: false
            referencedRelation: "parceiros_comerciais"
            referencedColumns: ["id"]
          },
        ]
      }
      parceiros_comerciais: {
        Row: {
          aprovado: boolean
          ativo: boolean
          cliente_monnera: boolean | null
          cliente_monnera_cnpj: string | null
          codigo_parceiro: string
          cpf: string
          data_cadastro: string
          email: string
          id: string
          nome: string
          slug_consultor: string | null
          telefone_ddd: string
          telefone_numero: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          aprovado?: boolean
          ativo?: boolean
          cliente_monnera?: boolean | null
          cliente_monnera_cnpj?: string | null
          codigo_parceiro: string
          cpf: string
          data_cadastro?: string
          email: string
          id?: string
          nome: string
          slug_consultor?: string | null
          telefone_ddd: string
          telefone_numero: string
          user_id?: string | null
        }
        Update: {
          aprovado?: boolean
          ativo?: boolean
          cliente_monnera?: boolean | null
          cliente_monnera_cnpj?: string | null
          codigo_parceiro?: string
          cpf?: string
          data_cadastro?: string
          email?: string
          id?: string
          nome?: string
          slug_consultor?: string | null
          telefone_ddd?: string
          telefone_numero?: string
          user_id?: string | null
        }
        Relationships: []
      }
      permission_change_logs: {
        Row: {
          acao: string
          changed_at: string
          changed_by: string | null
          id: string
          modulo: string
          permitido: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          acao: string
          changed_at?: string
          changed_by?: string | null
          id?: string
          modulo: string
          permitido: boolean
          user_id: string
        }
        Update: {
          acao?: string
          changed_at?: string
          changed_by?: string | null
          id?: string
          modulo?: string
          permitido?: boolean
          user_id?: string
        }
        Relationships: []
      }
      pipeline_panel_edit_history: {
        Row: {
          action_type: string
          created_at: string
          created_by: string | null
          id: string
          panel_id: string
          reverted_at: string | null
          snapshot: NonNullable<Json>
          summary: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          created_at?: string
          created_by?: string | null
          id?: string
          panel_id: string
          reverted_at?: string | null
          snapshot: NonNullable<Json>
          summary: string
        }
        Update: {
          action_type?: string
          created_at?: string
          created_by?: string | null
          id?: string
          panel_id?: string
          reverted_at?: string | null
          snapshot?: NonNullable<Json>
          summary?: string
        }
        Relationships: []
      }
      pipeline_panels: {
        Row: {
          created_at: string
          id: string
          name: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id: string
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      pipeline_stages_config: {
        Row: {
          created_at: string
          followup_message: string | null
          followup_message_updated_at: string | null
          id: string
          label: string
          panel_key: string
          sort_order: number
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          followup_message?: string | null
          followup_message_updated_at?: string | null
          id?: string
          label: string
          panel_key?: string
          sort_order?: number
          updated_at?: string
          value: string
        }
        Update: {
          created_at?: string
          followup_message?: string | null
          followup_message_updated_at?: string | null
          id?: string
          label?: string
          panel_key?: string
          sort_order?: number
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          ativo: boolean
          can_be_responsible: boolean
          data_criacao: string
          id: string
          nome: string
          primeiro_acesso: boolean
          telefone: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          can_be_responsible?: boolean
          data_criacao?: string
          id?: string
          nome: string
          primeiro_acesso?: boolean
          telefone?: string | null
          user_id: string
        }
        Update: {
          ativo?: boolean
          can_be_responsible?: boolean
          data_criacao?: string
          id?: string
          nome?: string
          primeiro_acesso?: boolean
          telefone?: string | null
          user_id?: string
        }
        Relationships: []
      }
      protected_entities: {
        Row: {
          card_id: string | null
          cnpj_normalizado: string | null
          created_at: string
          id: string
          motivo: string
        }
        ComputedFields: never
        Insert: {
          card_id?: string | null
          cnpj_normalizado?: string | null
          created_at?: string
          id?: string
          motivo: string
        }
        Update: {
          card_id?: string | null
          cnpj_normalizado?: string | null
          created_at?: string
          id?: string
          motivo?: string
        }
        Relationships: [
          {
            foreignKeyName: "protected_entities_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "representative_cards"
            referencedColumns: ["id"]
          },
        ]
      }
      representative_card_attachments: {
        Row: {
          content_sha256: string | null
          created_at: string
          created_by: string | null
          file_name: string
          id: string
          mime_type: string | null
          representative_card_id: string
          size_bytes: number | null
          storage_path: string
          task_id: string | null
        }
        ComputedFields: never
        Insert: {
          content_sha256?: string | null
          created_at?: string
          created_by?: string | null
          file_name: string
          id?: string
          mime_type?: string | null
          representative_card_id: string
          size_bytes?: number | null
          storage_path: string
          task_id?: string | null
        }
        Update: {
          content_sha256?: string | null
          created_at?: string
          created_by?: string | null
          file_name?: string
          id?: string
          mime_type?: string | null
          representative_card_id?: string
          size_bytes?: number | null
          storage_path?: string
          task_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "representative_card_attachments_representative_card_id_fkey"
            columns: ["representative_card_id"]
            isOneToOne: false
            referencedRelation: "representative_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "representative_card_attachments_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "representative_card_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      representative_card_comment_attachments: {
        Row: {
          comment_id: string
          created_at: string
          created_by: string
          file_name: string
          id: string
          mime_type: string
          representative_card_id: string
          size_bytes: number
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          comment_id: string
          created_at?: string
          created_by: string
          file_name: string
          id?: string
          mime_type: string
          representative_card_id: string
          size_bytes: number
          storage_path: string
        }
        Update: {
          comment_id?: string
          created_at?: string
          created_by?: string
          file_name?: string
          id?: string
          mime_type?: string
          representative_card_id?: string
          size_bytes?: number
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "representative_card_comment_attachm_representative_card_id_fkey"
            columns: ["representative_card_id"]
            isOneToOne: false
            referencedRelation: "representative_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "representative_card_comment_attachments_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "representative_card_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      representative_card_comments: {
        Row: {
          comentario: string | null
          comment: string | null
          created_at: string
          data_comentario: string
          etapa: string | null
          id: string
          representative_card_id: string
          user_id: string
          usuario: string | null
        }
        ComputedFields: never
        Insert: {
          comentario?: string | null
          comment?: string | null
          created_at?: string
          data_comentario?: string
          etapa?: string | null
          id?: string
          representative_card_id: string
          user_id: string
          usuario?: string | null
        }
        Update: {
          comentario?: string | null
          comment?: string | null
          created_at?: string
          data_comentario?: string
          etapa?: string | null
          id?: string
          representative_card_id?: string
          user_id?: string
          usuario?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "representative_card_comments_representative_card_id_fkey"
            columns: ["representative_card_id"]
            isOneToOne: false
            referencedRelation: "representative_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "representative_card_comments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      representative_card_dossiers: {
        Row: {
          created_at: string
          created_by_user_id: string
          description: string | null
          file_url: string | null
          id: string
          representative_card_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by_user_id: string
          description?: string | null
          file_url?: string | null
          id?: string
          representative_card_id: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by_user_id?: string
          description?: string | null
          file_url?: string | null
          id?: string
          representative_card_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "representative_card_dossiers_created_by_user_id_fkey"
            columns: ["created_by_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "representative_card_dossiers_representative_card_id_fkey"
            columns: ["representative_card_id"]
            isOneToOne: false
            referencedRelation: "representative_cards"
            referencedColumns: ["id"]
          },
        ]
      }
      representative_card_history: {
        Row: {
          action: string
          actor_label: string
          actor_user_id: string | null
          created_at: string
          destination_stage_id: string | null
          id: string
          payload: NonNullable<Json>
          representative_card_id: string
          source_stage_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_label?: string
          actor_user_id?: string | null
          created_at?: string
          destination_stage_id?: string | null
          id?: string
          payload?: NonNullable<Json>
          representative_card_id: string
          source_stage_id?: string | null
        }
        Update: {
          action?: string
          actor_label?: string
          actor_user_id?: string | null
          created_at?: string
          destination_stage_id?: string | null
          id?: string
          payload?: NonNullable<Json>
          representative_card_id?: string
          source_stage_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "representative_card_history_representative_card_id_fkey"
            columns: ["representative_card_id"]
            isOneToOne: false
            referencedRelation: "representative_cards"
            referencedColumns: ["id"]
          },
        ]
      }
      representative_card_meetings: {
        Row: {
          created_at: string
          created_by_user_id: string
          id: string
          meeting_date: string
          notes: string | null
          representative_card_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by_user_id: string
          id?: string
          meeting_date: string
          notes?: string | null
          representative_card_id: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by_user_id?: string
          id?: string
          meeting_date?: string
          notes?: string | null
          representative_card_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "representative_card_meetings_created_by_user_id_fkey"
            columns: ["created_by_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "representative_card_meetings_representative_card_id_fkey"
            columns: ["representative_card_id"]
            isOneToOne: false
            referencedRelation: "representative_cards"
            referencedColumns: ["id"]
          },
        ]
      }
      representative_card_notes: {
        Row: {
          content: string
          created_at: string
          created_by: string | null
          id: string
          representative_card_id: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          created_by?: string | null
          id?: string
          representative_card_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          content?: string
          created_at?: string
          created_by?: string | null
          id?: string
          representative_card_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "representative_card_notes_representative_card_id_fkey"
            columns: ["representative_card_id"]
            isOneToOne: false
            referencedRelation: "representative_cards"
            referencedColumns: ["id"]
          },
        ]
      }
      representative_card_tasks: {
        Row: {
          assigned_to: string
          completed_at: string | null
          completed_note: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          descricao: string | null
          due_at: string
          due_date: string | null
          id: string
          representative_card_id: string
          status: string
          titulo: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_to: string
          completed_at?: string | null
          completed_note?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          descricao?: string | null
          due_at: string
          due_date?: never
          id?: string
          representative_card_id: string
          status?: string
          titulo: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          assigned_to?: string
          completed_at?: string | null
          completed_note?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          descricao?: string | null
          due_at?: string
          due_date?: never
          id?: string
          representative_card_id?: string
          status?: string
          titulo?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "representative_card_tasks_representative_card_id_fkey"
            columns: ["representative_card_id"]
            isOneToOne: false
            referencedRelation: "representative_cards"
            referencedColumns: ["id"]
          },
        ]
      }
      representative_cards: {
        Row: {
          blocked_at: string | null
          blocked_by: string | null
          blocked_reason: string | null
          blocked_source: string | null
          canva_design_id: string | null
          canva_internal_url: string | null
          canva_material_codigo: string | null
          canva_material_generated_at: string | null
          canva_material_source: string | null
          canva_material_url: string | null
          canva_material_version: number | null
          canva_public_url: string | null
          city: string | null
          cnpj: string | null
          codigo_evidencia: Json | null
          codigo_monnera: string | null
          codigo_recebido_at: string | null
          codigo_source: string | null
          codigo_teste: boolean
          contratante_monnera: string | null
          created_at: string
          created_by_user_id: string
          csv_import_batch_id: string | null
          email: string | null
          field_sources: NonNullable<Json>
          focal_email: string | null
          focal_name: string | null
          focal_phone: string | null
          full_name: string
          id: string
          is_blocked: boolean
          is_protected: boolean
          jira_created_at: string | null
          jira_issue_key: string | null
          jira_issue_status: string | null
          jira_last_error: string | null
          jira_synced_at: string | null
          notes: string | null
          origin_message_id: string | null
          origin_source: string | null
          origin_thread_id: string | null
          panel_id: string
          parceiro_id: string | null
          partner_code: string | null
          pending_complement: boolean
          pending_fields: NonNullable<Json>
          phone: string | null
          region: string | null
          responsible_user_id: string | null
          source: string | null
          stage_id: string
          state: string | null
          status: string | null
          test_mode: boolean
          unblocked_at: string | null
          updated_at: string
          vendor_email: string | null
          vendor_name: string | null
          vendor_phone: string | null
        }
        ComputedFields: never
        Insert: {
          blocked_at?: string | null
          blocked_by?: string | null
          blocked_reason?: string | null
          blocked_source?: string | null
          canva_design_id?: string | null
          canva_internal_url?: string | null
          canva_material_codigo?: string | null
          canva_material_generated_at?: string | null
          canva_material_source?: string | null
          canva_material_url?: string | null
          canva_material_version?: number | null
          canva_public_url?: string | null
          city?: string | null
          cnpj?: string | null
          codigo_evidencia?: Json | null
          codigo_monnera?: string | null
          codigo_recebido_at?: string | null
          codigo_source?: string | null
          codigo_teste?: boolean
          contratante_monnera?: string | null
          created_at?: string
          created_by_user_id: string
          csv_import_batch_id?: string | null
          email?: string | null
          field_sources?: NonNullable<Json>
          focal_email?: string | null
          focal_name?: string | null
          focal_phone?: string | null
          full_name: string
          id?: string
          is_blocked?: boolean
          is_protected?: boolean
          jira_created_at?: string | null
          jira_issue_key?: string | null
          jira_issue_status?: string | null
          jira_last_error?: string | null
          jira_synced_at?: string | null
          notes?: string | null
          origin_message_id?: string | null
          origin_source?: string | null
          origin_thread_id?: string | null
          panel_id: string
          parceiro_id?: string | null
          partner_code?: string | null
          pending_complement?: boolean
          pending_fields?: NonNullable<Json>
          phone?: string | null
          region?: string | null
          responsible_user_id?: string | null
          source?: string | null
          stage_id: string
          state?: string | null
          status?: string | null
          test_mode?: boolean
          unblocked_at?: string | null
          updated_at?: string
          vendor_email?: string | null
          vendor_name?: string | null
          vendor_phone?: string | null
        }
        Update: {
          blocked_at?: string | null
          blocked_by?: string | null
          blocked_reason?: string | null
          blocked_source?: string | null
          canva_design_id?: string | null
          canva_internal_url?: string | null
          canva_material_codigo?: string | null
          canva_material_generated_at?: string | null
          canva_material_source?: string | null
          canva_material_url?: string | null
          canva_material_version?: number | null
          canva_public_url?: string | null
          city?: string | null
          cnpj?: string | null
          codigo_evidencia?: Json | null
          codigo_monnera?: string | null
          codigo_recebido_at?: string | null
          codigo_source?: string | null
          codigo_teste?: boolean
          contratante_monnera?: string | null
          created_at?: string
          created_by_user_id?: string
          csv_import_batch_id?: string | null
          email?: string | null
          field_sources?: NonNullable<Json>
          focal_email?: string | null
          focal_name?: string | null
          focal_phone?: string | null
          full_name?: string
          id?: string
          is_blocked?: boolean
          is_protected?: boolean
          jira_created_at?: string | null
          jira_issue_key?: string | null
          jira_issue_status?: string | null
          jira_last_error?: string | null
          jira_synced_at?: string | null
          notes?: string | null
          origin_message_id?: string | null
          origin_source?: string | null
          origin_thread_id?: string | null
          panel_id?: string
          parceiro_id?: string | null
          partner_code?: string | null
          pending_complement?: boolean
          pending_fields?: NonNullable<Json>
          phone?: string | null
          region?: string | null
          responsible_user_id?: string | null
          source?: string | null
          stage_id?: string
          state?: string | null
          status?: string | null
          test_mode?: boolean
          unblocked_at?: string | null
          updated_at?: string
          vendor_email?: string | null
          vendor_name?: string | null
          vendor_phone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "representative_cards_created_by_user_id_fkey"
            columns: ["created_by_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "representative_cards_panel_id_fkey"
            columns: ["panel_id"]
            isOneToOne: false
            referencedRelation: "pipeline_panels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "representative_cards_panel_stage_fk"
            columns: ["panel_id", "stage_id"]
            isOneToOne: false
            referencedRelation: "pipeline_stages_config"
            referencedColumns: ["panel_key", "value"]
          },
          {
            foreignKeyName: "representative_cards_parceiro_id_fkey"
            columns: ["parceiro_id"]
            isOneToOne: false
            referencedRelation: "parceiros_comerciais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "representative_cards_responsible_user_id_fkey"
            columns: ["responsible_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      reunioes: {
        Row: {
          created_at: string
          created_by: string
          data_reuniao: string | null
          google_event_id: string | null
          google_meet_link: string | null
          horario_reuniao: string | null
          id: string
          lead_id: string
          link_reuniao: string | null
          observacao: string | null
          realizada: boolean
          resumo: string | null
          tipo_reuniao: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          data_reuniao?: string | null
          google_event_id?: string | null
          google_meet_link?: string | null
          horario_reuniao?: string | null
          id?: string
          lead_id: string
          link_reuniao?: string | null
          observacao?: string | null
          realizada?: boolean
          resumo?: string | null
          tipo_reuniao?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          data_reuniao?: string | null
          google_event_id?: string | null
          google_meet_link?: string | null
          horario_reuniao?: string | null
          id?: string
          lead_id?: string
          link_reuniao?: string | null
          observacao?: string | null
          realizada?: boolean
          resumo?: string | null
          tipo_reuniao?: string
        }
        Relationships: [
          {
            foreignKeyName: "reunioes_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      success_customer_assignments: {
        Row: {
          contratante_cnpj: string
          cs_name_snapshot: string | null
          cs_user_id: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          contratante_cnpj: string
          cs_name_snapshot?: string | null
          cs_user_id?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          contratante_cnpj?: string
          cs_name_snapshot?: string | null
          cs_user_id?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      success_customer_feedback_history: {
        Row: {
          contratante_cnpj: string
          created_at: string
          csat_dono: number | null
          csat_exp: number | null
          filled_at: string
          filled_by: string | null
          id: string
          nps: number | null
          survey_month: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contratante_cnpj: string
          created_at?: string
          csat_dono?: number | null
          csat_exp?: number | null
          filled_at?: string
          filled_by?: string | null
          id?: string
          nps?: number | null
          survey_month: string
          updated_at?: string
        }
        Update: {
          contratante_cnpj?: string
          created_at?: string
          csat_dono?: number | null
          csat_exp?: number | null
          filled_at?: string
          filled_by?: string | null
          id?: string
          nps?: number | null
          survey_month?: string
          updated_at?: string
        }
        Relationships: []
      }
      success_customers: {
        Row: {
          acao_recomendada: string | null
          aderencia: number | null
          classificacao: string | null
          contratante_cnpj: string
          dias_atraso_venda_media: number | null
          dias_sem_sincronizacao_media: number | null
          mensalidade: number | null
          mes_referencia: string | null
          meses_monnera: number | null
          motivo_classificacao: string | null
          municipio: string | null
          nome_fantasia: string | null
          prioridade:
            | Database["public"]["Enums"]["success_panel_rule_priority"]
            | null
          quantidade_cnpjs_atraso_venda: number
          quantidade_cnpjs_sem_sincronizacao: number
          quantidade_empresas: number | null
          quantidade_empresas_ativas: number | null
          razao_social: string | null
          receita_campanhas: number
          receita_ordem_pagamento: number
          receita_servicos_outros: number
          receita_transferencias: number
          segmento: string | null
          source_updated_at: string | null
          stage_id: string
          status_campanha: string | null
          tipo_contratante: string | null
          uf: string | null
          updated_at: string
          venda_premiada: number
          venda_total: number
        }
        ComputedFields: never
        Insert: {
          acao_recomendada?: string | null
          aderencia?: number | null
          classificacao?: string | null
          contratante_cnpj: string
          dias_atraso_venda_media?: number | null
          dias_sem_sincronizacao_media?: number | null
          mensalidade?: number | null
          mes_referencia?: string | null
          meses_monnera?: number | null
          motivo_classificacao?: string | null
          municipio?: string | null
          nome_fantasia?: string | null
          prioridade?:
            | Database["public"]["Enums"]["success_panel_rule_priority"]
            | null
          quantidade_cnpjs_atraso_venda?: number
          quantidade_cnpjs_sem_sincronizacao?: number
          quantidade_empresas?: number | null
          quantidade_empresas_ativas?: number | null
          razao_social?: string | null
          receita_campanhas?: number
          receita_ordem_pagamento?: number
          receita_servicos_outros?: number
          receita_transferencias?: number
          segmento?: string | null
          source_updated_at?: string | null
          stage_id?: string
          status_campanha?: string | null
          tipo_contratante?: string | null
          uf?: string | null
          updated_at?: string
          venda_premiada?: number
          venda_total?: number
        }
        Update: {
          acao_recomendada?: string | null
          aderencia?: number | null
          classificacao?: string | null
          contratante_cnpj?: string
          dias_atraso_venda_media?: number | null
          dias_sem_sincronizacao_media?: number | null
          mensalidade?: number | null
          mes_referencia?: string | null
          meses_monnera?: number | null
          motivo_classificacao?: string | null
          municipio?: string | null
          nome_fantasia?: string | null
          prioridade?:
            | Database["public"]["Enums"]["success_panel_rule_priority"]
            | null
          quantidade_cnpjs_atraso_venda?: number
          quantidade_cnpjs_sem_sincronizacao?: number
          quantidade_empresas?: number | null
          quantidade_empresas_ativas?: number | null
          razao_social?: string | null
          receita_campanhas?: number
          receita_ordem_pagamento?: number
          receita_servicos_outros?: number
          receita_transferencias?: number
          segmento?: string | null
          source_updated_at?: string | null
          stage_id?: string
          status_campanha?: string | null
          tipo_contratante?: string | null
          uf?: string | null
          updated_at?: string
          venda_premiada?: number
          venda_total?: number
        }
        Relationships: []
      }
      sync_job_logs: {
        Row: {
          created_at: string
          created_count: number
          error_count: number
          error_details: string | null
          id: string
          job_name: string
          processed_count: number
          updated_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_count?: number
          error_count?: number
          error_details?: string | null
          id?: string
          job_name: string
          processed_count?: number
          updated_count?: number
        }
        Update: {
          created_at?: string
          created_count?: number
          error_count?: number
          error_details?: string | null
          id?: string
          job_name?: string
          processed_count?: number
          updated_count?: number
        }
        Relationships: []
      }
      teste_monnera_diagnosticos: {
        Row: {
          answers: NonNullable<Json>
          classificacao: NonNullable<Json>
          created_at: string
          id: string
          ip: unknown
          lead_id: string
          leitura_sdr: Json | null
          pontos_atencao: Json | null
          recomendacao: string | null
          respondent_cargo: string | null
          respondent_email: string | null
          respondent_empresa: string | null
          respondent_nome: string | null
          respondent_segmento: string | null
          respondent_sobrenome: string | null
          respondent_telefone: string | null
          result_color: string | null
          result_summary: string | null
          result_title: string | null
          scores: NonNullable<Json>
          solicitou_reuniao: boolean
          submitted_at: string
          user_agent: string | null
          utm: Json | null
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          classificacao?: NonNullable<Json>
          created_at?: string
          id?: string
          ip?: unknown
          lead_id: string
          leitura_sdr?: Json | null
          pontos_atencao?: Json | null
          recomendacao?: string | null
          respondent_cargo?: string | null
          respondent_email?: string | null
          respondent_empresa?: string | null
          respondent_nome?: string | null
          respondent_segmento?: string | null
          respondent_sobrenome?: string | null
          respondent_telefone?: string | null
          result_color?: string | null
          result_summary?: string | null
          result_title?: string | null
          scores?: NonNullable<Json>
          solicitou_reuniao?: boolean
          submitted_at?: string
          user_agent?: string | null
          utm?: Json | null
        }
        Update: {
          answers?: NonNullable<Json>
          classificacao?: NonNullable<Json>
          created_at?: string
          id?: string
          ip?: unknown
          lead_id?: string
          leitura_sdr?: Json | null
          pontos_atencao?: Json | null
          recomendacao?: string | null
          respondent_cargo?: string | null
          respondent_email?: string | null
          respondent_empresa?: string | null
          respondent_nome?: string | null
          respondent_segmento?: string | null
          respondent_sobrenome?: string | null
          respondent_telefone?: string | null
          result_color?: string | null
          result_summary?: string | null
          result_title?: string | null
          scores?: NonNullable<Json>
          solicitou_reuniao?: boolean
          submitted_at?: string
          user_agent?: string | null
          utm?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "teste_monnera_diagnosticos_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      triage_activation_executions: {
        Row: {
          actions: NonNullable<Json>
          card_action: string | null
          cliente_nome: string
          cnpj: string
          codigo_monnera: string
          created_at: string
          evidence: NonNullable<Json>
          executed_by: string | null
          final_stage_id: string | null
          id: string
          jira_issue_key: string | null
          jira_payload: Json | null
          jira_status: string
          justification: string
          message_id: string | null
          representative_card_id: string | null
          source: string
          source_row_id: string
          test_mode: boolean
          thread_id: string | null
        }
        ComputedFields: never
        Insert: {
          actions?: NonNullable<Json>
          card_action?: string | null
          cliente_nome: string
          cnpj: string
          codigo_monnera: string
          created_at?: string
          evidence?: NonNullable<Json>
          executed_by?: string | null
          final_stage_id?: string | null
          id?: string
          jira_issue_key?: string | null
          jira_payload?: Json | null
          jira_status?: string
          justification: string
          message_id?: string | null
          representative_card_id?: string | null
          source: string
          source_row_id: string
          test_mode?: boolean
          thread_id?: string | null
        }
        Update: {
          actions?: NonNullable<Json>
          card_action?: string | null
          cliente_nome?: string
          cnpj?: string
          codigo_monnera?: string
          created_at?: string
          evidence?: NonNullable<Json>
          executed_by?: string | null
          final_stage_id?: string | null
          id?: string
          jira_issue_key?: string | null
          jira_payload?: Json | null
          jira_status?: string
          justification?: string
          message_id?: string | null
          representative_card_id?: string | null
          source?: string
          source_row_id?: string
          test_mode?: boolean
          thread_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "triage_activation_executions_representative_card_id_fkey"
            columns: ["representative_card_id"]
            isOneToOne: false
            referencedRelation: "representative_cards"
            referencedColumns: ["id"]
          },
        ]
      }
      triage_info_requests: {
        Row: {
          attempt: number
          card_id: string | null
          created_at: string
          created_by: string | null
          error: string | null
          gmail_message_id: string | null
          id: string
          pendency_code: string
          reason: string
          recipients: string[]
          recipients_source: string
          row_id: string
          sent_at: string | null
          source: string
          status: string
          subject: string
          template_key: string
          template_version: string
          thread_id: string | null
        }
        ComputedFields: never
        Insert: {
          attempt?: number
          card_id?: string | null
          created_at?: string
          created_by?: string | null
          error?: string | null
          gmail_message_id?: string | null
          id?: string
          pendency_code: string
          reason: string
          recipients?: string[]
          recipients_source: string
          row_id: string
          sent_at?: string | null
          source: string
          status?: string
          subject: string
          template_key: string
          template_version: string
          thread_id?: string | null
        }
        Update: {
          attempt?: number
          card_id?: string | null
          created_at?: string
          created_by?: string | null
          error?: string | null
          gmail_message_id?: string | null
          id?: string
          pendency_code?: string
          reason?: string
          recipients?: string[]
          recipients_source?: string
          row_id?: string
          sent_at?: string | null
          source?: string
          status?: string
          subject?: string
          template_key?: string
          template_version?: string
          thread_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "triage_info_requests_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "representative_cards"
            referencedColumns: ["id"]
          },
        ]
      }
      user_panel_permissions: {
        Row: {
          can_access: boolean
          id: string
          panel_id: string
          updated_at: string
          updated_by: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          can_access?: boolean
          id?: string
          panel_id: string
          updated_at?: string
          updated_by?: string | null
          user_id: string
        }
        Update: {
          can_access?: boolean
          id?: string
          panel_id?: string
          updated_at?: string
          updated_by?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      whatsapp_extractions: {
        Row: {
          campanhas: NonNullable<Json>
          cliente_nome: string | null
          cnpj: string | null
          cnpj_candidates: NonNullable<Json>
          codigo_monnera: string | null
          confidence: number
          conversation_ended_at: string | null
          conversation_started_at: string | null
          created_at: string
          email: string | null
          evidences: NonNullable<Json>
          id: string
          import_id: string
          jira_issue_key: string | null
          linked_card_id: string | null
          matched_card_id: string | null
          message_count: number
          metas: NonNullable<Json>
          mode: string
          pendencias: NonNullable<Json>
          pending_reasons: NonNullable<Json>
          regras: NonNullable<Json>
          review_decision: string | null
          review_notes: string | null
          reviewed: boolean
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          suggested_gmail_message_id: string | null
          suggestion_applied_at: string | null
          telefone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campanhas?: NonNullable<Json>
          cliente_nome?: string | null
          cnpj?: string | null
          cnpj_candidates?: NonNullable<Json>
          codigo_monnera?: string | null
          confidence?: number
          conversation_ended_at?: string | null
          conversation_started_at?: string | null
          created_at?: string
          email?: string | null
          evidences?: NonNullable<Json>
          id?: string
          import_id: string
          jira_issue_key?: string | null
          linked_card_id?: string | null
          matched_card_id?: string | null
          message_count?: number
          metas?: NonNullable<Json>
          mode?: string
          pendencias?: NonNullable<Json>
          pending_reasons?: NonNullable<Json>
          regras?: NonNullable<Json>
          review_decision?: string | null
          review_notes?: string | null
          reviewed?: boolean
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          suggested_gmail_message_id?: string | null
          suggestion_applied_at?: string | null
          telefone?: string | null
          updated_at?: string
        }
        Update: {
          campanhas?: NonNullable<Json>
          cliente_nome?: string | null
          cnpj?: string | null
          cnpj_candidates?: NonNullable<Json>
          codigo_monnera?: string | null
          confidence?: number
          conversation_ended_at?: string | null
          conversation_started_at?: string | null
          created_at?: string
          email?: string | null
          evidences?: NonNullable<Json>
          id?: string
          import_id?: string
          jira_issue_key?: string | null
          linked_card_id?: string | null
          matched_card_id?: string | null
          message_count?: number
          metas?: NonNullable<Json>
          mode?: string
          pendencias?: NonNullable<Json>
          pending_reasons?: NonNullable<Json>
          regras?: NonNullable<Json>
          review_decision?: string | null
          review_notes?: string | null
          reviewed?: boolean
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          suggested_gmail_message_id?: string | null
          suggestion_applied_at?: string | null
          telefone?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_extractions_import_id_fkey"
            columns: ["import_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_imports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "whatsapp_extractions_linked_card_id_fkey"
            columns: ["linked_card_id"]
            isOneToOne: false
            referencedRelation: "representative_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "whatsapp_extractions_matched_card_id_fkey"
            columns: ["matched_card_id"]
            isOneToOne: false
            referencedRelation: "representative_cards"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_imports: {
        Row: {
          content_sha256: string
          created_at: string
          created_by: string | null
          error: string | null
          file_name: string
          file_type: string | null
          first_message_at: string | null
          id: string
          last_message_at: string | null
          message_count: number
          mode: string
          participants: NonNullable<Json>
          size_bytes: number | null
          status: string
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          content_sha256: string
          created_at?: string
          created_by?: string | null
          error?: string | null
          file_name: string
          file_type?: string | null
          first_message_at?: string | null
          id?: string
          last_message_at?: string | null
          message_count?: number
          mode?: string
          participants?: NonNullable<Json>
          size_bytes?: number | null
          status?: string
          storage_path: string
        }
        Update: {
          content_sha256?: string
          created_at?: string
          created_by?: string | null
          error?: string | null
          file_name?: string
          file_type?: string | null
          first_message_at?: string | null
          id?: string
          last_message_at?: string | null
          message_count?: number
          mode?: string
          participants?: NonNullable<Json>
          size_bytes?: number | null
          status?: string
          storage_path?: string
        }
        Relationships: []
      }
    }
    Views: {
      success_customer_cards_view: {
        Row: {
          acao_recomendada: string | null
          aderencia: number | null
          classificacao: string | null
          contratante_cnpj: string | null
          cs_name_snapshot: string | null
          cs_user_id: string | null
          csat_dono: number | null
          csat_exp: number | null
          dias_atraso_venda_media: number | null
          dias_sem_sincronizacao_media: number | null
          filled_at: string | null
          mensalidade: number | null
          mes_referencia: string | null
          meses_monnera: number | null
          motivo_classificacao: string | null
          municipio: string | null
          nome_fantasia: string | null
          nps: number | null
          prioridade:
            | Database["public"]["Enums"]["success_panel_rule_priority"]
            | null
          quantidade_cnpjs_atraso_venda: number | null
          quantidade_cnpjs_sem_sincronizacao: number | null
          quantidade_empresas: number | null
          quantidade_empresas_ativas: number | null
          razao_social: string | null
          receita_campanhas: number | null
          receita_ordem_pagamento: number | null
          receita_servicos_outros: number | null
          receita_transferencias: number | null
          segmento: string | null
          stage_id: string | null
          status_campanha: string | null
          survey_month: string | null
          tipo_contratante: string | null
          uf: string | null
          updated_at: string | null
          venda_premiada: number | null
          venda_total: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      accept_commercial_proposal: {
        Args: {
          p_accepted_by_email: string
          p_accepted_by_name: string
          p_accepted_ip?: string
          p_accepted_user_agent?: string
          p_token: string
        }
        Returns: Json
      }
      apply_gmail_triage_correction: {
        Args: {
          p_evidence?: Json
          p_justification: string
          p_origin?: string
          p_row_id: string
          p_values: Json
        }
        Returns: Json
      }
      apply_monnera_code_to_card: {
        Args: {
          p_card_id: string
          p_codigo: string
          p_evidence?: Json
          p_jira_issue_key?: string
          p_replace?: boolean
          p_source?: string
        }
        Returns: Json
      }
      business_days_between: {
        Args: { p_from: string; p_to: string }
        Returns: number
      }
      business_days_between_dates: {
        Args: { p_end: string; p_start: string }
        Returns: number
      }
      cancel_commercial_proposal: {
        Args: { p_proposal_id: string; p_reason: string }
        Returns: Json
      }
      cancel_commercial_proposal_acceptance: {
        Args: { p_proposal_id: string; p_reason: string }
        Returns: Json
      }
      canva_public_link_kind: { Args: { p_url: string }; Returns: string }
      complement_cross_card_from_triage: {
        Args: { p_card_id: string; p_row_id: string; p_source: string }
        Returns: Json
      }
      complete_lead_by_token: {
        Args: { p_data: Json; p_lojas?: Json; p_token: string }
        Returns: Json
      }
      consolidate_source_into_card: {
        Args: {
          p_card_id: string
          p_evidence?: Json
          p_fields: Json
          p_source: string
          p_source_record_id: string
        }
        Returns: Json
      }
      create_notification: {
        Args: {
          p_action_url?: string
          p_actor_user_id?: string
          p_comment_id?: string
          p_delivery_key?: string
          p_lead_id?: string
          p_message: string
          p_metadata?: Json
          p_recipient_user_id: string
          p_representative_card_id?: string
          p_task_id?: string
          p_title: string
          p_type: string
        }
        Returns: string
      }
      cross_card_missing_fields: { Args: { p_card_id: string }; Returns: Json }
      cross_onboarding_card_status: {
        Args: { p_card_id: string }
        Returns: Json
      }
      cross_onboarding_record_step: {
        Args: {
          p_card_id: string
          p_codigo?: string
          p_error?: string
          p_gate?: Json
          p_jira_key?: string
          p_message_id?: string
          p_payload?: Json
          p_status: string
          p_step: string
          p_thread_id?: string
        }
        Returns: {
          attempt: number
          card_id: string
          codigo_monnera: string | null
          created_at: string
          error: string | null
          finished_at: string | null
          gate_result: Json | null
          id: string
          jira_issue_key: string | null
          message_id: string | null
          payload: Json | null
          started_at: string | null
          status: string
          step: string
          thread_id: string | null
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "cross_onboarding_steps"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      cross_onboarding_resume: {
        Args: { p_card_id: string; p_justificativa: string }
        Returns: Json
      }
      cross_onboarding_upsert_pendencia: {
        Args: {
          p_assigned_to: string
          p_card_id: string
          p_descricao: string
          p_titulo: string
        }
        Returns: string
      }
      duplicate_card: {
        Args: { card_id: string; target_stage_id: string }
        Returns: string
      }
      ensure_lead_completion_token: {
        Args: { p_lead_id: string }
        Returns: string
      }
      ensure_onboarding_card_from_contract_signed: {
        Args: { p_lead_id: string }
        Returns: string
      }
      ensure_training_panel_campaign_card: {
        Args: { p_lead_id: string }
        Returns: string
      }
      execute_triage_activation: {
        Args: { p_justification: string; p_row_id: string; p_source: string }
        Returns: Json
      }
      generate_partner_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_slug: { Args: { name_input: string }; Returns: string }
      get_available_responsible_users: {
        Args: Record<PropertyKey, never>
        Returns: {
          nome: string
          user_id: string
        }[]
      }
      get_commercial_funnel_report: {
        Args: { p_data_fim?: string; p_data_inicio?: string }
        Returns: {
          etapa: string
          total_cards: number
        }[]
      }
      get_financeiro_consultores:
        | { Args: Record<PropertyKey, never>; Returns: Json }
        | { Args: { p_ano?: number; p_mes?: number }; Returns: Json }
      get_financeiro_dashboard:
        | { Args: Record<PropertyKey, never>; Returns: Json }
        | { Args: { p_ano?: number; p_mes?: number }; Returns: Json }
      get_lead_by_completion_token: {
        Args: { p_token: string }
        Returns: {
          cidade: string
          dados_completos: boolean
          email_responsavel: string
          endereco_cep: string
          endereco_estado: string
          endereco_numero: string
          endereco_rua: string
          id: string
          nome_fantasia: string
          nome_responsavel: string
          quantidade_lojas: number
          razao_social: string
          responsavel_comercial_email: string
          responsavel_comercial_nome: string
          responsavel_comercial_telefone: string
          responsavel_rh_email: string
          responsavel_rh_nome: string
          responsavel_rh_telefone: string
          responsavel_tecnico_email: string
          responsavel_tecnico_nome: string
          responsavel_tecnico_telefone: string
          telefone_responsavel: string
        }[]
      }
      get_pipeline_stage_metrics: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_public_commercial_proposal: {
        Args: { p_token: string }
        Returns: Json
      }
      gmail_triage_recompute: {
        Args: {
          p_row: Omit<
            Database["public"]["Tables"]["gmail_processed_messages"]["Row"],
            Database["public"]["Tables"]["gmail_processed_messages"]["ComputedFields"]
          >
        }
        Returns: Json
      }
      has_any_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      has_module_permission: {
        Args: { _acao: string; _modulo: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_canva_public_link: { Args: { p_url: string }; Returns: boolean }
      is_card_protected: { Args: { _card_id: string }; Returns: boolean }
      is_commercial_panel: { Args: { p_panel_id: string }; Returns: boolean }
      is_valid_parceiro: { Args: { p_id: string }; Returns: boolean }
      link_gmail_triage_card: {
        Args: { p_card_id: string; p_justification?: string; p_row_id: string }
        Returns: Json
      }
      link_source_to_card: {
        Args: {
          p_card_id: string
          p_justification?: string
          p_link_mode?: string
          p_source: string
          p_source_record_id?: string
          p_thread_id?: string
        }
        Returns: string
      }
      log_representative_card_event: {
        Args: {
          p_action: string
          p_card_id: string
          p_destination_stage_id?: string
          p_payload?: Json
          p_source_stage_id?: string
        }
        Returns: string
      }
      lookup_parceiro_by_code: {
        Args: { code: string }
        Returns: {
          id: string
          nome: string
        }[]
      }
      lookup_parceiro_by_slug: {
        Args: { slug: string }
        Returns: {
          id: string
          nome: string
        }[]
      }
      mark_all_notifications_read: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      mark_notification_read: {
        Args: { p_notification_id: string }
        Returns: undefined
      }
      move_inactive_commercial_leads_to_lost: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      normalize_pipeline_stage_label: {
        Args: { p_label: string }
        Returns: string
      }
      preview_triage_activation: {
        Args: { p_row_id: string; p_source: string }
        Returns: Json
      }
      reactivate_commercial_proposal: {
        Args: { p_proposal_id: string }
        Returns: Json
      }
      record_automation_run: {
        Args: {
          p_card_id?: string
          p_error?: string
          p_origin?: string
          p_payload?: Json
          p_stage: string
          p_status: string
        }
        Returns: string
      }
      register_canva_material: {
        Args: {
          p_card_id: string
          p_codigo: string
          p_design_id: string
          p_edit_url: string
          p_edited_page?: number
          p_metadata?: Json
          p_public_url?: string
          p_source?: string
          p_template_design_id: string
          p_view_url: string
        }
        Returns: Json
      }
      register_jira_panel_task: {
        Args: { p_execution_id: string; p_issue_key: string; p_payload?: Json }
        Returns: Json
      }
      register_lead_public: {
        Args: {
          p_canal_tracao?: string
          p_email_responsavel: string
          p_erp_utilizado?: string
          p_nome_fantasia: string
          p_nome_responsavel: string
          p_origem?: string
          p_parceiro_id: string
          p_quantidade_lojas?: number
          p_telefone_responsavel: string
          p_tipo_empresa?: string
          p_valor_campanhas?: number
        }
        Returns: string
      }
      register_parceiro: {
        Args: {
          p_cliente_monnera: boolean
          p_cliente_monnera_cnpj: string
          p_codigo_parceiro: string
          p_cpf: string
          p_email: string
          p_nome: string
          p_slug_consultor: string
          p_telefone_ddd: string
          p_telefone_numero: string
          p_user_id: string
        }
        Returns: Json
      }
      release_gmail_triage_message: {
        Args: { p_justification: string; p_row_id: string }
        Returns: Json
      }
      reprocess_cross_card_completion: {
        Args: { p_card_id: string; p_reason?: string }
        Returns: Json
      }
      reset_commercial_lead_stage_timer: {
        Args: { p_lead_id: string }
        Returns: undefined
      }
      submit_teste_monnera: { Args: { p_payload: Json }; Returns: Json }
      sync_commercial_proposal_followups: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      touch_lead_activity: {
        Args: { _at: string; _lead_id: string }
        Returns: undefined
      }
      triage_row_values: {
        Args: { p_row_id: string; p_source: string }
        Returns: Json
      }
      unlink_gmail_triage_card: {
        Args: { p_justification: string; p_row_id: string }
        Returns: Json
      }
      unlink_source_from_card: {
        Args: { p_justification: string; p_link_id: string }
        Returns: undefined
      }
      update_pipeline_stage_followup_message: {
        Args: {
          p_followup_message: string
          p_panel_key: string
          p_stage_value: string
        }
        Returns: undefined
      }
      upsert_teste_monnera_started_lead: {
        Args: { p_payload: Json }
        Returns: Json
      }
    }
    Enums: {
      app_role: "admin" | "gestor_conta"
      lead_status:
        | "novo_lead"
        | "reuniao_agendada"
        | "proposta_comercial"
        | "lead_convertido"
        | "contato_realizado"
        | "proposta_enviada"
        | "contrato_enviado"
        | "contrato_assinado"
        | "reuniao_realizada"
        | "lead_perdido"
        | "etapa_onboarding_1777497467069"
      success_panel_rule_priority: "baixa" | "media" | "alta" | "critica"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "gestor_conta"],
      lead_status: [
        "novo_lead",
        "reuniao_agendada",
        "proposta_comercial",
        "lead_convertido",
        "contato_realizado",
        "proposta_enviada",
        "contrato_enviado",
        "contrato_assinado",
        "reuniao_realizada",
        "lead_perdido",
        "etapa_onboarding_1777497467069",
      ],
      success_panel_rule_priority: ["baixa", "media", "alta", "critica"],
    },
  },
} as const
