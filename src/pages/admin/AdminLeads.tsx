import { useCallback, useDeferredValue, useMemo, useRef, useState, useEffect } from "react";
import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";

function FilterField({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={`flex min-w-0 flex-col gap-1 ${className ?? ""}`}>
      <span className="text-[11px] font-medium text-muted-foreground">{label}</span>
      {children}
    </div>
  );
}
import { useAuth } from "@/hooks/useAuth";
import { useCommercialCardSync } from "@/hooks/useCommercialCardSync";
import { toast } from "sonner";
import {
  Trash2, FileText, RefreshCw, Download, Loader2, Eye, Copy,
  MessageCircle, CheckCircle, BookOpen, Calendar, Clock, Video,
  DollarSign, Package, BarChart3, User, AlertTriangle, Search, X
} from "lucide-react";
import { LeadExportButton } from "@/components/admin/LeadExportButton";
import { LeadImportDialog } from "@/components/admin/LeadImportDialog";
import { ProspectsImportDialog } from "@/components/admin/ProspectsImportDialog";

import { LeadPerdidoDialog } from "@/components/admin/LeadPerdidoDialog";
import { SignedContractDialog } from "@/components/admin/SignedContractDialog";
import { AgendarReuniaoDialog } from "@/components/admin/AgendarReuniaoDialog";
import { CadastroFinanceiroDialog } from "@/components/admin/CadastroFinanceiroDialog";
import { LeadComments } from "@/components/admin/LeadComments";
import { AmbassadorCardComments } from "@/components/admin/AmbassadorCardComments";
import { RepresentativeCardComments } from "@/components/admin/RepresentativeCardComments";
import { LeadReuniao } from "@/components/admin/LeadReuniao";
import LeadProposalsHistory from "@/components/admin/LeadProposalsHistory";
import {
  HEALTH_STATUS_ORDER, IMPACT_ORDER,
  healthStatusColor, impactColor,
  normalizeHealthStatus, normalizeImpact,
} from "@/lib/healthStatusColors";
import { LeadContatos } from "@/components/admin/LeadContatos";
import { CommercialCardDetail } from "@/components/admin/CommercialCardDetail";
import { CommercialNewCardDialog } from "@/components/admin/CommercialNewCardDialog";
import { LeadTasks } from "@/components/admin/LeadTasks";
import { AmbassadorCardTasks } from "@/components/admin/AmbassadorCardTasks";
import { RepresentativeCardTasks } from "@/components/admin/RepresentativeCardTasks";
import { RepresentativeCardHistory } from "@/components/admin/RepresentativeCardHistory";
import { RepresentativeCardNotes } from "@/components/admin/RepresentativeCardNotes";
import { RepresentativeCardBlock } from "@/components/admin/RepresentativeCardBlock";
import { logCardEvent } from "@/lib/crossCardEvents";
import { matchesCrmSearch, formatCnpj } from "@/lib/crmSearch";
import { AmbassadorLinksSection } from "@/components/admin/AmbassadorLinksSection";
import { DaysInStage } from "@/components/admin/DaysInStage";
import { PipelineKanban } from "@/components/admin/PipelineKanban";
import { CANAL_OPTIONS, IMPACTO_OPTIONS, MERCADO_OPTIONS, TEMPERATURA_OPTIONS, TIPO_NEGOCIO_OPTIONS, impactoLabel, mercadoLabel, missingQualification, tipoNegocioLabel, isCommercialLostStage, validateLostReason, validateSignedContract, signedContractDateToIso, signedContractPath } from "@/lib/commercialPanel";
import { TesteMonneraSection } from "@/components/admin/TesteMonneraSection";
import { PIPELINE_STAGES, PIPELINE_LABELS } from "@/lib/pipelineConstants";
import { cardActionUrl, createNotification } from "@/lib/notifications";
import { addBusinessHoursBR } from "@/lib/businessHours";
import {
  SUCESSO_STAGE_CRIACAO_CAMPANHA,
  CAMPANHAS_STAGE_CONSTRUCAO,
  CAMPANHAS_STAGE_AGUARDANDO_CLIENTE,
  CAMPANHAS_STAGE_CONCLUIDA,
  SLA_SUCESSO_TO_CAMPANHA_HOURS,
  SLA_CAMPANHAS_AGUARDANDO_CLIENTE_HOURS,
} from "@/lib/campaignFlow";
import { CampaignMoveDialog, CampanhaConcluidaDialog } from "@/components/admin/CampaignFlowDialogs";
import CardAttachments from "@/components/admin/CardAttachments";
import OnboardingEmailQaSection from "@/components/admin/OnboardingEmailQaSection";
import CanvaPublicLinkSection from "@/components/admin/CanvaPublicLinkSection";
import CrossOnboardingSteps from "@/components/admin/CrossOnboardingSteps";
import CrossFlowAlert from "@/components/admin/CrossFlowAlert";
import { describeMonneraCode } from "@/lib/monneraCode";
import MonneraCodeManual from "@/components/admin/MonneraCodeManual";



import CardOriginTimeline from "@/components/admin/CardOriginTimeline";


import ClienteCrossDialog from "@/components/admin/ClienteCrossDialog";


type PipelineStage = { value: string; label: string; sort_order: number; followup_message?: string | null };

const AMBASSADOR_PANEL_ID = "painel_mp5q4du9";
const CROSS_CLIENT_PANEL_ID = "painel_msj9fyji";
const CROSS_STAGE_CRIACAO_PAINEL = "etapa_painel_msj9fyji_2";
const CROSS_STAGE_MATERIAL_ONBOARDING = "etapa_painel_msj9fyji_3";


const buildTesteMonneraMessage = (linkTesteMonnera: string) => `Olá, tudo bem?

Quero te convidar a fazer o Teste Monnera, um diagnóstico educativo rápido para entender se a sua empresa está pagando premiações com clareza, segurança e controle.

Em poucos minutos, você consegue identificar pontos importantes sobre comissão, premiação, metas, cálculo, rastreabilidade e forma de pagamento.

Muitas empresas querem premiar melhor e vender mais, mas ficam na dúvida se estão fazendo do jeito certo. O teste ajuda a enxergar onde podem existir riscos, retrabalho ou oportunidades de melhorar a governança da operação.

Acesse aqui:
${linkTesteMonnera}

O resultado é educativo e não substitui validação jurídica ou contábil, mas pode ajudar sua empresa a dar o próximo passo com mais clareza.`;

// Etapas a partir das quais é obrigatório ter financeiro preenchido
const FINANCEIRO_REQUIRED_FROM = [
  "proposta_enviada",
  "proposta_comercial",
  "lead_convertido",
  "contrato_enviado",
  "contrato_assinado",
];

const LEAD_PERMISSION_ACTIONS = [
  "acessar",
  "criar",
  "editar",
  "excluir",
  "mover_pipeline",
  "criar_tarefa",
  "concluir_tarefa",
  "inserir_mensagem",
  "editar_mensagem",
  "excluir_mensagem",
  "inserir_arquivo",
  "editar_financeiro",
  "receber_notificacao_lead_perdido",
] as const;

const normalizeSearchTerm = (value: string) =>
  value.trim().replace(/\s+/g, " ").toLowerCase();

const onlyDigits = (value: string) =>
  value.replace(/\D/g, "");

const escapePostgrestLike = (value: string) =>
  value.replace(/[%_*\\]/g, (match) => `\\${match}`);

// PostgREST usa vírgula/parênteses/aspas como sintaxe do or(); precisam sair do termo.
const sanitizeForPostgrestOr = (value: string) =>
  value.replace(/["(),.:]/g, " ").replace(/\s+/g, " ").trim();

const COMMERCIAL_SEARCH_FIELDS = [
  "nome_fantasia",
  "razao_social",
  "cnpj",
  "nome_responsavel",
  "telefone_responsavel",
  "email_responsavel",
] as const;

const buildEmpresaOrFilter = (rawTerm: string): string | null => {
  const term = sanitizeForPostgrestOr(rawTerm || "");
  if (!term || term.length < 2) return null;
  const textTerms = Array.from(new Set([term, ...term.split(" ")]))
    .map((t) => t.trim())
    .filter((t) => t.length >= 2)
    .slice(0, 5);
  const orParts: string[] = [];
  textTerms.forEach((t) => {
    const value = `"%${escapePostgrestLike(t)}%"`;
    COMMERCIAL_SEARCH_FIELDS.forEach((field) => {
      orParts.push(`${field}.ilike.${value}`);
    });
  });
  const numericTerm = onlyDigits(term);
  if (numericTerm.length >= 2) {
    orParts.push(`cnpj.ilike."%${numericTerm}%"`);
    orParts.push(`telefone_responsavel.ilike."%${numericTerm}%"`);
  }
  return orParts.length > 0 ? orParts.join(",") : null;
};


const emptyEditFormData = {
  nome_fantasia: "",
  razao_social: "",
  cnpj: "",
  descricao_necessidade: "",
  status_lead: "novo_lead",
  cidade: "",
  quantidade_lojas: "",
  erp_utilizado: "",
  numero_funcionarios: "",
  tipo_empresa: "",
  canal_tracao: "",
  nome_responsavel: "",
  telefone_responsavel: "",
  email_responsavel: "",
  responsible_user_id: "",
  responsible_slack_user_id: "",
  valor_campanhas: "",
  mercado: "",
  tipo_negocio: "",
  impacto: "",
  mrr: "",
};

const leadToEditFormData = (lead: any) => ({
  nome_fantasia: lead?.nome_fantasia || "",
  razao_social: lead?.razao_social || "",
  cnpj: lead?.cnpj || "",
  descricao_necessidade: lead?.descricao_necessidade || "",
  status_lead: lead?.status_lead || lead?.status || "novo_lead",
  cidade: lead?.cidade || "",
  quantidade_lojas: lead?.quantidade_lojas ? String(lead.quantidade_lojas) : "",
  erp_utilizado: lead?.erp_utilizado || "",
  numero_funcionarios: lead?.numero_funcionarios || lead?.quantidade_funcionarios ? String(lead.numero_funcionarios || lead.quantidade_funcionarios) : "",
  tipo_empresa: lead?.tipo_empresa || "",
  canal_tracao: lead?.canal_tracao || "",
  nome_responsavel: lead?.nome_responsavel || "",
  telefone_responsavel: lead?.telefone_responsavel || "",
  email_responsavel: lead?.email_responsavel || "",
  responsible_user_id: lead?.responsible_user_id || "",
  responsible_slack_user_id: lead?.responsible_slack_user_id || "",
  valor_campanhas: lead?.valor_campanhas != null ? String(lead.valor_campanhas) : "",
  mercado: lead?.mercado || "",
  tipo_negocio: lead?.tipo_negocio || "",
  impacto: lead?.impacto || "",
  mrr: lead?.mrr != null ? String(lead.mrr) : "",
});

const isFinanceiroZerado = (lead: any) => {
  const comissaoMensal = Number(lead?.valor_mensalidade || 0) * Number(lead?.percentual_consultor || 0);
  const parcelasContratadas = Number(lead?.qtd_parcelas || 0);
  const valorTotalContrato = comissaoMensal * parcelasContratadas;
  const parcelasPagas = Number(lead?.parcelas_pagas || 0);
  return !lead?.comissao_vitalicia &&
    comissaoMensal === 0 &&
    parcelasContratadas === 0 &&
    valorTotalContrato === 0 &&
    parcelasPagas === 0;
};

type LeadEditFormData = typeof emptyEditFormData;

const useLeadsPermissions = (isAdmin: boolean) => {
  const [permissions, setPermissions] = useState<Set<string>>(new Set());

  useEffect(() => {
    let active = true;
    const loadPermissions = async () => {
      if (isAdmin) {
        if (active) setPermissions(new Set(LEAD_PERMISSION_ACTIONS));
        return;
      }
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) {
        if (active) setPermissions(new Set());
        return;
      }
      const { data, error } = await (supabase as any)
        .from("module_permissions")
        .select("acao")
        .eq("user_id", auth.user.id)
        .eq("modulo", "leads")
        .eq("permitido", true);
      if (!active) return;
      if (error) {
        setPermissions(new Set());
        return;
      }
      setPermissions(new Set(((data as any[]) || []).map((permission) => permission.acao)));
    };
    loadPermissions();
    return () => {
      active = false;
    };
  }, [isAdmin]);

  return permissions;
};

const hasValidFinanceiro = (lead: any) =>
  Number(lead?.valor_setup ?? 0) >= 0 &&
  Number(lead?.valor_mensalidade ?? 0) >= 0 &&
  (lead?.comissao_vitalicia || Number(lead?.qtd_parcelas ?? 0) > 0) &&
  Number(lead?.quantidade_lojas ?? 0) > 0 &&
  Number(lead?.valor_campanhas ?? 0) >= 0 &&
  lead?.valor_campanhas !== null && lead?.valor_campanhas !== undefined;

const AdminLeads = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { panelId: dynamicPanelId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { isAdmin, user } = useAuth();
  const leadsPermissions = useLeadsPermissions(isAdmin);
  const canCreateLead = isAdmin || leadsPermissions.has("criar");
  const canEditLead = isAdmin || leadsPermissions.has("editar");
  const canDeleteLead = isAdmin || leadsPermissions.has("excluir");
  const canMovePipeline = isAdmin || leadsPermissions.has("mover_pipeline");
  const canEditFinanceiro = leadsPermissions.has("editar_financeiro");
  const canCreateTask = isAdmin || leadsPermissions.has("criar_tarefa");
  const canCompleteTask = isAdmin || leadsPermissions.has("concluir_tarefa");
  const canInsertMessage = isAdmin || leadsPermissions.has("inserir_mensagem");
  const canEditMessage = isAdmin || leadsPermissions.has("editar_mensagem");
  const canDeleteMessage = isAdmin || leadsPermissions.has("excluir_mensagem");
  const canInsertFile = isAdmin || leadsPermissions.has("inserir_arquivo");
  const painelTitleMap: Record<string, string> = {
    "/admin/painel-comercial": "Painel Comercial",
    "/admin/painel-onboarding": "Painel Onboarding / Integração",
    
    "/admin/painel-campanhas": "Painel Criação Campanhas",
    "/admin/leads": "Painel Comercial",
  };
  const [allPanels, setAllPanels] = useState<{ id: string; name: string }[]>([]);
  const dynamicPanelName = allPanels.find((p) => p.id === dynamicPanelId)?.name;
  const painelTitle = dynamicPanelName || painelTitleMap[location.pathname] || "Painel Comercial";
  const [leads, setLeads] = useState<any[]>([]);
  const [stageMap, setStageMap] = useState<Record<string, string>>({});
  const [parceiros, setParceiros] = useState<Record<string, string>>({});
  const [parceirosAll, setParceirosAll] = useState<{ id: string; nome: string }[]>([]);
  const [usersAll, setUsersAll] = useState<{ user_id: string; nome: string }[]>([]);
  const [allActiveUsers, setAllActiveUsers] = useState<{ user_id: string; nome: string }[]>([]);
  const [newCardOpen, setNewCardOpen] = useState(false);
  const [commercialNewOpen, setCommercialNewOpen] = useState(false);
  const [clienteDialogOpen, setClienteDialogOpen] = useState(false);
  const [clienteDialogCard, setClienteDialogCard] = useState<any | null>(null);

  const [savingNewCard, setSavingNewCard] = useState(false);
  const [newCardData, setNewCardData] = useState({ full_name: "", phone: "", email: "", cnpj: "", city: "", state: "", region: "", notes: "" });
  const [reunioesMap, setReunioesMap] = useState<Record<string, any>>({});

  // Commercial panel incremental loading (per stage)
  const STAGE_PAGE_SIZE = 30;
  const [stageTotals, setStageTotals] = useState<Record<string, number>>({});
  const [stageLoadedPages, setStageLoadedPages] = useState<Record<string, number>>({});
  const [stageLoadingMore, setStageLoadingMore] = useState<Record<string, boolean>>({});
  // Evita que respostas antigas sobrescrevam a busca mais recente.
  const commercialLoadRunRef = useRef(0);
  const genericLoadRunRef = useRef(0);
  const detailLoadRunRef = useRef(0);
  const [commercialLoading, setCommercialLoading] = useState(false);



  // Filters
  const [filterStatus, setFilterStatus] = useState<string>(searchParams.get("status") || "all");
  const [filterConsultor, setFilterConsultor] = useState<string>("all");
  const [filterCs, setFilterCs] = useState<string>("all");
  const [filterEmpresa, setFilterEmpresa] = useState("");
  const deferredFilterEmpresa = useDeferredValue(filterEmpresa);
  const [debouncedFilterEmpresa, setDebouncedFilterEmpresa] = useState("");
  const [searchingEmpresa, setSearchingEmpresa] = useState(false);
  const [filterResponsibleUser, setFilterResponsibleUser] = useState<string>("all");
  const [filterCampaignStatus, setFilterCampaignStatus] = useState<string>("all");
  const [filterImpactLevel, setFilterImpactLevel] = useState<string>("all");
  const [filterHealthStatus, setFilterHealthStatus] = useState<string>("all");
  const [filterMercado, setFilterMercado] = useState<string>("all");
  const [filterCanal, setFilterCanal] = useState<string>("all");
  const [filterTipoNegocio, setFilterTipoNegocio] = useState<string>("all");
  const [filterImpacto, setFilterImpacto] = useState<string>("all");
  const [filterTemperatura, setFilterTemperatura] = useState<string>("all");
  const [periodFrom, setPeriodFrom] = useState("");
  const [periodTo, setPeriodTo] = useState("");
  const [periodMode, setPeriodMode] = useState<"entrada" | "saida">("entrada");
  const [filterStages, setFilterStages] = useState<string[]>([]);
  const [stageMrrTotals, setStageMrrTotals] = useState<Record<string, number>>({});
  const [stagePremiacaoTotals, setStagePremiacaoTotals] = useState<Record<string, number>>({});
  const [filterDataInicio, setFilterDataInicio] = useState("");
  const [filterDataFim, setFilterDataFim] = useState("");

  // Debounce do filtro de empresa (evita 1 query por tecla no ramo comercial).
  useEffect(() => {
    setSearchingEmpresa(true);
    const timeout = window.setTimeout(() => {
      setDebouncedFilterEmpresa(normalizeSearchTerm(filterEmpresa));
      setSearchingEmpresa(false);
    }, 300);
    return () => window.clearTimeout(timeout);
  }, [filterEmpresa]);


  // (Removido) Proposta dialog state — fluxo migrou para /admin/gerador-proposta/:leadId


  // Lead detail dialog
  const [detailLead, setDetailLead] = useState<any>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  type DetailSection = "detalhes" | "conversa" | "tarefas" | "reunioes" | "contatos" | "propostas" | "teste_monnera" | "historico";
  const [activeSection, setActiveSection] = useState<DetailSection>("detalhes");

  // Lead perdido dialog
  const [perdidoDialogOpen, setPerdidoDialogOpen] = useState(false);
  const [pendingPerdido, setPendingPerdido] = useState<{ leadId: string; leadName: string; nextStatus: string } | null>(null);
  const [pendingSignedContract, setPendingSignedContract] = useState<{ leadId: string; leadName: string } | null>(null);

  // Contract number edit
  const [editingNumProposta, setEditingNumProposta] = useState<string>("");

  // Contract generation
  const [generatingContract, setGeneratingContract] = useState(false);

  // Conversion link dialog
  const [conversionLinkOpen, setConversionLinkOpen] = useState(false);
  const [conversionLink, setConversionLink] = useState("");
  const [conversionLeadName, setConversionLeadName] = useState("");
  const [isEditingCard, setIsEditingCard] = useState(false);
  const [savingCard, setSavingCard] = useState(false);
  const [editFormData, setEditFormData] = useState<LeadEditFormData>(emptyEditFormData);
  const [financialInfoExpanded, setFinancialInfoExpanded] = useState(false);

  // Reunião dialog
  const [reuniaoDialogOpen, setReuniaoDialogOpen] = useState(false);
  const [pendingReuniao, setPendingReuniao] = useState<{ leadId: string; leadName: string } | null>(null);
  const [reuniaoRealizadaOpen, setReuniaoRealizadaOpen] = useState(false);
  const [pendingReuniaoRealizada, setPendingReuniaoRealizada] = useState<{ leadId: string; leadName: string; lead?: any } | null>(null);
  const [savingReuniaoRealizada, setSavingReuniaoRealizada] = useState(false);
  const [reuniaoRealizadaForm, setReuniaoRealizadaForm] = useState({
    quantidade_lojas: "",
    erp_utilizado: "",
    numero_funcionarios: "",
    volume_premiacao_comissao: "",
    modelo_campanha: "",
    participantes_reuniao: "",
    cargo_participante: "",
    tipo_empresa: "",
    canal_tracao: "",
  });

  // Financial dialog
  const [financeiroDialogOpen, setFinanceiroDialogOpen] = useState(false);
  const [pendingFinanceiro, setPendingFinanceiro] = useState<{ leadId: string; leadName: string; parceiroId: string; nextStatus?: string; lead?: any; allowSkipValidation?: boolean } | null>(null);

  // Campaign flow dialogs
  const [campaignMoveOpen, setCampaignMoveOpen] = useState(false);
  const [pendingCampaignMove, setPendingCampaignMove] = useState<{ leadId: string; leadName: string; lead: any } | null>(null);
  const [campanhaConcluidaOpen, setCampanhaConcluidaOpen] = useState(false);
  const [pendingCampanhaConcluida, setPendingCampanhaConcluida] = useState<{ leadId: string; leadName: string } | null>(null);

  // Kanban toggle
  const [view, setView] = useState<"kanban" | "lista">("kanban");

  // User name for comments
  const [currentUserName, setCurrentUserName] = useState("Usuário");
  const [canCloneCard, setCanCloneCard] = useState(false);
  const [canEditCard, setCanEditCard] = useState(false);
  const [canDeleteCard, setCanDeleteCard] = useState(false);
  const [cloneLead, setCloneLead] = useState<any>(null);
  const [cloneDialogOpen, setCloneDialogOpen] = useState(false);
  const [cloning, setCloning] = useState(false);
  const [availablePanels, setAvailablePanels] = useState<{ id: string; name: string }[]>([]);
  const [targetPanelId, setTargetPanelId] = useState("");
  const [availableTargetStages, setAvailableTargetStages] = useState<{ value: string; label: string }[]>([]);
  const [targetStageId, setTargetStageId] = useState("");
  const [pipelineStages, setPipelineStages] = useState<PipelineStage[]>(PIPELINE_STAGES.map((s, i) => ({ ...s, sort_order: i + 1 })));
  // Só carrega os cards depois que as colunas reais do painel chegarem (evita carga dupla).
  const [stagesReady, setStagesReady] = useState(false);
  const pipelineStagesKey = useMemo(
    () => pipelineStages.map((s) => s.value).join("|"),
    [pipelineStages],
  );
  const [syncingDrive, setSyncingDrive] = useState(false);

  const panelIdByPath: Record<string, string> = {
    "/admin/painel-comercial": "comercial",
    "/admin/painel-onboarding": "onboarding",
    
    "/admin/painel-campanhas": "campanhas",
    "/admin/leads": "comercial",
  };
  const currentPanelId = dynamicPanelId || panelIdByPath[location.pathname] || "comercial";
  const painelTitleNormalized = painelTitle.toLowerCase();
  const isRepresentantesOuEmbaixadoresPanel =
    painelTitleNormalized.includes("representante") || painelTitleNormalized.includes("embaixador");
  const isCrossClientPanel = currentPanelId === CROSS_CLIENT_PANEL_ID;
  const isCustomCrmPanel =
    isCrossClientPanel ||
    (isRepresentantesOuEmbaixadoresPanel &&
      !["comercial", "sucesso", "onboarding", "campanhas"].includes(currentPanelId));
  const isAmbassadorPanel = currentPanelId === AMBASSADOR_PANEL_ID;


  useEffect(() => {
    const fetchUserName = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase.from("profiles").select("nome").eq("user_id", user.id).maybeSingle();
        if (data) setCurrentUserName(data.nome);
      }
    };
    fetchUserName();
  }, []);

  useEffect(() => {
    const loadClonePermissionAndPanels = async () => {
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) return;
      if (isAdmin) {
        setCanCloneCard(true);
        setCanEditCard(true);
        setCanDeleteCard(true);
      } else {
        const { data: clonePermission } = await (supabase as any)
          .from("module_permissions")
          .select("permitido")
          .eq("user_id", auth.user.id)
          .eq("modulo", "pipeline")
          .eq("acao", "clonar_card")
          .maybeSingle();
        setCanCloneCard(!!clonePermission?.permitido);
        setCanEditCard(canEditLead);
        setCanDeleteCard(canDeleteLead);
      }
      const { data: panels } = await (supabase as any)
        .from("pipeline_panels")
        .select("id,name")
        .order("sort_order", { ascending: true });
      const loadedPanels = (panels as { id: string; name: string }[]) || [];
      setAvailablePanels(loadedPanels);
      setAllPanels(loadedPanels);
    };
    loadClonePermissionAndPanels();
  }, [isAdmin, canEditLead, canDeleteLead]);

  const openCloneDialog = useCallback((lead: any) => {
    setCloneLead(lead);
    setTargetPanelId("");
    setTargetStageId("");
    setAvailableTargetStages([]);
    setCloneDialogOpen(true);
  }, []);

  const loadTargetStages = async (panelId: string) => {
    if (!panelId) {
      setAvailableTargetStages([]);
      setTargetStageId("");
      return;
    }
    const { data } = await (supabase as any)
      .from("pipeline_stages_config")
      .select("value,label,sort_order")
      .eq("panel_key", panelId)
      .order("sort_order", { ascending: true });
    const stages = (data as { value: string; label: string }[]) || [];
    setAvailableTargetStages(stages);
    setTargetStageId(stages[0]?.value || "");
  };

  const handleCloneCard = async () => {
    if (!cloneLead || !targetPanelId || !targetStageId) return;
    setCloning(true);
    const payload = {
      nome_fantasia: cloneLead.nome_fantasia,
      nome_responsavel: cloneLead.nome_responsavel,
      telefone_responsavel: cloneLead.telefone_responsavel,
      email_responsavel: cloneLead.email_responsavel,
      cidade: cloneLead.cidade,
      quantidade_lojas: cloneLead.quantidade_lojas,
      erp_utilizado: cloneLead.erp_utilizado,
      parceiro_id: cloneLead.parceiro_id,
      descricao_necessidade: cloneLead.descricao_necessidade,
      valor_setup: cloneLead.valor_setup,
      valor_mensalidade: cloneLead.valor_mensalidade,
      valor_campanhas: cloneLead.valor_campanhas,
      status_lead: targetStageId,
      origem: `Clonado de ${cloneLead.nome_fantasia}`,
    };
    const { data, error } = await supabase.from("leads").insert(payload as any).select("*").single();
    setCloning(false);
    if (error) {
      toast.error("Erro ao clonar card: " + error.message);
      return;
    }
    toast.success("Card clonado com sucesso");
    setCloneDialogOpen(false);
    setCloneLead(null);
    if (data) {
      setLeads((prev) => [data as any, ...prev]);
    }
  };

  const handleSyncDriveClients = async () => {
    setSyncingDrive(true);
    toast.loading("Atualizando dados do Drive...", { id: "sync-drive-clients" });
    try {
      const { data, error } = await supabase.functions.invoke("sync-drive-clients", { method: "POST" });
      if (error) throw error;
      if (data?.success === false) {
        console.error("[sync-drive-clients] resposta:", data);
        toast.error(data?.error || "Falha ao sincronizar Drive", { id: "sync-drive-clients" });
        return;
      }
      const summary = [
        `Linhas lidas: ${data?.total_rows_read ?? 0}`,
        `Clientes válidos: ${data?.valid_clients ?? 0}`,
        `Criados: ${data?.created ?? 0}`,
        `Atualizados: ${data?.updated ?? 0}`,
        `Ignorados: ${data?.skipped ?? 0}`,
      ].join(" | ");
      if (Array.isArray(data?.errors) && data.errors.length > 0) {
        toast.warning(`${summary} | Erros: ${data.errors.length}`, { id: "sync-drive-clients" });
      } else {
        toast.success(summary, { id: "sync-drive-clients" });
      }
      await loadData();
    } catch (error) {
      console.error("Erro técnico ao sincronizar Drive:", error);
      const message = error instanceof Error ? error.message : "Erro desconhecido";
      toast.error(`Falha ao sincronizar Drive: ${message}`, { id: "sync-drive-clients" });
    } finally {
      setSyncingDrive(false);
    }
  };

  const isCommercialPanel = !isCustomCrmPanel && ["comercial", "comerc"].includes(currentPanelId);

  const leadsRef = useRef<any[]>([]);
  leadsRef.current = leads;
  const mergeCommercialCards = useCallback((cards: { id: string; [key: string]: unknown }[]) => {
    const byId = new Map(cards.map((card) => [card.id, card]));
    // Mantém os totais de MRR e premiação das colunas coerentes com o card editado.
    const mrrDelta: Record<string, number> = {};
    const premDelta: Record<string, number> = {};
    const add = (m: Record<string, number>, k: unknown, v: unknown) => {
      if (typeof k !== "string" || !k) return;
      const n = Number(v || 0);
      if (n) m[k] = (m[k] ?? 0) + n;
    };
    leadsRef.current.forEach((old) => {
      const upd = byId.get(old.id);
      if (!upd) return;
      const next = { ...old, ...upd };
      add(mrrDelta, old.status_lead, -Number(old.mrr || 0));
      add(mrrDelta, next.status_lead, next.mrr);
      add(premDelta, old.status_lead, -Number(old.volume_premiacao_comissao || 0));
      add(premDelta, next.status_lead, next.volume_premiacao_comissao);
    });
    const apply = (prev: Record<string, number>, d: Record<string, number>) => {
      if (!Object.keys(d).length) return prev;
      const out = { ...prev };
      Object.entries(d).forEach(([k, v]) => { out[k] = Math.max(0, (out[k] ?? 0) + v); });
      return out;
    };
    setStageMrrTotals((prev) => apply(prev, mrrDelta));
    setStagePremiacaoTotals((prev) => apply(prev, premDelta));
    setLeads((prev) => prev.map((card) => byId.has(card.id) ? { ...card, ...byId.get(card.id) } : card));
    setDetailLead((prev: any) => prev && byId.has(prev.id) ? { ...prev, ...byId.get(prev.id) } : prev);
  }, []);
  const refreshCommercialCard = useCommercialCardSync(
    isCommercialPanel && stagesReady,
    currentPanelId,
    [...leads.map((card) => card.id), ...(detailOpen && detailLead?.id ? [detailLead.id] : [])],
    mergeCommercialCards,
  );

  const chunkedIn = async <T,>(
    ids: string[],
    build: (chunk: string[]) => any,
    chunkSize = 200,
  ): Promise<T[]> => {
    const rows: T[] = [];
    for (let i = 0; i < ids.length; i += chunkSize) {
      const { data, error } = await build(ids.slice(i, i + chunkSize));
      if (error) throw error;
      rows.push(...((data || []) as T[]));
    }
    return rows;
  };

  const loadRelatedForIds = async (ids: string[]) => {
    if (ids.length === 0) return;
    const [stageRows, reunioesRows] = await Promise.all([
      chunkedIn<any>(ids, (chunk) =>
        supabase
          .from("lead_stage_history")
          .select("lead_id, data_entrada")
          .is("data_saida", null)
          .in("lead_id", chunk),
      ),
      chunkedIn<any>(ids, (chunk) =>
        supabase
          .from("reunioes")
          .select("*")
          .eq("realizada", false)
          .in("lead_id", chunk)
          .order("data_reuniao", { ascending: true }),
      ),
    ]);
    setStageMap((prev) => {
      const next = { ...prev };
      stageRows.forEach((s: any) => { next[s.lead_id] = s.data_entrada; });
      return next;
    });
    setReunioesMap((prev) => {
      const next = { ...prev };
      reunioesRows.forEach((r: any) => {
        if (!next[r.lead_id]) next[r.lead_id] = r;
      });
      return next;
    });
  };

  const loadCommonRefs = async () => {
    const [parceirosRes, usersRes] = await Promise.all([
      supabase.from("parceiros_comerciais").select("id, nome, slug_consultor, codigo_parceiro"),
      supabase.from("profiles").select("user_id,nome,ativo,can_be_responsible").eq("ativo", true).order("nome", { ascending: true }),
    ]);
    const map: Record<string, string> = {};
    const list = parceirosRes.data || [];
    list.forEach((p: any) => { map[p.id] = p.nome; });
    setParceiros(map);
    setParceirosAll(list);
    const allUsers = ((usersRes.data as any) || []).map((u: any) => ({ user_id: u.user_id, nome: u.nome, can_be_responsible: !!u.can_be_responsible }));
    setAllActiveUsers(allUsers.map((u: any) => ({ user_id: u.user_id, nome: u.nome })));
    setUsersAll(allUsers.filter((u: any) => u.can_be_responsible).map((u: any) => ({ user_id: u.user_id, nome: u.nome })));
  };

  /** IDs de leads que entraram/saíram das colunas no período (null = sem filtro de período). */
  const loadPeriodLeadIds = async (stageValues: string[]): Promise<string[] | null> => {
    if (!isCommercialPanel || (!periodFrom && !periodTo)) return null;
    const col = periodMode === "saida" ? "data_saida" : "data_entrada";
    let q: any = supabase.from("lead_stage_history").select("lead_id").in("etapa", stageValues).not(col, "is", null);
    if (periodFrom) q = q.gte(col, `${periodFrom}T00:00:00-03:00`);
    if (periodTo) q = q.lte(col, `${periodTo}T23:59:59-03:00`);
    const { data, error } = await q.range(0, 9999);
    if (error) throw error;
    return Array.from(new Set(((data as any[]) || []).map((r) => r.lead_id)));
  };

  const applyCommercialFilters = (q: any, periodIds: string[] | null) => {
    if (!isCommercialPanel) return q;
    if (filterCanal !== "all") q = q.eq("canal", filterCanal);
    if (filterMercado !== "all") q = q.eq("mercado", filterMercado);
    if (filterTipoNegocio !== "all") q = q.eq("tipo_negocio", filterTipoNegocio);
    if (filterImpacto !== "all") q = q.eq("impacto", filterImpacto);
    if (filterTemperatura !== "all") q = q.eq("temperatura", filterTemperatura);
    if (filterResponsibleUser !== "all") q = q.eq("responsible_user_id", filterResponsibleUser);
    if (periodIds) q = q.in("id", periodIds.length ? periodIds : ["00000000-0000-0000-0000-000000000000"]);
    return q;
  };

  const loadData = async () => {
    // Evita que uma carga antiga (ex.: antes do título do painel definir o tipo) sobrescreva a atual.
    const loadRunId = ++genericLoadRunRef.current;
    const fetchAllRows = async <T,>(buildQuery: () => any, pageSize = 1000): Promise<T[]> => {
      const rows: T[] = [];
      let from = 0;
      while (true) {
        const { data, error } = await buildQuery().range(from, from + pageSize - 1);
        if (error) throw error;
        const batch = (data || []) as T[];
        rows.push(...batch);
        if (batch.length < pageSize) break;
        from += pageSize;
      }
      return rows;
    };

    // Painel Comercial: carregamento incremental por coluna.
    if (isCommercialPanel) {
      const runId = ++commercialLoadRunRef.current;
      const isStale = () => runId !== commercialLoadRunRef.current;
      setCommercialLoading(true);
      try {
        await loadCommonRefs();
        if (isStale()) return;

        const orFilter = buildEmpresaOrFilter(debouncedFilterEmpresa);
        const applyEmpresaSearch = <T extends { or: (...args: any[]) => any }>(q: T): T =>
          (orFilter ? q.or(orFilter) : q) as T;

        const stagesToLoad = pipelineStages;
        let queryError: any = null;
        const results = await Promise.all(
          stagesToLoad.map(async (stage) => {
            const stageValues = lostAwareStageValues(stage.value, stage.label);
            const periodIds = await loadPeriodLeadIds(stageValues);
            const countQuery = applyCommercialFilters(applyEmpresaSearch(
              supabase
                .from("leads")
                .select("id", { count: "exact", head: true })
                .eq("panel_id", currentPanelId)
                .in("status_lead", stageValues as any) as any,
            ), periodIds);
            const dataQuery = applyCommercialFilters(applyEmpresaSearch(
              supabase
                .from("leads")
                .select("*")
                .eq("panel_id", currentPanelId)
                .in("status_lead", stageValues as any)
                .order("data_cadastro", { ascending: false })
                .range(0, STAGE_PAGE_SIZE - 1) as any,
            ), periodIds);
            const mrrQuery = applyCommercialFilters(applyEmpresaSearch(
              supabase
                .from("leads")
                .select("mrr")
                .eq("panel_id", currentPanelId)
                .in("status_lead", stageValues as any)
                .not("mrr", "is", null)
                .range(0, 9999) as any,
            ), periodIds);
            const premiacaoQuery = applyCommercialFilters(applyEmpresaSearch(
              supabase
                .from("leads")
                .select("volume_premiacao_comissao")
                .eq("panel_id", currentPanelId)
                .in("status_lead", stageValues as any)
                .not("volume_premiacao_comissao", "is", null)
                .range(0, 9999) as any,
            ), periodIds);
            const [countRes, dataRes, mrrRes, premiacaoRes] = await Promise.all([countQuery, dataQuery, mrrQuery, premiacaoQuery]);
            if (countRes.error) queryError = countRes.error;
            if (dataRes.error) queryError = dataRes.error;
            if (mrrRes.error) queryError = mrrRes.error;
            if (premiacaoRes.error) queryError = premiacaoRes.error;
            return {
              stage: stage.value,
              total: countRes.count ?? 0,
              mrr: ((mrrRes.data as any[]) || []).reduce((sum, r) => sum + Number(r.mrr || 0), 0),
              premiacao: ((premiacaoRes.data as any[]) || []).reduce((sum, r) => sum + Number(r.volume_premiacao_comissao || 0), 0),
              rows: (dataRes.data as any[]) || [],
            };
          }),
        );

        if (isStale()) return;

        if (queryError) {
          toast.error(`Erro na busca: ${queryError.message || "tente outro termo"}`);
          return;
        }

        const totals: Record<string, number> = {};
        const mrrTotals: Record<string, number> = {};
        const premiacaoTotals: Record<string, number> = {};
        const pages: Record<string, number> = {};
        const allRows: any[] = [];
        results.forEach(({ stage, total, mrr, premiacao, rows }) => {
          totals[stage] = total;
          mrrTotals[stage] = mrr;
          premiacaoTotals[stage] = premiacao;
          pages[stage] = 1;
          allRows.push(...rows);
        });
        // Só troca o conteúdo quando o resultado novo chega (evita tela em branco).
        setStageMap({});
        setReunioesMap({});
        setStageLoadingMore({});
        setStageTotals(totals);
        setStageMrrTotals(mrrTotals);
        setStagePremiacaoTotals(premiacaoTotals);
        setStageLoadedPages(pages);
        const seen = new Set<string>();
        const deduped = allRows.filter((r) => (seen.has(r.id) ? false : (seen.add(r.id), true)));
        setLeads(deduped);

        await loadRelatedForIds(deduped.map((r) => r.id));
      } finally {
        if (runId === commercialLoadRunRef.current) setCommercialLoading(false);
      }
      return;
    }



    const [leadsRes, parceirosRes, stageRes, reunioesRes, usersRes] = await Promise.all([
      fetchAllRows<any>(() =>
        isCustomCrmPanel
          ? (supabase as any).from(isAmbassadorPanel ? "ambassador_cards" : "representative_cards").select("*").eq("panel_id", currentPanelId).order("created_at", { ascending: false })
          : supabase.from("leads").select("*").order("data_cadastro", { ascending: false })
      ),
      supabase.from("parceiros_comerciais").select("id, nome, slug_consultor, codigo_parceiro"),
      isCustomCrmPanel
        ? Promise.resolve([])
        : fetchAllRows<any>(() =>
            supabase.from("lead_stage_history").select("lead_id, data_entrada").is("data_saida", null)
          ),
      isCustomCrmPanel
        ? Promise.resolve({ data: [] as any[] })
        : supabase.from("reunioes").select("*").eq("realizada", false).order("data_reuniao", { ascending: true }),
      supabase.from("profiles").select("user_id,nome,ativo,can_be_responsible").eq("ativo", true).order("nome", { ascending: true }),
    ]);
    if (loadRunId !== genericLoadRunRef.current) return;
    const rawLeads = leadsRes || [];
    const mappedLeads = isCustomCrmPanel
      ? rawLeads.map((r: any) => ({
          ...r,
          nome_fantasia: r.full_name,
          nome_responsavel: r.full_name,
          telefone_responsavel: r.phone,
          email_responsavel: r.email,
          descricao_necessidade: r.notes,
          data_cadastro: r.created_at,
        }))
      : rawLeads;
    setLeads(mappedLeads);
    // Origem de leitura do Código Monnera: card > registro de triagem já liberado (Jira).
    if (isCustomCrmPanel && currentPanelId === CROSS_CLIENT_PANEL_ID) {
      const semCodigo = mappedLeads.filter((r: any) => !r.codigo_monnera).map((r: any) => r.id);
      if (semCodigo.length > 0) {
        const { data: triagem } = await (supabase as any)
          .from("gmail_processed_messages")
          .select("matched_card_id, codigo_encontrado, jira_issue_key, subject, received_at")
          .in("matched_card_id", semCodigo)
          .eq("operational_status", "liberado")
          .not("codigo_encontrado", "is", null)
          .order("received_at", { ascending: false });
        const fallback: Record<string, { code: string; origem: string }> = {};
        ((triagem as any[]) || []).forEach((m) => {
          if (!m.matched_card_id || fallback[m.matched_card_id]) return;
          if (describeMonneraCode(m.codigo_encontrado).state !== "valido") return;
          fallback[m.matched_card_id] = {
            code: String(m.codigo_encontrado).trim().toUpperCase(),
            origem: m.jira_issue_key ? `Triagem Gmail · Jira ${m.jira_issue_key}` : "Triagem Gmail",
          };
        });
        if (Object.keys(fallback).length > 0) {
          setLeads((prev) =>
            prev.map((r: any) =>
              fallback[r.id]
                ? { ...r, codigo_monnera: fallback[r.id].code, codigo_monnera_origem: fallback[r.id].origem }
                : r,
            ),
          );
        }
      }
    }

    const map: Record<string, string> = {};
    const list = parceirosRes.data || [];
    list.forEach((p: any) => { map[p.id] = p.nome; });
    setParceiros(map);
    setParceirosAll(list);
    const allUsers = ((usersRes.data as any) || []).map((u: any) => ({ user_id: u.user_id, nome: u.nome, can_be_responsible: !!u.can_be_responsible }));
    setAllActiveUsers(allUsers.map((u: any) => ({ user_id: u.user_id, nome: u.nome })));
    setUsersAll(allUsers.filter((u: any) => u.can_be_responsible).map((u: any) => ({ user_id: u.user_id, nome: u.nome })));

    const sm: Record<string, string> = {};
    (stageRes || []).forEach((s: any) => { sm[s.lead_id] = s.data_entrada; });
    setStageMap(sm);

    // Build reunioes map: lead_id -> latest upcoming reuniao
    const rm: Record<string, any> = {};
    (reunioesRes.data || []).forEach((r: any) => {
      if (!rm[r.lead_id]) rm[r.lead_id] = r;
    });
    setReunioesMap(rm);
  };

  const loadMoreCommercialStage = async (stageValue: string) => {
    if (!isCommercialPanel) return;
    if (stageLoadingMore[stageValue]) return;
    const page = stageLoadedPages[stageValue] ?? 1;
    const offset = page * STAGE_PAGE_SIZE;
    setStageLoadingMore((prev) => ({ ...prev, [stageValue]: true }));
    try {
      const orFilter = buildEmpresaOrFilter(debouncedFilterEmpresa);
      const stageValues = lostAwareStageValues(stageValue, pipelineStages.find((s) => s.value === stageValue)?.label);
      const periodIds = await loadPeriodLeadIds(stageValues);
      let query: any = supabase
        .from("leads")
        .select("*")
        .eq("panel_id", currentPanelId)
        .in("status_lead", stageValues as any)
        .order("data_cadastro", { ascending: false })
        .range(offset, offset + STAGE_PAGE_SIZE - 1);
      if (orFilter) query = query.or(orFilter);
      query = applyCommercialFilters(query, periodIds);
      const { data, error } = await query;
      if (error) {
        toast.error("Erro ao carregar mais cards");
        return;
      }
      const novos = (data as any[]) || [];
      // Merge dedupe por id.
      let newlyAddedIds: string[] = [];
      setLeads((prev) => {
        const existingIds = new Set(prev.map((p) => p.id));
        const filtered = novos.filter((n) => !existingIds.has(n.id));
        newlyAddedIds = filtered.map((n) => n.id);
        return [...prev, ...filtered];
      });
      setStageLoadedPages((prev) => ({ ...prev, [stageValue]: page + 1 }));
      if (newlyAddedIds.length > 0) {
        await loadRelatedForIds(newlyAddedIds);
      }
    } finally {
      setStageLoadingMore((prev) => ({ ...prev, [stageValue]: false }));
    }
  };


  useEffect(() => {
    let ativo = true;
    setStagesReady(false);
    const loadPipelineStages = async () => {
      const { data, error } = await (supabase as any)
        .from("pipeline_stages_config")
        .select("value,label,sort_order,followup_message")
        .eq("panel_key", currentPanelId)
        .order("sort_order", { ascending: true });

      if (!ativo) return;

      if (error) {
        toast.error("Erro ao carregar colunas do painel");
        setStagesReady(true);
        return;
      }

      if (data && data.length > 0) {
        setPipelineStages(data as PipelineStage[]);
      } else {
        setPipelineStages(PIPELINE_STAGES.map((stage, index) => ({ ...stage, sort_order: index + 1 })));
      }
      setStagesReady(true);
    };

    loadPipelineStages();


    const channel = supabase
      .channel(`pipeline-stages-${currentPanelId}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "pipeline_stages_config", filter: `panel_key=eq.${currentPanelId}` },
        () => loadPipelineStages()
      )
      .subscribe();

    return () => {
      ativo = false;
      supabase.removeChannel(channel);
    };
  }, [currentPanelId]);

  const updateStageFollowupMessage = async (stageValue: string, message: string) => {
    if (!(canEditLead || isAdmin)) return;
    const trimmed = message.trim();
    const { error } = await (supabase as any).rpc("update_pipeline_stage_followup_message", {
      p_panel_key: currentPanelId,
      p_stage_value: stageValue,
      p_followup_message: trimmed || null,
    });
    if (error) {
      toast.error("Erro ao salvar mensagem da coluna");
      throw error;
    }
    setPipelineStages((prev) =>
      prev.map((s) => (s.value === stageValue ? { ...s, followup_message: trimmed || null } : s)),
    );
    toast.success("Mensagem da coluna atualizada");
  };

  // Reset seção ativa ao trocar de card no modal de detalhe
  useEffect(() => {
    if (detailLead?.id) setActiveSection("detalhes");
  }, [detailLead?.id]);

  const panelLoadSearchKey = isCommercialPanel
    ? [debouncedFilterEmpresa, filterCanal, filterMercado, filterTipoNegocio, filterImpacto, filterTemperatura, filterResponsibleUser, periodFrom, periodTo, periodMode].join("|")
    : "";

  useEffect(() => {
    if (!stagesReady) return;
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCustomCrmPanel, currentPanelId, isCommercialPanel, stagesReady, pipelineStagesKey, panelLoadSearchKey]);



  const formatCurrencyBRL = (value: number) =>
    new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

  const parseCurrencyBRL = (value: string) => {
    const normalized = value.replace(/[^\d,]/g, "").replace(",", ".");
    if (!normalized) return null;
    const parsed = Number(normalized);
    return Number.isFinite(parsed) ? parsed : null;
  };

  const formatCurrencyBRLInput = (value: string) => {
    const parsed = parseCurrencyBRL(value);
    return parsed == null ? "" : formatCurrencyBRL(parsed);
  };

  const formatCurrencyBRLFromNumber = (value: unknown) => {
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed > 0 ? formatCurrencyBRL(parsed) : "";
  };

  const getTipoEmpresaLabel = (tipoEmpresa?: string | null) => {
    if (tipoEmpresa === "varejo") return "Varejo";
    if (tipoEmpresa === "distribuidor") return "Distribuidor";
    if (tipoEmpresa === "industria") return "Indústria";
    return "—";
  };

  useEffect(() => {
    const cardId = searchParams.get("card");
    if (!cardId || leads.length === 0) return;
    const lead = leads.find((item) => item.id === cardId);
    if (!lead) {
      toast.error("Você não tem acesso a este card ou painel.");
      const next = new URLSearchParams(searchParams);
      next.delete("card");
      next.delete("notification");
      setSearchParams(next, { replace: true });
      return;
    }
    openLeadDetail(lead);
    const notificationId = searchParams.get("notification");
    if (notificationId) {
      void (supabase as any).rpc("mark_notification_read", { p_notification_id: notificationId });
    }
  }, [leads, searchParams, setSearchParams]);

  const openReuniaoRealizadaDialog = (leadId: string, leadName: string, lead?: any) => {
    setPendingReuniaoRealizada({ leadId, leadName, lead });
    setReuniaoRealizadaForm({
      quantidade_lojas: lead?.quantidade_lojas ? String(lead.quantidade_lojas) : "",
      erp_utilizado: lead?.erp_utilizado || "",
      numero_funcionarios: lead?.numero_funcionarios || lead?.quantidade_funcionarios ? String(lead.numero_funcionarios || lead.quantidade_funcionarios) : "",
      volume_premiacao_comissao: formatCurrencyBRLFromNumber(lead?.volume_premiacao_comissao),
      modelo_campanha: lead?.modelo_campanha || "",
      participantes_reuniao: lead?.participantes_reuniao || "",
      cargo_participante: lead?.cargo_participante || "",
      tipo_empresa: lead?.tipo_empresa || "",
      canal_tracao: lead?.canal_tracao || "",
    });
    setReuniaoRealizadaOpen(true);
  };

  const handleStatusChange = (leadId: string, leadName: string, newStatus: string) => {
    if (!canMovePipeline) {
      toast.error("Sem permissão para mover pipeline");
      return;
    }
    const lead = leads.find((l) => l.id === leadId);

    if (isCommercialPanel && isCommercialLostStage(newStatus, pipelineStages.find((s) => s.value === newStatus)?.label)) {
      setPendingPerdido({ leadId, leadName, nextStatus: newStatus });
      setPerdidoDialogOpen(true);
      return;
    }

    if (isCommercialPanel && lead) {
      const missing = missingQualification(lead, newStatus);
      if (missing.length > 0) {
        toast.warning(`Preencha ${missing.join(", ")} no card antes de mover para esta coluna.`);
        return;
      }
    }

    // Bloquear avanço manual para Lead Qualificado sem Teste Monnera preenchido
    if (
      (currentPanelId === "comercial" || currentPanelId === "comerc") &&
      newStatus === "etapa_comercial_1783879107510" &&
      lead &&
      !lead.teste_monnera_last_diagnostic_id &&
      !lead.teste_monnera_result_color
    ) {
      toast.warning("Para mover para Lead Qualificado, envie o Link do Teste Monnera e aguarde o preenchimento.");
      return;
    }

    const willOpenFinanceiro =
      (FINANCEIRO_REQUIRED_FROM.includes(newStatus) && lead && !hasValidFinanceiro(lead)) ||
      newStatus === "contrato_assinado";
    if (willOpenFinanceiro && !isAdmin && !canEditFinanceiro) {
      toast.error("Sem permissão para editar financeiro");
      return;
    }


    if (isCustomCrmPanel) {
      moveRepresentativeCard(leadId, newStatus).then(({ error }: any) => {
        if (error) return toast.error("Erro ao mover card: " + error.message);
        setLeads((prev) => prev.map((p) => (p.id === leadId ? { ...p, stage_id: newStatus, status_lead: newStatus } : p)));
        if (detailLead?.id === leadId) setDetailLead((prev: any) => ({ ...prev, stage_id: newStatus, status_lead: newStatus }));
        toast.success("Card movido com sucesso");
      });
      return;
    }


    // Sucesso → Criação Campanha: abrir modal de briefing obrigatório
    if (currentPanelId === "sucesso" && newStatus === SUCESSO_STAGE_CRIACAO_CAMPANHA) {
      setPendingCampaignMove({ leadId, leadName, lead });
      setCampaignMoveOpen(true);
      return;
    }

    // Campanhas → Aguardando cliente: tarefa 24h úteis automática
    if (currentPanelId === "campanhas" && newStatus === CAMPANHAS_STAGE_AGUARDANDO_CLIENTE) {
      void moveCampanhaToAguardandoCliente(leadId, leadName, newStatus);
      return;
    }

    // Campanhas → Concluída: exigir URL + comentário
    if (currentPanelId === "campanhas" && newStatus === CAMPANHAS_STAGE_CONCLUIDA) {
      setPendingCampanhaConcluida({ leadId, leadName });
      setCampanhaConcluidaOpen(true);
      return;
    }


    // Proposta Enviada / Proposta Comercial: sempre abrir o financeiro primeiro,
    // permitindo dispensar a obrigatoriedade dos campos (allowSkipValidation).
    if (newStatus === "proposta_enviada" || newStatus === "proposta_comercial") {
      if (!canEditFinanceiro && lead && !hasValidFinanceiro(lead)) {
        toast.warning("Preencha o financeiro para avançar este lead. Você não tem permissão para editar financeiro.");
        return;
      }
      setPendingFinanceiro({
        leadId,
        leadName,
        parceiroId: lead?.parceiro_id || "",
        nextStatus: newStatus,
        lead,
        allowSkipValidation: true,
      });
      setFinanceiroDialogOpen(true);
      return;
    }

    // Bloqueio financeiro: para demais etapas (lead_convertido, contrato_enviado, contrato_assinado) exigir dados completos
    if (FINANCEIRO_REQUIRED_FROM.includes(newStatus) && lead && !hasValidFinanceiro(lead)) {
      if (!canEditFinanceiro) {
        toast.warning("Preencha o financeiro para avançar este lead. Você não tem permissão para editar financeiro.");
        return;
      }
      toast.warning("Preencha o financeiro para avançar este lead.");
      setPendingFinanceiro({ leadId, leadName, parceiroId: lead.parceiro_id || "", nextStatus: newStatus, lead });
      setFinanceiroDialogOpen(true);
      return;
    }

    if (newStatus === "lead_perdido") {
      setPendingPerdido({ leadId, leadName, nextStatus: newStatus });
      setPerdidoDialogOpen(true);
      return;
    }
    if (newStatus === "reuniao_agendada") {
      setPendingReuniao({ leadId, leadName });
      setReuniaoDialogOpen(true);
      return;
    }
    if (newStatus === "reuniao_realizada") {
      openReuniaoRealizadaDialog(leadId, leadName, lead);
      return;
    }
    if (newStatus === "contrato_assinado") {
      if (lead && !lead.dados_completos) {
        toast.error("O cliente precisa preencher o formulário de cadastro completo antes de avançar para Contrato Assinado.");
        return;
      }
      if (!canEditFinanceiro) {
        toast.warning("Sem permissão para revisar financeiro");
        return;
      }
      // Reabrir modal financeiro para revisão (já tem dados válidos aqui)
      setPendingFinanceiro({ leadId, leadName, parceiroId: lead?.parceiro_id || "", nextStatus: "contrato_assinado", lead });
      setFinanceiroDialogOpen(true);
      return;
    }
    updateStatus(leadId, newStatus);
  };

  // ===== Fluxo Sucesso → Criação de Campanhas =====
  const createSlaTask = async (params: {
    leadId: string;
    titulo: string;
    businessHours: number;
    userId: string;
  }): Promise<string | null> => {
    const due = addBusinessHoursBR(new Date(), params.businessHours);
    const { data, error } = await (supabase as any)
      .from("lead_tasks")
      .insert({
        lead_id: params.leadId,
        titulo: params.titulo,
        due_at: due.toISOString(),
        due_date: due.toISOString().slice(0, 10),
        assigned_to: params.userId,
        created_by: params.userId,
      })
      .select("id")
      .single();
    if (error) {
      console.error("createSlaTask:", error);
      return null;
    }
    return data?.id ?? null;
  };

  const handleCampaignMoveConfirm = async (briefing: string) => {
    if (!pendingCampaignMove) return;
    const { leadId, leadName, lead } = pendingCampaignMove;
    const { data: auth } = await supabase.auth.getUser();
    const userId = auth.user?.id;
    if (!userId) {
      toast.error("Sessão expirada");
      return;
    }

    // 1. Atualiza o card no Sucesso
    const { error: stageErr } = await supabase
      .from("leads")
      .update({ status_lead: SUCESSO_STAGE_CRIACAO_CAMPANHA })
      .eq("id", leadId);
    if (stageErr) {
      toast.error("Erro ao mover o card: " + stageErr.message);
      return;
    }

    // 2. Comentário com o briefing no card original
    await supabase.from("lead_comments").insert({
      lead_id: leadId,
      etapa: SUCESSO_STAGE_CRIACAO_CAMPANHA,
      usuario: currentUserName,
      user_id: userId,
      comentario: ("Briefing Campanha: " + briefing).slice(0, 500),
    } as any);

    // 3. Cria card-espelho no painel Campanhas
    const mirrorPayload: any = {
      nome_fantasia: lead?.nome_fantasia || leadName,
      nome_responsavel: lead?.nome_responsavel || null,
      email_responsavel: lead?.email_responsavel || `campanha-${Date.now()}@monnera.local`,
      telefone_responsavel: lead?.telefone_responsavel || null,
      cidade: lead?.cidade || null,
      erp_utilizado: lead?.erp_utilizado || "Nao informado",
      origem: "campanha_interna",
      parceiro_id: lead?.parceiro_id || null,
      status_lead: CAMPANHAS_STAGE_CONSTRUCAO,
      status: "campanha",
      consultor: lead?.consultor || null,
      health_status: lead?.health_status || null,
      impact_level: lead?.impact_level || null,
      quantidade_lojas: lead?.quantidade_lojas || 1,
    };
    const { data: mirror, error: mirrorErr } = await supabase
      .from("leads")
      .insert(mirrorPayload as any)
      .select("id")
      .single();

    let mirrorId: string | null = null;
    if (mirrorErr) {
      toast.warning("Card movido, mas falhou ao criar cópia em Campanhas: " + mirrorErr.message);
    } else {
      mirrorId = (mirror as any)?.id ?? null;
      if (mirrorId) {
        await supabase.from("lead_comments").insert({
          lead_id: mirrorId,
          etapa: CAMPANHAS_STAGE_CONSTRUCAO,
          usuario: currentUserName,
          user_id: userId,
          comentario: ("Briefing Campanha: " + briefing).slice(0, 500),
        } as any);
      }
    }

    // 4. Tarefa SLA 48h úteis no card de campanhas (se criado) ou no original
    const taskOwnerLead = mirrorId || leadId;
    const taskId = await createSlaTask({
      leadId: taskOwnerLead,
      titulo: `Iniciar construção da campanha — ${leadName}`,
      businessHours: SLA_SUCESSO_TO_CAMPANHA_HOURS,
      userId,
    });

    // 5. Link entre os dois cards
    if (mirrorId) {
      await (supabase as any).from("lead_campaign_links").insert({
        success_lead_id: leadId,
        campaign_lead_id: mirrorId,
        opening_task_id: taskId,
        requested_by_user_id: userId,
      });
    }

    setLeads((prev) => prev.map((l) => (l.id === leadId ? { ...l, status_lead: SUCESSO_STAGE_CRIACAO_CAMPANHA } : l)));
    setCampaignMoveOpen(false);
    setPendingCampaignMove(null);
    toast.success("Card enviado para Criação de Campanhas (SLA 48h úteis)");
  };

  const moveCampanhaToAguardandoCliente = async (leadId: string, leadName: string, newStatus: string) => {
    const { data: auth } = await supabase.auth.getUser();
    const userId = auth.user?.id;
    if (!userId) {
      toast.error("Sessão expirada");
      return;
    }
    const { error } = await supabase.from("leads").update({ status_lead: newStatus }).eq("id", leadId);
    if (error) {
      toast.error("Erro ao mover o card: " + error.message);
      return;
    }
    await createSlaTask({
      leadId,
      titulo: `Acompanhar retorno do cliente — ${leadName}`,
      businessHours: SLA_CAMPANHAS_AGUARDANDO_CLIENTE_HOURS,
      userId,
    });
    setLeads((prev) => prev.map((l) => (l.id === leadId ? { ...l, status_lead: newStatus } : l)));
    toast.success("Card movido para Aguardando cliente (SLA 24h úteis)");
  };

  const handleCampanhaConcluidaConfirm = async (url: string, comment: string) => {
    if (!pendingCampanhaConcluida) return;
    const { leadId } = pendingCampanhaConcluida;
    const { data: auth } = await supabase.auth.getUser();
    const userId = auth.user?.id;
    if (!userId) {
      toast.error("Sessão expirada");
      return;
    }
    const { error } = await supabase
      .from("leads")
      .update({ status_lead: CAMPANHAS_STAGE_CONCLUIDA })
      .eq("id", leadId);
    if (error) {
      toast.error("Erro ao concluir: " + error.message);
      return;
    }
    await supabase.from("lead_comments").insert({
      lead_id: leadId,
      etapa: CAMPANHAS_STAGE_CONCLUIDA,
      usuario: currentUserName,
      user_id: userId,
      comentario: (`Campanha concluída — URL: ${url}\n${comment}`).slice(0, 500),
    } as any);
    setLeads((prev) => prev.map((l) => (l.id === leadId ? { ...l, status_lead: CAMPANHAS_STAGE_CONCLUIDA } : l)));
    setCampanhaConcluidaOpen(false);
    setPendingCampanhaConcluida(null);
    toast.success("Campanha concluída");
  };



  const handleReuniaoConfirm = () => {
    if (pendingReuniao) {
      updateStatus(pendingReuniao.leadId, "reuniao_agendada");
    }
    setReuniaoDialogOpen(false);
    setPendingReuniao(null);
  };

  const handleReuniaoCancel = () => {
    setReuniaoDialogOpen(false);
    setPendingReuniao(null);
  };

  const handleReuniaoRealizadaConfirm = async () => {
    if (!pendingReuniaoRealizada) return;
    const quantidadeLojas = parseInt(reuniaoRealizadaForm.quantidade_lojas);
    const numeroFuncionarios = parseInt(reuniaoRealizadaForm.numero_funcionarios);
    if (!quantidadeLojas || quantidadeLojas < 1) {
      toast.error("Número de lojas é obrigatório");
      return;
    }
    if (!reuniaoRealizadaForm.erp_utilizado.trim()) {
      toast.error("ERP é obrigatório");
      return;
    }
    if (!numeroFuncionarios || numeroFuncionarios < 1) {
      toast.error("Número de funcionários é obrigatório");
      return;
    }

    setSavingReuniaoRealizada(true);
    const volumePremiacaoComissao = parseCurrencyBRL(reuniaoRealizadaForm.volume_premiacao_comissao);
    const payload: any = {
      status_lead: "reuniao_realizada",
      quantidade_lojas: quantidadeLojas,
      erp_utilizado: reuniaoRealizadaForm.erp_utilizado.trim(),
      numero_funcionarios: numeroFuncionarios,
      quantidade_funcionarios: numeroFuncionarios,
      volume_premiacao_comissao: volumePremiacaoComissao,
      modelo_campanha: reuniaoRealizadaForm.modelo_campanha.trim() || null,
      participantes_reuniao: reuniaoRealizadaForm.participantes_reuniao.trim() || null,
      cargo_participante: reuniaoRealizadaForm.cargo_participante.trim() || null,
      tipo_empresa: reuniaoRealizadaForm.tipo_empresa || null,
      canal_tracao: reuniaoRealizadaForm.canal_tracao.trim() || null,
    };
    const { error } = await supabase.from("leads").update(payload).eq("id", pendingReuniaoRealizada.leadId);
    setSavingReuniaoRealizada(false);
    if (error) {
      toast.error("Erro ao salvar dados da reunião");
      return;
    }
    setLeads((prev) => prev.map((l) => (l.id === pendingReuniaoRealizada.leadId ? { ...l, ...payload } : l)));
    if (detailLead?.id === pendingReuniaoRealizada.leadId) {
      setDetailLead({ ...detailLead, ...payload });
    }
    if (isCommercialPanel) void refreshCommercialCard(pendingReuniaoRealizada.leadId);
    setReuniaoRealizadaOpen(false);
    setPendingReuniaoRealizada(null);
    toast.success("Reunião realizada registrada");
  };

  const handlePerdidoConfirm = async (motivo: string) => {
    if (!pendingPerdido) return false;
    const validationError = validateLostReason(motivo);
    if (validationError) { toast.error(validationError); return false; }
    const { leadId, nextStatus } = pendingPerdido;
    const patch = { status_lead: nextStatus, motivo_perda: motivo.trim() };
    const { error } = await supabase
      .from("leads")
      .update(patch as any)
      .eq("id", leadId);
    if (error) {
      toast.error("Erro ao atualizar status");
      return false;
    }
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, ...patch } : l))
    );
    setDetailLead((prev: any) => prev?.id === leadId ? { ...prev, ...patch } : prev);
    toast.success("Card movido para Perdidos. Motivo registrado.");
    if (isCommercialPanel) void refreshCommercialCard(leadId);
    setPerdidoDialogOpen(false);
    setPendingPerdido(null);
    return true;
  };

  const handleFinanceiroSaved = (data: {
    valor_setup: number;
    valor_mensalidade: number;
    valor_campanhas: number;
    percentual_consultor: number;
    qtd_parcelas: number;
    comissao_vitalicia: boolean;
  }) => {
    if (!pendingFinanceiro) return;
    const { leadId, leadName, nextStatus } = pendingFinanceiro;

    // Atualiza estado local imediatamente para liberar bloqueio
    setLeads((prev) =>
      prev.map((l) => l.id === leadId
        ? { ...l, ...data, parcelas_pagas: 0 }
        : l
      )
    );
    if (detailLead?.id === leadId) {
      setDetailLead({ ...detailLead, ...data, parcelas_pagas: 0 });
    }
    setFinanceiroDialogOpen(false);
    setPendingFinanceiro(null);

    if (nextStatus === "contrato_assinado") {
      // Painel Comercial: data de assinatura + contrato assinado são obrigatórios para entrar na coluna.
      if (isCommercialPanel) setPendingSignedContract({ leadId, leadName });
      else setTimeout(() => updateStatus(leadId, "contrato_assinado"), 0);
    } else if (nextStatus === "proposta_enviada" || nextStatus === "proposta_comercial") {
      navigate(`/admin/gerador-proposta/${leadId}`);
    } else if (nextStatus) {
      setTimeout(() => updateStatus(leadId, nextStatus), 0);
    }
  };

  const handleFinanceiroCancel = () => {
    setFinanceiroDialogOpen(false);
    setPendingFinanceiro(null);
  };

  const autoGenerateContract = async (leadId: string) => {
    try {
      const { data, error } = await supabase.functions.invoke("generate-contract", {
        body: { lead_id: leadId },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      if (data?.contrato_url) {
        setLeads((prev) =>
          prev.map((l) => (l.id === leadId ? { ...l, contrato_url: data.contrato_url } : l))
        );
        toast.success("Contrato gerado automaticamente!");
      }
    } catch (err: any) {
      console.error("Auto contract generation failed:", err);
      toast.error("Erro ao gerar contrato automático: " + (err.message || "Erro desconhecido"));
    }
  };

  const autoGenerateDossie = async (leadId: string) => {
    try {
      const { data, error } = await supabase.functions.invoke("generate-dossie", {
        body: { lead_id: leadId },
      });
      if (error) throw error;
      if (data?.dossie_url) {
        toast.success("Dossiê Comercial gerado automaticamente!");
      }
    } catch (err: any) {
      console.error("Auto dossie generation failed:", err);
      toast.error("Erro ao gerar dossiê: " + (err.message || "Erro desconhecido"));
    }
  };

  const handleSignedContractConfirm = async (date: string, file: File): Promise<boolean> => {
    if (!pendingSignedContract) return false;
    const validationError = validateSignedContract({ date, file });
    if (validationError) { toast.error(validationError); return false; }
    const { leadId } = pendingSignedContract;
    const path = signedContractPath(leadId, file.name);
    const { error: uploadError } = await supabase.storage.from("propostas").upload(path, file, { contentType: file.type || undefined, upsert: false });
    if (uploadError) {
      console.error("Upload do contrato assinado:", uploadError);
      toast.error("Não foi possível enviar o contrato assinado. O card não foi movido.");
      return false;
    }
    const moved = await updateStatus(leadId, "contrato_assinado", undefined, undefined, {
      data_contrato_assinado: signedContractDateToIso(date),
      contrato_assinado_url: path,
      contrato_assinado_nome: file.name.slice(0, 200),
    });
    if (!moved) return false;
    setPendingSignedContract(null);
    return true;
  };

  const updateStatus = async (leadId: string, newStatus: string, propostaUrl?: string, numeroProposta?: string, extra?: Record<string, any>): Promise<boolean> => {
    const updateData: any = { status_lead: newStatus };
    if (propostaUrl) updateData.proposta_url = propostaUrl;
    if (numeroProposta) updateData.numero_proposta = numeroProposta;

    if (newStatus === "lead_convertido") {
      updateData.completion_token = leads.find((l) => l.id === leadId)?.completion_token || crypto.randomUUID();
    }
    if (newStatus === "contrato_assinado") {
      updateData.data_contrato_assinado = new Date().toISOString();
    }
    if (extra) Object.assign(updateData, extra);

    const { error } = await supabase
      .from("leads")
      .update(updateData)
      .eq("id", leadId);

    if (error) {
      toast.error(error.message?.startsWith("Preencha") ? error.message : "Erro ao atualizar status");
      return false;
    }

    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, ...updateData } : l))
    );
    setDetailLead((prev: any) => (prev?.id === leadId ? { ...prev, ...updateData } : prev));
    if (isCommercialPanel) void refreshCommercialCard(leadId);
    toast.success("Status atualizado");

    if (newStatus === "lead_convertido") {
      const lead = leads.find((l) => l.id === leadId);
      const link = `${window.location.origin}/completar-cadastro/${updateData.completion_token}`;
      setConversionLink(link);
      setConversionLeadName(lead?.nome_responsavel || lead?.full_name || "");
      setConversionLinkOpen(true);
      autoGenerateContract(leadId);
    }

    if (newStatus === "contrato_assinado") {
      autoGenerateDossie(leadId);
    }
    return true;
  };

  const updatePropostaUrl = async (leadId: string, propostaUrl: string, numeroProposta?: string) => {
    const updateData: any = { proposta_url: propostaUrl };
    if (numeroProposta) updateData.numero_proposta = numeroProposta;

    const { error } = await supabase
      .from("leads")
      .update(updateData)
      .eq("id", leadId);
    if (error) {
      toast.error("Erro ao atualizar proposta");
      return;
    }
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, proposta_url: propostaUrl, ...(numeroProposta && { numero_proposta: numeroProposta }) } : l))
    );
    toast.success("Proposta substituída com sucesso");
  };

  const handleReplaceProposta = (leadId: string, _leadName: string) => {
    navigate(`/admin/gerador-proposta/${leadId}?mode=replace`);
  };


  const handleDelete = useCallback(async (id: string, nome: string) => {
    if (!canDeleteLead) {
      toast.error("Sem permissão para excluir");
      return;
    }
    const entityLabel = isCustomCrmPanel ? "card" : "lead";
    if (!confirm(`Excluir o ${entityLabel} ${nome}?`)) return;
    const tableName = isAmbassadorPanel ? "ambassador_cards" : isCustomCrmPanel ? "representative_cards" : "leads";
    const { error } = await (supabase as any).from(tableName).delete().eq("id", id);
    if (error) {
      toast.error(`Erro ao excluir ${entityLabel}: ` + error.message);
      return;
    }
    toast.success(`${entityLabel === "lead" ? "Lead" : "Card"} excluído`);
    setLeads((prev) => prev.filter((lead) => lead.id !== id));
    if (detailLead?.id === id) {
      setDetailOpen(false);
      setDetailLead(null);
    }
  }, [canDeleteLead, isCustomCrmPanel, isAmbassadorPanel, detailLead?.id]);

  const handleSaveNumeroProposta = async (leadId: string) => {
    const { error } = await supabase
      .from("leads")
      .update({ numero_proposta: editingNumProposta } as any)
      .eq("id", leadId);
    if (error) {
      toast.error("Erro ao salvar número da proposta");
      return;
    }
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, numero_proposta: editingNumProposta } : l))
    );
    if (detailLead?.id === leadId) {
      setDetailLead({ ...detailLead, numero_proposta: editingNumProposta });
    }
    toast.success("Número da proposta salvo");
  };

  const handleGenerateContract = async (lead: any) => {
    setGeneratingContract(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-contract", {
        body: { lead_id: lead.id },
      });
      if (error) throw error;
      if (data?.contrato_url) {
        setLeads((prev) =>
          prev.map((l) => (l.id === lead.id ? { ...l, contrato_url: data.contrato_url } : l))
        );
        if (detailLead?.id === lead.id) {
          setDetailLead({ ...detailLead, contrato_url: data.contrato_url });
        }
        toast.success("Contrato gerado com sucesso!");
      }
    } catch (err: any) {
      toast.error("Erro ao gerar contrato: " + (err.message || "Erro desconhecido"));
    } finally {
      setGeneratingContract(false);
    }
  };

  const handleRegistrarParcela = async (leadId: string) => {
    const lead = leads.find((l) => l.id === leadId);
    if (!lead) return;
    const newPagas = (lead.parcelas_pagas || 0) + 1;
    if (newPagas > (lead.qtd_parcelas || 0)) {
      toast.error("Todas as parcelas já foram pagas");
      return;
    }
    const { error } = await supabase
      .from("leads")
      .update({ parcelas_pagas: newPagas } as any)
      .eq("id", leadId);
    if (error) {
      toast.error("Erro ao registrar parcela");
      return;
    }
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, parcelas_pagas: newPagas } : l))
    );
    if (detailLead?.id === leadId) {
      setDetailLead({ ...detailLead, parcelas_pagas: newPagas });
    }
    toast.success(`Parcela ${newPagas} de ${lead.qtd_parcelas} registrada`);
  };

  const handleDownloadDossie = async (leadId: string, leadName: string) => {
    try {
      // List files in dossies folder for this lead
      const { data: files } = await supabase.storage
        .from("propostas")
        .list(`dossies/${leadId}`);

      const dossieFile = files?.find(
        (f) => f.name.startsWith("dossie-") && f.name.endsWith(".txt")
      );
      if (!dossieFile) {
        toast.error("Dossiê não encontrado. Tente gerar novamente.");
        return;
      }

      const { data, error } = await supabase.storage
        .from("propostas")
        .createSignedUrl(`dossies/${leadId}/${dossieFile.name}`, 3600);
      if (error || !data?.signedUrl) {
        toast.error("Erro ao gerar link do dossiê");
        return;
      }

      const response = await fetch(data.signedUrl);
      if (!response.ok) throw new Error("Erro ao baixar");
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = `dossie-${leadName}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(blobUrl);
    } catch (err: any) {
      toast.error("Erro ao baixar dossiê: " + (err.message || ""));
    }
  };

  const openSignedUrl = async (storagePath: string, fileName?: string) => {
    try {
      // URL pública (link da proposta etc.) — abre direto em nova aba
      if (storagePath.startsWith("http")) {
        window.open(storagePath, "_blank", "noopener");
        return;
      }
      // Caminho de storage — assina e baixa
      const { data, error } = await supabase.storage
        .from("propostas")
        .createSignedUrl(storagePath, 3600);
      if (error || !data?.signedUrl) {
        toast.error("Erro ao gerar link do documento");
        return;
      }
      const response = await fetch(data.signedUrl);
      if (!response.ok) throw new Error("Erro ao baixar documento");
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = fileName || storagePath.split("/").pop() || "documento.pdf";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(blobUrl);
    } catch (err: any) {
      console.error("Download error:", err);
      toast.error("Erro ao baixar documento: " + err.message);
    }
  };

  const openLeadDetail = useCallback((lead: any) => {
    const requestId = ++detailLoadRunRef.current;
    setDetailLead(lead);
    setEditingNumProposta(lead.numero_proposta || "");
    setIsEditingCard(false);
    setEditFormData(leadToEditFormData(lead));
    setFinancialInfoExpanded(!isFinanceiroZerado(lead));
    setDetailOpen(true);
    // Buscar detalhes completos do card (garantia de dados frescos) para painéis não-custom.
    if (!isCustomCrmPanel && lead?.id) {
      supabase
        .from("leads")
        .select("*")
        .eq("id", lead.id)
        .single()
        .then(({ data, error }) => {
          if (requestId !== detailLoadRunRef.current || error || !data) return;
          setLeads((prev) => prev.map((l) => (l.id === lead.id ? { ...l, ...data } : l)));
          setDetailLead((prev: any) => (prev && prev.id === lead.id ? { ...prev, ...data } : prev));
        });
    }
  }, [isCustomCrmPanel]);


  const startEditCard = useCallback((lead: any) => {
    if (!canEditLead) {
      toast.error("Sem permissão para editar");
      return;
    }
    setDetailLead(lead);
    setEditFormData(leadToEditFormData(lead));
    setFinancialInfoExpanded(!isFinanceiroZerado(lead));
    setIsEditingCard(true);
    setDetailOpen(true);
  }, [canEditLead]);

  const cancelEditCard = () => {
    if (!detailLead) return;
    setEditFormData(leadToEditFormData(detailLead));
    setIsEditingCard(false);
  };

  const saveEditedCard = async () => {
    if (!detailLead) return;
    if (!canEditLead) {
      toast.error("Sem permissão para editar");
      return;
    }
    const nome = editFormData.nome_fantasia.trim();
    if (!nome) {
      toast.error("Título é obrigatório");
      return;
    }
    const valorCampanhas = editFormData.valor_campanhas.trim() === "" ? null : Number(editFormData.valor_campanhas);
    if (valorCampanhas !== null && !Number.isFinite(valorCampanhas)) {
      toast.error("Valor médio de campanhas inválido");
      return;
    }
    setSavingCard(true);
    const quantidadeLojas = editFormData.quantidade_lojas.trim() ? Number(editFormData.quantidade_lojas) : null;
    const numeroFuncionarios = editFormData.numero_funcionarios.trim() ? Number(editFormData.numero_funcionarios) : null;
    if (!isCustomCrmPanel && quantidadeLojas !== null && (!Number.isInteger(quantidadeLojas) || quantidadeLojas < 0)) {
      toast.error("Quantidade de lojas inválida");
      setSavingCard(false);
      return;
    }
    if (!isCustomCrmPanel && numeroFuncionarios !== null && (!Number.isInteger(numeroFuncionarios) || numeroFuncionarios < 0)) {
      toast.error("Quantidade de funcionários inválida");
      setSavingCard(false);
      return;
    }
    const previousResponsibleUserId = detailLead.responsible_user_id || null;
    const previousResponsibleSlackUserId = (detailLead as any).responsible_slack_user_id || null;
    const nextResponsibleUserId = editFormData.responsible_user_id || null;
    const nextResponsibleSlackUserId = editFormData.responsible_slack_user_id || null;
    const responsibleChanged = nextResponsibleUserId !== previousResponsibleUserId;
    const slackChanged = nextResponsibleSlackUserId !== previousResponsibleSlackUserId;

    const payload: any = isCustomCrmPanel
      ? {
          full_name: nome,
          notes: editFormData.descricao_necessidade.trim() || null,
          city: editFormData.cidade.trim() || null,
          cnpj: editFormData.cnpj.replace(/\D/g, "") || null,
        }
      : {
          nome_fantasia: nome,
          razao_social: editFormData.razao_social.trim() || null,
          cnpj: editFormData.cnpj.trim() || null,
          descricao_necessidade: editFormData.descricao_necessidade.trim() || null,
          cidade: editFormData.cidade.trim() || null,
          quantidade_lojas: quantidadeLojas,
          erp_utilizado: editFormData.erp_utilizado.trim() || null,
          numero_funcionarios: numeroFuncionarios,
          quantidade_funcionarios: numeroFuncionarios,
          tipo_empresa: editFormData.tipo_empresa || null,
          canal_tracao: editFormData.canal_tracao.trim() || null,
          nome_responsavel: editFormData.nome_responsavel?.trim() || null,
          telefone_responsavel: editFormData.telefone_responsavel.trim() || null,
          email_responsavel: editFormData.email_responsavel.trim().toLowerCase() || null,
          ...(isAmbassadorPanel ? {} : { valor_campanhas: valorCampanhas }),
          ...(isCommercialPanel
            ? {
                mercado: editFormData.mercado || null,
                tipo_negocio: editFormData.tipo_negocio || null,
                impacto: editFormData.impacto || null,
                mrr: editFormData.mrr.trim() === "" ? null : Math.max(0, Number(editFormData.mrr) || 0),
              }
            : {}),
        };
    if (responsibleChanged) {
      payload.responsible_user_id = nextResponsibleUserId;
    }
    if (!isCustomCrmPanel && slackChanged) {
      payload.responsible_slack_user_id = nextResponsibleSlackUserId;
    }
    const tableName = isAmbassadorPanel ? "ambassador_cards" : isCustomCrmPanel ? "representative_cards" : "leads";
    const { error } = await (supabase as any).from(tableName).update(payload as any).eq("id", detailLead.id);
    setSavingCard(false);
    if (error) {
      console.error("Erro ao salvar card", error);
      toast.error(`Erro ao salvar card: ${error.message}`);
      return;
    }
    const normalizedPayload: any = isCustomCrmPanel
      ? {
          ...payload,
          nome_fantasia: (payload as any).full_name,
          descricao_necessidade: (payload as any).notes,
          cidade: (payload as any).city,
          nome_responsavel: responsibleChanged
            ? usersAll.find((u) => u.user_id === nextResponsibleUserId)?.nome || detailLead.nome_responsavel || ""
            : detailLead.nome_responsavel || "",
        }
      : payload;

    const merged = { ...detailLead, ...normalizedPayload };
    setDetailLead(merged);
    setLeads((prev) => prev.map((l) => (l.id === detailLead.id ? { ...l, ...normalizedPayload } : l)));
    setIsEditingCard(false);
    if (responsibleChanged && nextResponsibleUserId) {
      await createNotification({
        recipientUserId: nextResponsibleUserId,
        type: "card_responsible_assigned",
        title: "Você foi definido como responsável",
        message: `Você agora é responsável pelo card ${nome}.`,
        leadId: isCustomCrmPanel ? null : detailLead.id,
        actionUrl: cardActionUrl(detailLead.id),
        metadata: { previous_responsible_user_id: previousResponsibleUserId },
        deliveryKey: `${isCustomCrmPanel ? "card" : "lead"}-${detailLead.id}-responsible-${nextResponsibleUserId}-${Date.now()}`,
      });
    }
    toast.success("Card atualizado");
  };


  const createRepresentativeCard = async () => {
    if (!canCreateLead) {
      toast.error("Sem permissão para criar card");
      return;
    }
    const fullName = newCardData.full_name.trim();
    const phone = newCardData.phone.trim();
    const email = newCardData.email.trim().toLowerCase();
    const cnpj = newCardData.cnpj.replace(/\D/g, "");
    if (!fullName) return toast.error("Nome do parceiro é obrigatório.");
    if (cnpj && cnpj.length !== 14) return toast.error("CNPJ deve conter 14 dígitos.");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast.error("Formato de e-mail inválido.");

    if (phone || email) {
      const filters = [email ? `email.eq.${email}` : null, phone ? `phone.eq.${phone}` : null]
        .filter(Boolean)
        .join(",");
      const { data: duplicate } = await (supabase as any)
        .from(isAmbassadorPanel ? "ambassador_cards" : "representative_cards")
        .select("id")
        .eq("panel_id", currentPanelId)
        .or(filters)
        .limit(1);
      if (duplicate && duplicate.length > 0) return toast.error("Já existe cadastro com este telefone ou e-mail.");
    }

    const firstStage =
      (isAmbassadorPanel
        ? pipelineStages.find((s: any) => {
            const label = String(s.label || "").toLowerCase();
            return label === "prospecção" || label === "prospeccao";
          })?.value
        : undefined) || pipelineStages[0]?.value;
    if (!firstStage) return toast.error("Não há colunas configuradas para este painel.");

    setSavingNewCard(true);
    const currentUserId = user?.id;

    if (!currentUserId) {
      setSavingNewCard(false);
      return toast.error("Usuário autenticado não identificado.");
    }

    const responsibleUserId = (newCardData as any).responsible_user_id || null;
    if (responsibleUserId && !usersAll.some((u) => u.user_id === responsibleUserId)) {
      setSavingNewCard(false);
      return toast.error("O usuário responsável selecionado não pode ser responsável por cards.");
    }

    const payload: any = {
      panel_id: currentPanelId,
      stage_id: firstStage,
      full_name: fullName,
      phone: phone || null,
      email: email || null,
      city: newCardData.city.trim() || null,
      state: newCardData.state.trim() || null,
      region: newCardData.region.trim() || null,
      cnpj: cnpj || null,
      notes: newCardData.notes.trim() || null,
      source: "Cadastro manual",
      responsible_user_id: responsibleUserId,
      created_by_user_id: currentUserId,
    };
    const { data, error } = await (supabase as any).from(isAmbassadorPanel ? "ambassador_cards" : "representative_cards").insert(payload).select("*").single();
    setSavingNewCard(false);
    if (error) return toast.error("Erro ao salvar cadastro: " + error.message);
    if (data && isCrossClientPanel) {
      await logCardEvent(data.id, "card_created", { nome: fullName, cnpj: cnpj || null }, null, firstStage);
    }
    toast.success("Cadastro salvo com sucesso.");
    setNewCardOpen(false);
    setNewCardData({ full_name: "", phone: "", email: "", cnpj: "", city: "", state: "", region: "", notes: "" });
    if (data) {
      const normalizedCard = {
        ...data,
        nome_fantasia: data.full_name,
        nome_responsavel: data.full_name,
        telefone_responsavel: data.phone,
        email_responsavel: data.email,
        cidade: data.city,
        descricao_necessidade: data.notes,
        data_cadastro: data.created_at,
      };
      setLeads((prev) => [normalizedCard, ...prev]);
    } else {
      loadData();
    }
  };

  const normalizeCrossClientCard = (data: any) => ({
    ...data,
    nome_fantasia: data.full_name,
    nome_responsavel: data.full_name,
    telefone_responsavel: data.phone,
    email_responsavel: data.email,
    cidade: data.city,
    descricao_necessidade: data.notes,
    data_cadastro: data.created_at,
  });

  const handleClienteSaved = (data: any) => {
    if (!data) {
      loadData();
      return;
    }
    const normalized = normalizeCrossClientCard(data);
    setLeads((prev) => (prev.some((l) => l.id === normalized.id)
      ? prev.map((l) => (l.id === normalized.id ? { ...l, ...normalized } : l))
      : [normalized, ...prev]));
    setDetailLead((prev: any) => (prev && prev.id === normalized.id ? { ...prev, ...normalized } : prev));
  };

  const updateRepresentativeCard = useCallback(async (id: string, payload: Record<string, any>) =>

    (supabase as any).from(isAmbassadorPanel ? "ambassador_cards" : "representative_cards").update(payload).eq("id", id), [isAmbassadorPanel]);

  const moveRepresentativeCard = useCallback(async (id: string, stageId: string) =>
    updateRepresentativeCard(id, { stage_id: stageId }), [updateRepresentativeCard]);

  const filterEmpresaLower = useMemo(() => deferredFilterEmpresa.trim().toLowerCase(), [deferredFilterEmpresa]);
  const filterStartDate = useMemo(() => (filterDataInicio ? new Date(filterDataInicio) : null), [filterDataInicio]);
  const filterEndDate = useMemo(() => {
    if (!filterDataFim) return null;
    const fim = new Date(filterDataFim);
    fim.setHours(23, 59, 59);
    return fim;
  }, [filterDataFim]);

  const filteredExceptStatus = useMemo(() => leads.filter((l) => {
    if (currentPanelId !== "sucesso" && filterConsultor !== "all" && l.parceiro_id !== filterConsultor) return false;
    if (currentPanelId === "sucesso" && filterCs !== "all" && (l.consultor || "") !== filterCs) return false;
    if (isCustomCrmPanel && filterEmpresaLower && !matchesCrmSearch(l, filterEmpresaLower)) return false;
    if (!isCommercialPanel && !isCustomCrmPanel && filterEmpresaLower && !((l.full_name || l.nome_fantasia) || "").toLowerCase().includes(filterEmpresaLower)) return false;
    if (isCustomCrmPanel && filterResponsibleUser !== "all" && l.responsible_user_id !== filterResponsibleUser) return false;
    if (currentPanelId === "sucesso" && filterCampaignStatus !== "all" && (l.campaign_status_current || "SEM_STATUS") !== filterCampaignStatus) return false;
    if ((currentPanelId === "sucesso" || currentPanelId === "campanhas") && filterImpactLevel !== "all" && normalizeImpact(l.impact_level) !== filterImpactLevel) return false;
    if ((currentPanelId === "sucesso" || currentPanelId === "campanhas") && filterHealthStatus !== "all" && normalizeHealthStatus(l.health_status) !== filterHealthStatus) return false;
    if (filterStartDate) {
      const d = new Date(l.data_cadastro);
      if (d < filterStartDate) return false;
    }
    if (filterEndDate) {
      const d = new Date(l.data_cadastro);
      if (d > filterEndDate) return false;
    }
    return true;
  }), [
    leads,
    currentPanelId,
    filterConsultor,
    filterCs,
    filterEmpresaLower,
    isCustomCrmPanel,
    isCommercialPanel,
    filterResponsibleUser,
    filterCampaignStatus,
    filterImpactLevel,
    filterHealthStatus,
    filterStartDate,
    filterEndDate,
  ]);

  const visibleStages = useMemo(
    () => (filterStages.length === 0 ? pipelineStages : pipelineStages.filter((s) => filterStages.includes(s.value))),
    [pipelineStages, filterStages],
  );

  const filtered = useMemo(() => {
    let list = filteredExceptStatus;
    if (filterStatus !== "all") list = list.filter((l) => (l.status_lead || l.status) === filterStatus);
    if (filterStages.length > 0) {
      const allowed = new Set(filterStages);
      const lost = pipelineStages.find((st) => isLostStageLabel(st.label));
      list = list.filter((l) => {
        let s = l.stage_id || l.status_lead || l.status || "novo_lead";
        if (s === "lead_perdido" && lost) s = lost.value;
        return allowed.has(s);
      });
    }
    return list;
  }, [filteredExceptStatus, filterStatus, filterStages, pipelineStages]);

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    pipelineStages.forEach((s) => { counts[s.value] = 0; });
    filteredExceptStatus.forEach((l) => {
      let s = l.stage_id || l.status_lead || l.status || "novo_lead";
      if (s === "lead_perdido" && counts[s] === undefined) {
        const lost = pipelineStages.find((st) => isLostStageLabel(st.label));
        if (lost) s = lost.value;
      }
      if (counts[s] !== undefined) counts[s]++;
    });
    return counts;
  }, [filteredExceptStatus, pipelineStages]);

  const handleKanbanCloneCard = useCallback((lead: any) => {
    openCloneDialog(lead);
  }, [openCloneDialog]);

  const handleKanbanEditCard = useCallback((lead: any) => {
    startEditCard(lead);
  }, [startEditCard]);

  const handleKanbanDeleteCard = useCallback((lead: any) => {
    handleDelete(lead.id, lead.nome_fantasia);
  }, [handleDelete]);

  const handleKanbanMoveLead = useCallback((id: string, newStage: string) => {
    if (!canMovePipeline) {
      toast.error("Sem permissão para mover pipeline");
      return;
    }
    const lead = leads.find((l) => l.id === id);
    if (!lead) return;
    if (isCustomCrmPanel) {
      // Painel Onb Clientes Cross: movimentação manual usa os mesmos gates da automação.
      if (isCrossClientPanel) {
        const from = lead.stage_id;
        const codeInfo = describeMonneraCode(lead.codigo_monnera);
        if (
          from === CROSS_STAGE_CRIACAO_PAINEL &&
          newStage === CROSS_STAGE_MATERIAL_ONBOARDING &&
          codeInfo.state !== "valido"
        ) {
          toast.error("Ainda falta o código Monnera para avançarmos. Insira o código Monnera e seguiremos com as próximas etapas.");
          return;
        }
      }
      moveRepresentativeCard(id, newStage).then(({ error }: any) => {
        if (error) return toast.error("Erro ao mover card: " + error.message);
        setLeads((prev) => prev.map((p) => (p.id === id ? { ...p, stage_id: newStage } : p)));
        toast.success("Card movido com sucesso");
        if (isCrossClientPanel && newStage === CROSS_STAGE_MATERIAL_ONBOARDING) {
          void supabase.functions.invoke("cross-onboarding-advance", {
            body: { card_id: id, dry_run: false, origin: "manual_move" },
          });
        }
      });
      return;
    }

    // Painel comercial: atualizar contagens por etapa localmente (sem recarregar).
    if (isCommercialPanel) {
      const from = lead.status_lead || lead.status;
      if (from && from !== newStage) {
        setStageTotals((prev) => ({
          ...prev,
          [from]: Math.max(0, (prev[from] ?? 1) - 1),
          [newStage]: (prev[newStage] ?? 0) + 1,
        }));
      }
    }
    handleStatusChange(id, lead.nome_fantasia, newStage);
  }, [canMovePipeline, leads, isCustomCrmPanel, isCrossClientPanel, isCommercialPanel, moveRepresentativeCard, handleStatusChange]);


  const isConvertedOrBeyond = (status: string) =>
    ["lead_convertido", "contrato_enviado", "contrato_assinado"].includes(status);

  const fmt = formatCurrencyBRL;

  const StatusSelect = ({ lead }: { lead: any }) => {
    const rawStatus = isCustomCrmPanel
      ? (lead.stage_id ?? "")
      : (lead.status_lead || lead.status || "novo_lead");
    const currentStatus = isCustomCrmPanel && !pipelineStages.some((s) => s.value === rawStatus) ? "" : rawStatus;
    const hasProposta = !!lead.proposta_url;

    return (
      <div className="flex items-center gap-1">
        <Select
          value={currentStatus}
          onValueChange={(val) => {
            if (val === currentStatus) return;
            if (isCustomCrmPanel) handleKanbanMoveLead(lead.id, val);
            else handleStatusChange(lead.id, lead.nome_fantasia, val);
          }}
          disabled={!canMovePipeline}
        >
          <SelectTrigger className="h-8 w-[180px] text-xs">
            <SelectValue placeholder="Sem etapa" />
          </SelectTrigger>
          <SelectContent>
            {pipelineStages.map((s) => (
              <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {hasProposta && (
          <>
            <button
              onClick={() => openSignedUrl(lead.proposta_url)}
              className="p-1 hover:bg-primary/10 rounded"
              title="Ver proposta"
            >
              <FileText className="h-4 w-4 text-primary" />
            </button>
            <button
              onClick={() => handleReplaceProposta(lead.id, lead.nome_fantasia)}
              className="p-1 hover:bg-amber-500/10 rounded"
              title="Substituir proposta"
            >
              <RefreshCw className="h-4 w-4 text-amber-500" />
            </button>
          </>
        )}
      </div>
    );
  };

  // Meeting info component for cards
  const MeetingInfo = ({ lead }: { lead: any }) => {
    const reuniao = reunioesMap[lead.id];
    if (!reuniao) return null;
    const meetLink = reuniao.google_meet_link || reuniao.link_reuniao;

    return (
      <div className="text-xs space-y-0.5 pt-1 border-t border-border/50">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3 text-muted-foreground" />
            {new Date(reuniao.data_reuniao + "T00:00:00").toLocaleDateString("pt-BR")}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3 text-muted-foreground" />
            {reuniao.horario_reuniao?.slice(0, 5)}
          </span>
        </div>
        {meetLink && (
          <a href={meetLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-primary hover:underline">
            <Video className="h-3 w-3" /> Abrir reunião
          </a>
        )}
      </div>
    );
  };

  // Financial info component for cards
  const FinancialInfo = ({ lead }: { lead: any }) => {
    if (!lead.valor_mensalidade || lead.valor_mensalidade <= 0) return null;
    const comissaoMensal = (lead.valor_mensalidade || 0) * (lead.percentual_consultor || 0);
    const parcelas = lead.qtd_parcelas || 0;
    const pagas = lead.parcelas_pagas || 0;
    const valorTotal = comissaoMensal * parcelas;
    const progressPercent = parcelas > 0 ? (pagas / parcelas) * 100 : 0;
    const statusFinanceiro = pagas >= parcelas && parcelas > 0 ? "Quitado" : "Em andamento";

    return (
      <div className="text-xs space-y-1.5 pt-1 border-t border-border/50">
        <div className="grid grid-cols-2 gap-1">
          <span className="flex items-center gap-1">
            <DollarSign className="h-3 w-3 text-muted-foreground" />
            {fmt(comissaoMensal)}/mês
          </span>
          <span className="flex items-center gap-1">
            <Package className="h-3 w-3 text-muted-foreground" />
            {parcelas} parcelas
          </span>
          <span className="flex items-center gap-1">
            <BarChart3 className="h-3 w-3 text-muted-foreground" />
            {fmt(valorTotal)}
          </span>
          <span className="flex items-center gap-1">
            <User className="h-3 w-3 text-muted-foreground" />
            {parceiros[lead.parceiro_id] || '-'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Progress value={progressPercent} className="h-2 flex-1" />
          <span className="text-[10px] text-muted-foreground whitespace-nowrap">{pagas} de {parcelas}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className={`text-[10px] font-medium ${statusFinanceiro === "Quitado" ? "text-emerald-600" : "text-amber-600"}`}>
            {statusFinanceiro}
          </span>
          {pagas < parcelas && parcelas > 0 && (
            <Button size="sm" variant="outline" className="h-6 text-[10px] px-2" onClick={() => handleRegistrarParcela(lead.id)}>
              + Parcela
            </Button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <h1 className="text-xl sm:text-2xl font-display font-bold">{painelTitle}</h1>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="hidden lg:inline-flex rounded-md border border-border overflow-hidden text-xs">
            <button
              type="button"
              onClick={() => setView("kanban")}
              className={`px-3 py-1.5 transition-colors ${view === "kanban" ? "bg-primary text-primary-foreground" : "bg-card hover:bg-secondary"}`}
            >Kanban</button>
            <button
              type="button"
              onClick={() => setView("lista")}
              className={`px-3 py-1.5 transition-colors ${view === "lista" ? "bg-primary text-primary-foreground" : "bg-card hover:bg-secondary"}`}
            >Lista</button>
          </div>
          {currentPanelId !== "sucesso" && canCreateLead && (
            <>
              <LeadExportButton
                leads={filtered}
                parceiros={parceiros}
                customCrmMode={isCustomCrmPanel}
                users={Object.fromEntries(allActiveUsers.map((u) => [u.user_id, u.nome]))}
              />
              {isCommercialPanel && canCreateLead && (
                <ProspectsImportDialog parceiros={parceirosAll} vendedores={usersAll} onImported={() => void loadData()} />
              )}
              {!isAmbassadorPanel && !isCommercialPanel && canCreateLead && (
                <LeadImportDialog
                  parceiros={parceirosAll}
                  onImported={loadData}
                  customCrmMode={isCustomCrmPanel}
                  users={usersAll}
                  panelId={currentPanelId}
                  firstStageId={pipelineStages[0]?.value}
                />
              )}
            </>
          )}
          {isCrossClientPanel && isAdmin && (
            <>
              <Button variant="outline" onClick={() => navigate("/admin/triagem-gmail")}>
                Triagem Gmail
              </Button>
              <Button variant="outline" onClick={() => navigate("/admin/importar-whatsapp")}>
                Importar WhatsApp
              </Button>
            </>
          )}

          {isCommercialPanel && canCreateLead && (
            <Button onClick={() => setCommercialNewOpen(true)} className="bg-primary text-primary-foreground hover:bg-primary/90">
              + Card
            </Button>
          )}

          {isCustomCrmPanel && canCreateLead && (
            <Button
              onClick={() => {
                if (isCrossClientPanel) {
                  setClienteDialogCard(null);
                  setClienteDialogOpen(true);
                } else {
                  setNewCardOpen(true);
                }
              }}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {isCrossClientPanel ? "+ Add Cliente" : "+ Card"}
            </Button>
          )}

          {currentPanelId === "sucesso" && (
            <Button
              onClick={handleSyncDriveClients}
              disabled={syncingDrive}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {syncingDrive ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <RefreshCw className="h-4 w-4 mr-2" />}
              Atualizar
            </Button>
          )}
        </div>
      </div>

      {/* Status cards (retirados no Painel Comercial) */}
      <div className={`${isCommercialPanel ? "!hidden" : ""} flex gap-2 sm:gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-4 lg:grid-cols-7 sm:overflow-visible`}>
        {pipelineStages.map((s) => (
          <div
            key={s.value}
            className={`stat-card !p-3 sm:!p-4 cursor-pointer transition-all min-w-[120px] sm:min-w-0 shrink-0 sm:shrink ${filterStatus === s.value ? "ring-2 ring-primary" : ""}`}
            onClick={() => setFilterStatus(filterStatus === s.value ? "all" : s.value)}
          >
            <div className="text-center">
              <p className="text-[10px] sm:text-xs text-muted-foreground leading-tight">{s.label}</p>
              <p className="text-xl sm:text-2xl font-display font-bold">{statusCounts[s.value] || 0}</p>
            </div>
          </div>
        ))}
      </div>

      {isCommercialPanel && (
        <div className="flex flex-col gap-1">
          <label htmlFor="commercial-card-search" className="text-[11px] font-medium text-muted-foreground">Pesquisar cards</label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              id="commercial-card-search"
              type="search"
              className="h-11 pl-9 pr-28 text-sm [&::-webkit-search-cancel-button]:hidden"
              placeholder="Pesquisar por empresa, razão social, CNPJ, contato, telefone ou e-mail..."
              value={filterEmpresa}
              onChange={(e) => setFilterEmpresa(e.target.value)}
            />
            <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-2">
              {(searchingEmpresa || commercialLoading) && filterEmpresa.trim().length >= 2 && (
                <span className="text-[11px] text-muted-foreground" role="status">Buscando…</span>
              )}
              {filterEmpresa && (
                <button
                  type="button"
                  onClick={() => setFilterEmpresa("")}
                  aria-label="Limpar pesquisa"
                  className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
          {filterEmpresa.trim().length === 1 && (
            <p className="text-[11px] text-muted-foreground">Digite pelo menos 2 caracteres para pesquisar.</p>
          )}
        </div>
      )}

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2 sm:gap-3 items-end">
        {isCommercialPanel && (
          <>
            <FilterField label="Período" className="lg:col-span-2">
              <div className="flex gap-1">
                <Input type="date" aria-label="Período de" value={periodFrom} onChange={(e) => setPeriodFrom(e.target.value)} />
                <Input type="date" aria-label="Período até" value={periodTo} onChange={(e) => setPeriodTo(e.target.value)} />
              </div>
            </FilterField>
            <FilterField label="Data considerada">
              <Select value={periodMode} onValueChange={(v) => setPeriodMode(v as "entrada" | "saida")}>
                <SelectTrigger aria-label="Entrada ou saída"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="entrada">Entrada na coluna</SelectItem>
                  <SelectItem value="saida">Saída da coluna</SelectItem>
                </SelectContent>
              </Select>
            </FilterField>
          </>
        )}
        {!isCommercialPanel && (
        <FilterField label={isCustomCrmPanel ? "Nome" : "Empresa"}>
          <div className="relative">
            <Input placeholder={isCustomCrmPanel ? "Buscar por nome, CNPJ, contratante, responsável ou telefone..." : "Filtrar por empresa..."} value={filterEmpresa} onChange={(e) => setFilterEmpresa(e.target.value)} />
          </div>
        </FilterField>
        )}
        <FilterField label="Colunas">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-full justify-between font-normal" aria-label="Filtrar colunas">
                <span className="truncate">
                  {filterStages.length === 0
                    ? "Todas as colunas"
                    : filterStages.length === 1
                      ? pipelineStages.find((s) => s.value === filterStages[0])?.label ?? "1 coluna"
                      : `${filterStages.length} colunas`}
                </span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-64 p-2" align="start">
              <div className="max-h-72 space-y-1 overflow-y-auto">
                {pipelineStages.map((s) => {
                  const checked = filterStages.includes(s.value);
                  return (
                    <label key={s.value} className="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-sm hover:bg-muted">
                      <Checkbox
                        checked={checked}
                        onCheckedChange={(v) =>
                          setFilterStages((prev) => (v ? [...prev, s.value] : prev.filter((x) => x !== s.value)))
                        }
                      />
                      {s.label}
                    </label>
                  );
                })}
              </div>
              {filterStages.length > 0 && (
                <Button variant="ghost" size="sm" className="mt-2 w-full" onClick={() => setFilterStages([])}>
                  Mostrar todas as colunas
                </Button>
              )}
            </PopoverContent>
          </Popover>
        </FilterField>
        {currentPanelId === "sucesso" ? (
          <FilterField label="CS">
          <Select value={filterCs} onValueChange={setFilterCs}>
            <SelectTrigger><SelectValue placeholder="CS" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos CS</SelectItem>
              {Array.from(new Set(leads.map((l) => (l.consultor || "").trim()).filter(Boolean)))
                .sort((a, b) => a.localeCompare(b, "pt-BR"))
                .map((cs) => (
                  <SelectItem key={cs} value={cs}>{cs}</SelectItem>
                ))}
            </SelectContent>
          </Select>
          </FilterField>
        ) : isCustomCrmPanel ? (
          <FilterField label="Responsável">
          <Select value={filterResponsibleUser} onValueChange={setFilterResponsibleUser}>
            <SelectTrigger><SelectValue placeholder="Responsável" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos responsáveis</SelectItem>
              {usersAll.map((u) => (
                <SelectItem key={u.user_id} value={u.user_id}>{u.nome}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          </FilterField>
        ) : (
          <FilterField label="Embaixador Monnera">
          <Select value={filterConsultor} onValueChange={setFilterConsultor}>
            <SelectTrigger><SelectValue placeholder="Embaixador Monnera" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos Embaixadores Monnera</SelectItem>
              {parceirosAll.map((p) => (
                <SelectItem key={p.id} value={p.id}>{p.nome}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          </FilterField>
        )}
        {isCommercialPanel && (
          <>
            <FilterField label="Canal">
              <Select value={filterCanal} onValueChange={setFilterCanal}>
                <SelectTrigger aria-label="Canal"><SelectValue placeholder="Canal" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os canais</SelectItem>
                  {CANAL_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.value === "parceiros" ? "Embaixadores Monnera" : o.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </FilterField>
            <FilterField label="Vendedor Responsável">
            <Select value={filterResponsibleUser} onValueChange={setFilterResponsibleUser}>
              <SelectTrigger aria-label="Vendedor Responsável"><SelectValue placeholder="Vendedor Responsável" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos vendedores</SelectItem>
                {usersAll.map((u) => <SelectItem key={u.user_id} value={u.user_id}>{u.nome}</SelectItem>)}
              </SelectContent>
            </Select>
            </FilterField>
            <FilterField label="Mercado">
            <Select value={filterMercado} onValueChange={setFilterMercado}>
              <SelectTrigger aria-label="Mercado"><SelectValue placeholder="Mercado" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos mercados</SelectItem>
                {MERCADO_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
              </SelectContent>
            </Select>
            </FilterField>
            <FilterField label="Tipo">
            <Select value={filterTipoNegocio} onValueChange={setFilterTipoNegocio}>
              <SelectTrigger aria-label="Tipo"><SelectValue placeholder="Tipo" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos tipos</SelectItem>
                {TIPO_NEGOCIO_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
              </SelectContent>
            </Select>
            </FilterField>
            <FilterField label="Impacto">
            <Select value={filterImpacto} onValueChange={setFilterImpacto}>
              <SelectTrigger aria-label="Impacto"><SelectValue placeholder="Impacto" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos impactos</SelectItem>
                {IMPACTO_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
              </SelectContent>
            </Select>
            </FilterField>
            <FilterField label="Temperatura">
            <Select value={filterTemperatura} onValueChange={setFilterTemperatura}>
              <SelectTrigger aria-label="Temperatura"><SelectValue placeholder="Temperatura" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas temperaturas</SelectItem>
                {TEMPERATURA_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
              </SelectContent>
            </Select>
            </FilterField>
          </>
        )}
        {currentPanelId === "sucesso" && (
          <FilterField label="Status da campanha">
          <Select value={filterCampaignStatus} onValueChange={setFilterCampaignStatus}>
            <SelectTrigger><SelectValue placeholder="Status Campanha" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Status Campanha (Todos)</SelectItem>
              {Array.from(new Set(leads.map((l) => l.campaign_status_current || "SEM_STATUS"))).map((status) => (
                <SelectItem key={status} value={status}>{status === "SEM_STATUS" ? "Sem status" : status}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          </FilterField>
        )}
        {(currentPanelId === "sucesso" || currentPanelId === "campanhas") && (
          <FilterField label="Impacto">
          <Select value={filterImpactLevel} onValueChange={setFilterImpactLevel}>
            <SelectTrigger><SelectValue placeholder="Impacto" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Impacto (Todos)</SelectItem>
              {IMPACT_ORDER.filter((k) => leads.some((l) => normalizeImpact(l.impact_level) === k)).map((k) => {
                const c = impactColor(k);
                return (
                  <SelectItem key={k} value={k}>
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-block size-2 rounded-full" style={{ backgroundColor: c.hex }} />
                      {c.label}
                    </span>
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
          </FilterField>
        )}
        {(currentPanelId === "sucesso" || currentPanelId === "campanhas") && (
          <FilterField label="Status do cliente">
          <Select value={filterHealthStatus} onValueChange={setFilterHealthStatus}>
            <SelectTrigger><SelectValue placeholder="Status Cliente" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Status Cliente (Todos)</SelectItem>
              {HEALTH_STATUS_ORDER.filter((k) => leads.some((l) => normalizeHealthStatus(l.health_status) === k)).map((k) => {
                const c = healthStatusColor(k);
                return (
                  <SelectItem key={k} value={k}>
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-block size-2 rounded-full" style={{ backgroundColor: c.hex }} />
                      {c.label}
                    </span>
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
          </FilterField>
        )}
      </div>

      {/* Mobile card view */}
      <div className="space-y-3 lg:hidden">
        {filtered.map((l) => (
          <Card key={l.id} className="border-border">
            <CardContent className="p-3 sm:p-4 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 cursor-pointer" onClick={() => openLeadDetail(l)}>
                  <p className="font-medium text-sm truncate">{l.nome_fantasia}</p>
                  <p className="text-xs text-muted-foreground">{l.cidade}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {new Date(l.data_cadastro).toLocaleDateString("pt-BR")}
                  </span>
                  <button onClick={() => openLeadDetail(l)} className="p-1 hover:bg-primary/10 rounded">
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  </button>
                  {canDeleteLead && (
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(l.id, l.nome_fantasia)} className="text-destructive hover:text-destructive h-8 w-8">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                  {!isAmbassadorPanel && canCloneCard && (
                    <Button variant="ghost" size="icon" onClick={() => openCloneDialog(l)} title="Clonar card" className="h-8 w-8">
                      <Copy className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
              {!isCustomCrmPanel && (
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-[10px] shrink-0">
                    {parceiros[l.parceiro_id] || '-'}
                  </span>
                </div>
              )}
              <div className="grid grid-cols-2 gap-1 text-xs">
                <div>
                  <span className="text-muted-foreground">Responsável: </span>
                  <span>{l.nome_responsavel}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Tel: </span>
                  <span>{l.telefone_responsavel}</span>
                </div>
              </div>
              <DaysInStage dataEntrada={stageMap[l.id]} />
              {!isCustomCrmPanel && <MeetingInfo lead={l} />}
              <div>
                <Select
                  value={l.status_lead || l.status || "novo_lead"}
                  onValueChange={(val) => handleStatusChange(l.id, l.nome_fantasia, val)}
                  disabled={!canMovePipeline}
                >
                  <SelectTrigger className="h-8 w-full text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {pipelineStages.map((s) => (
                      <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {/* Conversion link button */}
              {!isCustomCrmPanel && isConvertedOrBeyond(l.status_lead) && l.completion_token && !l.dados_completos && (
                <Button size="sm" variant="outline" className="w-full h-7 text-xs" onClick={() => {
                  const link = `${window.location.origin}/completar-cadastro/${l.completion_token}`;
                  navigator.clipboard.writeText(link);
                  toast.success("Link copiado!");
                }}>
                  <Copy className="mr-1 h-3 w-3" /> Copiar link de cadastro
                </Button>
              )}
              {!isCustomCrmPanel && <FinancialInfo lead={l} />}
              {/* Document buttons */}
              {!isCustomCrmPanel && (l.proposta_url || l.contrato_url) && (
                <div className="flex items-center gap-2 pt-1">
                  {l.proposta_url && (
                    <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => openSignedUrl(l.proposta_url, `proposta-${l.nome_fantasia}.pdf`)}>
                      <FileText className="mr-1 h-3 w-3" /> Proposta
                    </Button>
                  )}
                  {l.contrato_url && (
                    <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => openSignedUrl(l.contrato_url, `contrato-${l.nome_fantasia}.docx`)}>
                      <Download className="mr-1 h-3 w-3" /> Contrato
                    </Button>
                  )}
                </div>
              )}
              {/* Dossie button */}
              {!isCustomCrmPanel && l.status_lead === "contrato_assinado" && (
                <Button size="sm" variant="outline" className="w-full h-7 text-xs" onClick={() => handleDownloadDossie(l.id, l.nome_fantasia)}>
                  <BookOpen className="mr-1 h-3 w-3" /> Baixar dossiê completo
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
        {filtered.length === 0 && (
          <p className="text-center py-8 text-muted-foreground text-sm">Nenhum lead encontrado.</p>
        )}
      </div>

      {/* Desktop Kanban */}
      {view === "kanban" && (
        <div className="hidden min-h-0 lg:block">
          <PipelineKanban
            leads={filtered}
            stages={visibleStages}
            parceirosMap={parceiros}
            showCampaignStatus={currentPanelId === "sucesso"}
            showCsInsteadOfPartner={currentPanelId === "sucesso"}
            stageEntryMap={stageMap}
            commercialMode={["comercial", "comerc"].includes(currentPanelId)}
            canCloneCard={!isAmbassadorPanel && canCloneCard}
            canEditCard={canEditLead}
            canDeleteCard={canDeleteLead}
            onCloneCard={handleKanbanCloneCard}
            onEditCard={handleKanbanEditCard}
            onDeleteCard={handleKanbanDeleteCard}
            onAssignResponsible={handleKanbanEditCard}
            onEditProposal={(lead) => handleReplaceProposta(lead.id, lead.nome_fantasia)}
            onMoveLead={handleKanbanMoveLead}
            onOpenLead={openLeadDetail}
            canEditStageMessages={canEditLead || isAdmin}
            onUpdateStageFollowupMessage={updateStageFollowupMessage}
            stageTotals={isCommercialPanel ? stageTotals : undefined}
            stageMrrTotals={isCommercialPanel ? stageMrrTotals : undefined}
            stagePremiacaoTotals={isCommercialPanel ? stagePremiacaoTotals : undefined}
            stageLoadingMore={isCommercialPanel ? stageLoadingMore : undefined}
            onLoadMoreStage={isCommercialPanel ? loadMoreCommercialStage : undefined}

          />
        </div>
      )}

      {/* Desktop table */}
      {view === "lista" && (
        <Card className="border-border hidden lg:block">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">Data</th>
                    {!isCustomCrmPanel && <th className="text-left py-3 px-4 text-muted-foreground font-medium">Embaixador Monnera</th>}
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">{isCustomCrmPanel ? "Nome" : "Empresa"}</th>
                    {isCustomCrmPanel && <th className="text-left py-3 px-4 text-muted-foreground font-medium">CNPJ</th>}
                    {isCustomCrmPanel && <th className="text-left py-3 px-4 text-muted-foreground font-medium">Código Monnera</th>}
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">Cidade</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">Responsável</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">Telefone</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">Pipeline</th>
                    {!isCustomCrmPanel && <th className="text-left py-3 px-4 text-muted-foreground font-medium">Docs</th>}
                    {(!isAmbassadorPanel && (canCloneCard || canDeleteLead)) && <th className="text-left py-3 px-4 text-muted-foreground font-medium"></th>}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((l) => (
                    <tr key={l.id} className="border-b border-border/50 hover:bg-secondary/50">
                      <td className="py-3 px-4 text-muted-foreground whitespace-nowrap">{new Date(l.data_cadastro).toLocaleDateString("pt-BR")}</td>
                      {!isCustomCrmPanel && (
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 rounded bg-primary/10 text-primary text-xs">{parceiros[l.parceiro_id] || '-'}</span>
                        </td>
                      )}
                      <td className="py-3 px-4">
                        <button onClick={() => openLeadDetail(l)} className="hover:text-primary transition-colors text-left">
                          {l.nome_fantasia}
                        </button>
                      </td>
                      {isCustomCrmPanel && [formatCnpj(l.cnpj), l.codigo_monnera || ""].map((val, i) => (
                        <td key={i} className="py-3 px-4 whitespace-nowrap font-mono text-xs">
                          {val ? (
                            <button title="Copiar" className="hover:text-primary" onClick={() => { navigator.clipboard.writeText(val); toast.success("Copiado"); }}>{val}</button>
                          ) : "—"}
                        </td>
                      ))}
                      <td className="py-3 px-4">{l.cidade}</td>
                      <td className="py-3 px-4">{l.nome_responsavel}</td>
                      <td className="py-3 px-4">{l.telefone_responsavel}</td>
                      <td className="py-3 px-4">
                        <div className="space-y-1">
                          <StatusSelect lead={l} />
                          <DaysInStage dataEntrada={stageMap[l.id]} compact />
                        </div>
                      </td>
                      {!isCustomCrmPanel && (
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1">
                            {l.proposta_url && (
                              <button onClick={() => openSignedUrl(l.proposta_url, `proposta-${l.nome_fantasia}.pdf`)} className="p-1 hover:bg-primary/10 rounded" title="Download Proposta">
                                <FileText className="h-4 w-4 text-primary" />
                              </button>
                            )}
                            {l.contrato_url && (
                              <button onClick={() => openSignedUrl(l.contrato_url, `contrato-${l.nome_fantasia}.docx`)} className="p-1 hover:bg-primary/10 rounded" title="Download Contrato">
                                <Download className="h-4 w-4 text-emerald-500" />
                              </button>
                            )}
                            {l.status_lead === "contrato_assinado" && (
                              <button onClick={() => handleDownloadDossie(l.id, l.nome_fantasia)} className="p-1 hover:bg-primary/10 rounded" title="Baixar dossiê">
                                <BookOpen className="h-4 w-4 text-blue-500" />
                              </button>
                            )}
                          </div>
                        </td>
                      )}
                      {(!isAmbassadorPanel && (canCloneCard || canDeleteLead)) && (
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1">
                            {!isAmbassadorPanel && canCloneCard && (
                              <Button variant="ghost" size="icon" onClick={() => openCloneDialog(l)} title="Clonar card">
                                <Copy className="h-4 w-4" />
                              </Button>
                            )}
                            {canDeleteLead && (
                              <Button variant="ghost" size="icon" onClick={() => handleDelete(l.id, l.nome_fantasia)} className="text-destructive hover:text-destructive">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <p className="text-center py-8 text-muted-foreground">Nenhum lead encontrado.</p>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Gerador de Proposta migrou para rota /admin/gerador-proposta/:leadId */}



      {/* Lead Perdido Dialog */}
      <LeadPerdidoDialog
        open={perdidoDialogOpen}
        onOpenChange={setPerdidoDialogOpen}
        leadName={pendingPerdido?.leadName || ""}
        onConfirm={handlePerdidoConfirm}
        onCancel={() => { setPerdidoDialogOpen(false); setPendingPerdido(null); }}
      />

      <SignedContractDialog
        open={!!pendingSignedContract}
        leadName={pendingSignedContract?.leadName || ""}
        onConfirm={handleSignedContractConfirm}
        onCancel={() => setPendingSignedContract(null)}
      />

      <CampaignMoveDialog
        open={campaignMoveOpen}
        leadName={pendingCampaignMove?.leadName || ""}
        onConfirm={handleCampaignMoveConfirm}
        onCancel={() => { setCampaignMoveOpen(false); setPendingCampaignMove(null); }}
      />

      <CampanhaConcluidaDialog
        open={campanhaConcluidaOpen}
        leadName={pendingCampanhaConcluida?.leadName || ""}
        onConfirm={handleCampanhaConcluidaConfirm}
        onCancel={() => { setCampanhaConcluidaOpen(false); setPendingCampanhaConcluida(null); }}
      />


      {/* Agendar Reunião Dialog */}
      <AgendarReuniaoDialog
        open={reuniaoDialogOpen}
        onOpenChange={setReuniaoDialogOpen}
        leadId={pendingReuniao?.leadId || ""}
        leadName={pendingReuniao?.leadName || ""}
        onConfirm={handleReuniaoConfirm}
        onCancel={handleReuniaoCancel}
      />

      <Dialog open={reuniaoRealizadaOpen} onOpenChange={setReuniaoRealizadaOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Dados da reunião realizada</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">Lead: <strong>{pendingReuniaoRealizada?.leadName || "—"}</strong></p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Número de lojas *</Label>
              <Input type="number" min="1" value={reuniaoRealizadaForm.quantidade_lojas} onChange={(e) => setReuniaoRealizadaForm((p) => ({ ...p, quantidade_lojas: e.target.value }))} />
            </div>
            <div className="space-y-1.5">
              <Label>ERP *</Label>
              <Input value={reuniaoRealizadaForm.erp_utilizado} onChange={(e) => setReuniaoRealizadaForm((p) => ({ ...p, erp_utilizado: e.target.value }))} placeholder="Ex: Trier, Linx" />
            </div>
            <div className="space-y-1.5">
              <Label>Número de funcionários *</Label>
              <Input type="number" min="1" value={reuniaoRealizadaForm.numero_funcionarios} onChange={(e) => setReuniaoRealizadaForm((p) => ({ ...p, numero_funcionarios: e.target.value }))} />
            </div>
            <div className="space-y-1.5">
              <Label>Volume pago em premiação / comissão</Label>
              <Input
                inputMode="numeric"
                value={reuniaoRealizadaForm.volume_premiacao_comissao}
                onChange={(e) => setReuniaoRealizadaForm((p) => ({ ...p, volume_premiacao_comissao: e.target.value.replace(/[^\d]/g, "") }))}
                onFocus={(e) => {
                  const parsed = parseCurrencyBRL(e.target.value);
                  setReuniaoRealizadaForm((p) => ({ ...p, volume_premiacao_comissao: parsed == null ? "" : String(Math.round(parsed)) }));
                }}
                onBlur={(e) => setReuniaoRealizadaForm((p) => ({ ...p, volume_premiacao_comissao: formatCurrencyBRLInput(e.target.value) }))}
                placeholder="R$ 250.000,00"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Modelo de campanha</Label>
              <Input value={reuniaoRealizadaForm.modelo_campanha} onChange={(e) => setReuniaoRealizadaForm((p) => ({ ...p, modelo_campanha: e.target.value }))} />
            </div>
            <div className="space-y-1.5">
              <Label>Canal de tração</Label>
              <Input value={reuniaoRealizadaForm.canal_tracao} onChange={(e) => setReuniaoRealizadaForm((p) => ({ ...p, canal_tracao: e.target.value }))} />
            </div>
            <div className="space-y-1.5">
              <Label>Tipo de empresa</Label>
              <Select value={reuniaoRealizadaForm.tipo_empresa || "nao_informado"} onValueChange={(value) => setReuniaoRealizadaForm((p) => ({ ...p, tipo_empresa: value === "nao_informado" ? "" : value }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="nao_informado">Não informado</SelectItem>
                  <SelectItem value="varejo">Varejo</SelectItem>
                  <SelectItem value="distribuidor">Distribuidor</SelectItem>
                  <SelectItem value="industria">Indústria</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Ramo de atuação</Label>
              <Input value={reuniaoRealizadaForm.cargo_participante} onChange={(e) => setReuniaoRealizadaForm((p) => ({ ...p, cargo_participante: e.target.value }))} />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label>Quem participou da reunião</Label>
              <textarea
                value={reuniaoRealizadaForm.participantes_reuniao}
                onChange={(e) => setReuniaoRealizadaForm((p) => ({ ...p, participantes_reuniao: e.target.value.slice(0, 500) }))}
                className="min-h-[90px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => { setReuniaoRealizadaOpen(false); setPendingReuniaoRealizada(null); }} disabled={savingReuniaoRealizada}>Cancelar</Button>
            <Button onClick={handleReuniaoRealizadaConfirm} disabled={savingReuniaoRealizada}>
              {savingReuniaoRealizada ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Salvar e mover
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Cadastro Financeiro Dialog */}
      <CadastroFinanceiroDialog
        open={financeiroDialogOpen}
        onOpenChange={setFinanceiroDialogOpen}
        leadId={pendingFinanceiro?.leadId || ""}
        leadName={pendingFinanceiro?.leadName || ""}
        parceiroId={pendingFinanceiro?.parceiroId || ""}
        parceiros={parceirosAll}
        initialData={pendingFinanceiro?.lead ? {
          valor_setup: pendingFinanceiro.lead.valor_setup,
          valor_mensalidade: pendingFinanceiro.lead.valor_mensalidade,
          valor_campanhas: pendingFinanceiro.lead.valor_campanhas,
          qtd_parcelas: pendingFinanceiro.lead.qtd_parcelas,
          quantidade_lojas: pendingFinanceiro.lead.quantidade_lojas,
          percentual_consultor: pendingFinanceiro.lead.percentual_consultor,
          comissao_vitalicia: pendingFinanceiro.lead.comissao_vitalicia,
        } : undefined}
        onSaved={handleFinanceiroSaved}
        onCancel={handleFinanceiroCancel}
        allowSkipValidation={pendingFinanceiro?.allowSkipValidation || false}
      />

      {/* Lead Detail Dialog */}
      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="max-w-[calc(100vw-2rem)] sm:max-w-2xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display">{detailLead?.nome_fantasia}</DialogTitle>
          </DialogHeader>
          {detailLead && isCommercialPanel && (
            <CommercialCardDetail
              lead={detailLead}
              stages={pipelineStages}
              parceiroNome={parceiros[detailLead.parceiro_id] || null}
              userName={currentUserName}
              canEdit={canEditLead}
              canComment={canInsertMessage}
              canInsertFile={canInsertFile}
              vendedores={usersAll}
              onMove={canMovePipeline ? (newStatus) => handleStatusChange(detailLead.id, detailLead.nome_fantasia, newStatus) : undefined}
              onEmitProposal={() => { setDetailOpen(false); handleReplaceProposta(detailLead.id, detailLead.nome_fantasia); }}
              onSaved={(patch) => {
                mergeCommercialCards([{ id: detailLead.id, ...patch }]);
                void refreshCommercialCard(detailLead.id);
              }}
            />
          )}
          {detailLead && !isCommercialPanel && (
            <div className="space-y-6">
              {isCrossClientPanel ? (
                canEditLead && (
                  <div className="flex items-center justify-end gap-2">
                    <Button size="sm" onClick={() => {
                      setClienteDialogCard(detailLead);
                      setDetailOpen(false);
                      window.setTimeout(() => setClienteDialogOpen(true), 220);
                    }}>
                      Editar cliente
                    </Button>
                  </div>
                )
              ) : isEditingCard ? (
                <div className="flex items-center justify-end gap-2">
                  <Button size="sm" variant="outline" onClick={cancelEditCard} disabled={savingCard}>Cancelar</Button>
                  <Button size="sm" onClick={saveEditedCard} disabled={savingCard}>
                    {savingCard ? <Loader2 className="h-4 w-4 animate-spin mr-1" /> : null}
                    Salvar
                  </Button>
                </div>
              ) : canEditLead && (
                <div className="flex items-center justify-end gap-2">
                  <Button size="sm" onClick={() => startEditCard(detailLead)}>
                    Editar
                  </Button>
                </div>
              )}


              {/* Barra de abas do card */}
              <Tabs value={activeSection} onValueChange={(v) => setActiveSection(v as DetailSection)}>
                <TabsList className="w-full flex-wrap justify-start h-auto gap-1">
                  <TabsTrigger value="detalhes">Detalhes</TabsTrigger>
                  <TabsTrigger value="conversa">Conversa</TabsTrigger>
                  <TabsTrigger value="tarefas">Tarefas</TabsTrigger>
                  <TabsTrigger value="reunioes">Reuniões</TabsTrigger>
                  <TabsTrigger value="contatos">Contatos</TabsTrigger>
                  <TabsTrigger value="propostas">Propostas</TabsTrigger>
                  {isCrossClientPanel && <TabsTrigger value="historico">Histórico</TabsTrigger>}
                  {["comercial", "comerc"].includes(currentPanelId) && !!detailLead?.teste_monnera_last_diagnostic_id && (
                    <TabsTrigger value="teste_monnera">Teste Monnera</TabsTrigger>
                  )}
                </TabsList>
              </Tabs>

              {activeSection === "detalhes" && isCrossClientPanel && (
                <div className="space-y-4">
                  <CrossFlowAlert cardId={detailLead.id} />
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Nome do Parceiro</p>
                      <p className="font-medium">{detailLead.full_name || detailLead.nome_fantasia || "—"}</p>
                      {(() => {
                        const info = describeMonneraCode(detailLead.codigo_monnera);
                        const tone = info.state === "valido" ? "text-emerald-500" : info.state === "aguardando" ? "text-muted-foreground" : "text-amber-500";
                        return (
                          <>
                            <p className={`text-xs font-mono mt-0.5 ${tone}`}>Código Monnera: {info.label}</p>
                            {info.state === "valido" && (detailLead as any).codigo_monnera_origem && (
                              <p className="text-[11px] text-muted-foreground mt-0.5">
                                Origem: {(detailLead as any).codigo_monnera_origem}
                              </p>
                            )}
                          </>
                        );
                      })()}
                      <div className="mt-2">
                        <MonneraCodeManual
                          cardId={detailLead.id}
                          currentCode={detailLead.codigo_monnera}
                          isAdmin={isAdmin}
                          onApplied={(patch) => {
                            setDetailLead((prev: any) => (prev ? { ...prev, ...patch } : prev));
                            setLeads((prev: any[]) => prev.map((l) => (l.id === detailLead.id ? { ...l, ...patch } : l)));
                          }}
                        />
                      </div>
                    </div>


                    <div>
                      <p className="text-muted-foreground text-xs mb-1">CNPJ do Parceiro</p>
                      <p className="font-mono">{detailLead.cnpj || "—"}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Focal Parceiro</p>
                      <p>{detailLead.focal_name || "—"}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Contratante Monnera</p>
                      <p>{detailLead.contratante_monnera || "—"}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Telefone</p>
                      <p>{detailLead.phone || detailLead.telefone_responsavel || "—"}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">E-mail</p>
                      <p className="break-all">{detailLead.email || detailLead.email_responsavel || "—"}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Vendedor responsável</p>
                      <p>{detailLead.vendor_name || "—"}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Contato do vendedor</p>
                      <p className="break-all">
                        {[detailLead.vendor_phone, detailLead.vendor_email].filter(Boolean).join(" • ") || "—"}
                      </p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-muted-foreground text-xs mb-1">Anotações</p>
                      <p className="whitespace-pre-wrap">{detailLead.notes || detailLead.descricao_necessidade || "—"}</p>
                    </div>
                  </div>
                  <RepresentativeCardBlock
                    card={detailLead}
                    panelId={currentPanelId}
                    stageLabel={pipelineStages.find((s) => s.value === (detailLead.stage_id || detailLead.status_lead))?.label}
                    canEdit={canEditLead}
                    onChanged={(patch) => {
                      setDetailLead((prev: any) => (prev ? { ...prev, ...patch } : prev));
                      setLeads((prev: any[]) => prev.map((l) => (l.id === detailLead.id ? { ...l, ...patch } : l)));
                    }}
                  />
                  <CanvaPublicLinkSection
                    cardId={detailLead.id}
                    canEdit={canEditLead}
                    cardName={detailLead.full_name}
                    codigoMonnera={detailLead.codigo_monnera}
                    canvaPublicUrl={detailLead.canva_public_url}
                    onSaved={(url) => {
                      setDetailLead((prev: any) => (prev ? { ...prev, canva_public_url: url, canva_material_url: url } : prev));
                    }}
                  />
                  <CrossOnboardingSteps
                    cardId={detailLead.id}
                    canRun={canEditLead}
                    card={detailLead}
                    onCardMoved={(stageId) => {
                      setDetailLead((prev: any) => (prev ? { ...prev, stage_id: stageId } : prev));
                      setLeads((prev: any[]) => prev.map((l) => (l.id === detailLead.id ? { ...l, stage_id: stageId } : l)));
                    }}
                  />

                  <CardOriginTimeline cardId={detailLead.id} canEdit={canEditLead} />

                  <RepresentativeCardNotes cardId={detailLead.id} canEdit={canEditLead} />
                  <CardAttachments cardId={detailLead.id} canEdit={canEditLead} trackHistory />
                  <OnboardingEmailQaSection cardId={detailLead.id} />


                </div>
              )}

              {activeSection === "historico" && isCrossClientPanel && (
                <RepresentativeCardHistory
                  cardId={detailLead.id}
                  stageLabels={Object.fromEntries(pipelineStages.map((s) => [s.value, s.label]))}
                />
              )}

              {activeSection === "detalhes" && !isCrossClientPanel && (
                <>

              {/* Lead Data */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground text-xs mb-1">Razão Social</p>
                  {isEditingCard ? (
                    <Input value={editFormData.razao_social} onChange={(e) => setEditFormData((prev) => ({ ...prev, razao_social: e.target.value }))} />
                  ) : (
                    <p className="font-medium">{detailLead.razao_social || "—"}</p>
                  )}
                </div>
                <div>
                  <p className="text-muted-foreground text-xs mb-1">CNPJ</p>
                  {isEditingCard ? (
                    <Input value={editFormData.cnpj} onChange={(e) => setEditFormData((prev) => ({ ...prev, cnpj: e.target.value }))} />
                  ) : (
                    <p className="font-mono">{detailLead.cnpj || "—"}</p>
                  )}
                </div>
                <div>
                  <p className="text-muted-foreground text-xs mb-1">Cidade</p>
                  {isEditingCard ? (
                    <Input value={editFormData.cidade} onChange={(e) => setEditFormData((prev) => ({ ...prev, cidade: e.target.value }))} />
                  ) : (
                    <p>{detailLead.cidade || "—"}</p>
                  )}
                </div>
                {!isAmbassadorPanel && (
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Qtd Lojas</p>
                    {isEditingCard ? (
                      <Input type="number" min="0" value={editFormData.quantidade_lojas} onChange={(e) => setEditFormData((prev) => ({ ...prev, quantidade_lojas: e.target.value }))} />
                    ) : (
                      <p>{detailLead.quantidade_lojas || "—"}</p>
                    )}
                  </div>
                )}
                {!isAmbassadorPanel && (
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">ERP / Sistema</p>
                    {isEditingCard ? (
                      <Input value={editFormData.erp_utilizado} onChange={(e) => setEditFormData((prev) => ({ ...prev, erp_utilizado: e.target.value }))} />
                    ) : (
                      <p>{detailLead.erp_utilizado || "—"}</p>
                    )}
                  </div>
                )}
                {!isAmbassadorPanel && (
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Qtd Funcionários</p>
                    {isEditingCard ? (
                      <Input type="number" min="0" value={editFormData.numero_funcionarios} onChange={(e) => setEditFormData((prev) => ({ ...prev, numero_funcionarios: e.target.value }))} />
                    ) : (
                      <p>{detailLead.numero_funcionarios || detailLead.quantidade_funcionarios || "—"}</p>
                    )}
                  </div>
                )}
                {!isAmbassadorPanel && (
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Tipo de empresa</p>
                    {isEditingCard ? (
                      <Select value={editFormData.tipo_empresa || "nao_informado"} onValueChange={(value) => setEditFormData((prev) => ({ ...prev, tipo_empresa: value === "nao_informado" ? "" : value }))}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="nao_informado">Não informado</SelectItem>
                          <SelectItem value="varejo">Varejo</SelectItem>
                          <SelectItem value="distribuidor">Distribuidor</SelectItem>
                          <SelectItem value="industria">Indústria</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <p>{getTipoEmpresaLabel(detailLead.tipo_empresa)}</p>
                    )}
                  </div>
                )}
                {isCommercialPanel && (
                  <>
                    {([
                      ["mercado", "Mercado", MERCADO_OPTIONS, mercadoLabel],
                      ["tipo_negocio", "Tipo", TIPO_NEGOCIO_OPTIONS, tipoNegocioLabel],
                      ["impacto", "Impacto", IMPACTO_OPTIONS, impactoLabel],
                    ] as const).map(([field, label, options, toLabel]) => (
                      <div key={field}>
                        <p className="text-muted-foreground text-xs mb-1">{label}</p>
                        {isEditingCard ? (
                          <Select value={(editFormData as any)[field] || "nao_informado"} onValueChange={(value) => setEditFormData((prev) => ({ ...prev, [field]: value === "nao_informado" ? "" : value }))}>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="nao_informado">Não informado</SelectItem>
                              {options.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
                            </SelectContent>
                          </Select>
                        ) : (
                          <p>{toLabel((detailLead as any)[field]) || "—"}</p>
                        )}
                      </div>
                    ))}
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">MRR (R$)</p>
                      {isEditingCard ? (
                        <Input type="number" min="0" step="0.01" value={editFormData.mrr} onChange={(e) => setEditFormData((prev) => ({ ...prev, mrr: e.target.value }))} />
                      ) : (
                        <p>{(detailLead as any).mrr != null ? formatCurrencyBRL(Number((detailLead as any).mrr)) : "—"}</p>
                      )}
                    </div>
                  </>
                )}
                {!isAmbassadorPanel && (
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Canal de tração</p>
                    {isEditingCard ? (
                      <Input value={editFormData.canal_tracao} onChange={(e) => setEditFormData((prev) => ({ ...prev, canal_tracao: e.target.value }))} />
                    ) : (
                      <p>{detailLead.canal_tracao || "—"}</p>
                    )}
                  </div>
                )}
              </div>

              {(detailLead.modelo_campanha || detailLead.volume_premiacao_comissao || detailLead.participantes_reuniao || detailLead.cargo_participante) && (
                <div className="border-t border-border pt-4">
                  <h3 className="text-sm font-semibold mb-3">Dados da reunião comercial</h3>
                  <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Volume em premiação / comissão</p>
                      <p>{detailLead.volume_premiacao_comissao != null ? fmt(detailLead.volume_premiacao_comissao) : "—"}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Modelo de campanha</p>
                      <p>{detailLead.modelo_campanha || "—"}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Participantes</p>
                      <p>{detailLead.participantes_reuniao || "—"}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Ramo de atuação</p>
                      <p>{detailLead.cargo_participante || "—"}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Responsável */}
              <div className="border-t border-border pt-4">
                <h3 className="text-sm font-semibold mb-3">Responsável</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Nome</p>
                    {isEditingCard ? (
                      <Input
                        value={editFormData.nome_responsavel}
                        onChange={(e) => setEditFormData((prev) => ({ ...prev, nome_responsavel: e.target.value }))}
                        placeholder="Responsável pelo card"
                      />
                    ) : (
                      <p>{detailLead.nome_responsavel || "—"}</p>
                    )}
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Telefone</p>
                    {isEditingCard ? (
                      <Input value={editFormData.telefone_responsavel} onChange={(e) => setEditFormData((prev) => ({ ...prev, telefone_responsavel: e.target.value }))} />
                    ) : (
                      <p>{detailLead.telefone_responsavel || "—"}</p>
                    )}
                  </div>
                  <div className="col-span-2">
                    <p className="text-muted-foreground text-xs mb-1">Email</p>
                    {isEditingCard ? (
                      <Input type="email" value={editFormData.email_responsavel} onChange={(e) => setEditFormData((prev) => ({ ...prev, email_responsavel: e.target.value }))} />
                    ) : (
                      <p>{detailLead.email_responsavel || "—"}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Embaixador Monnera */}
              {!isAmbassadorPanel && (
                <div className="border-t border-border pt-4">
                  <h3 className="text-sm font-semibold mb-3">Embaixador Monnera</h3>
                  {detailLead.partner_code ? (
                    <div className="space-y-1">
                      <p className="text-sm">{detailLead.full_name || parceiros[detailLead.parceiro_id] || "—"}</p>
                      <p className="text-xs font-mono text-primary">Código: {detailLead.partner_code}</p>
                    </div>
                  ) : (
                    <p className="text-sm">{parceiros[detailLead.parceiro_id] || "—"}</p>
                  )}
                </div>
              )}

              {isAmbassadorPanel && (() => {
                const partner = parceirosAll.find((item: any) => item.id === detailLead.parceiro_id) as any;
                return (
                  <AmbassadorLinksSection
                    parceiroId={detailLead.parceiro_id}
                    codigoParceiro={detailLead.partner_code || partner?.codigo_parceiro}
                    slugConsultor={partner?.slug_consultor}
                    canEdit={isAdmin}
                  />
                );
              })()}

              {/* Pipeline Status */}
              <div className="border-t border-border pt-4">
                <h3 className="text-sm font-semibold mb-3">Pipeline</h3>
                <div className="flex flex-wrap gap-2">
                  {pipelineStages.map((s) => {
                    const currentStatus = detailLead.status_lead || "novo_lead";
                    const currentIdx = pipelineStages.findIndex((st) => st.value === currentStatus);
                    const thisIdx = pipelineStages.findIndex((st) => st.value === s.value);
                    const isActive = thisIdx <= currentIdx;
                    return (
                      <div
                        key={s.value}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                          isActive
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-muted-foreground"
                        }`}
                      >
                        {s.label}
                      </div>
                    );
                  })}
                </div>
                {isEditingCard && (
                  <p className="text-[11px] text-muted-foreground mt-2">
                    Para mover o card de etapa, use o Kanban ou o seletor de status na lista — assim as regras (financeiro, reunião, proposta, perda) são aplicadas.
                  </p>
                )}
              </div>

              <div className="border-t border-border pt-4">
                <h3 className="text-sm font-semibold mb-2">Título e descrição</h3>
                {isEditingCard ? (
                  <div className="space-y-2">
                    <Input value={editFormData.nome_fantasia} onChange={(e) => setEditFormData((prev) => ({ ...prev, nome_fantasia: e.target.value }))} />
                    <textarea
                      value={editFormData.descricao_necessidade}
                      onChange={(e) => setEditFormData((prev) => ({ ...prev, descricao_necessidade: e.target.value }))}
                      className="w-full min-h-[110px] rounded-md border border-border bg-background px-3 py-2 text-sm"
                    />
                    <Select value={editFormData.responsible_user_id} onValueChange={(value) => setEditFormData((prev) => ({ ...prev, responsible_user_id: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Responsável pelo card" />
                      </SelectTrigger>
                      <SelectContent>
                        {usersAll.map((u) => (
                          <SelectItem key={u.user_id} value={u.user_id}>{u.nome}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{detailLead.nome_fantasia || "—"}</p>
                    <p className="text-sm text-muted-foreground">{detailLead.descricao_necessidade || "—"}</p>
                  </div>
                )}
              </div>

              {/* Valor Campanhas */}
              {currentPanelId !== "sucesso" && !isAmbassadorPanel && (isEditingCard || detailLead.valor_campanhas != null) && (
                <div className="border-t border-border pt-4">
                  <h3 className="text-sm font-semibold mb-2">Valor Médio de Campanhas</h3>
                  {isEditingCard ? (
                    <Input
                      type="number"
                      min="0"
                      step="0.01"
                      value={editFormData.valor_campanhas}
                      onChange={(e) => setEditFormData((prev) => ({ ...prev, valor_campanhas: e.target.value }))}
                      placeholder="0,00"
                    />
                  ) : (
                    <p className="text-lg font-bold font-display">{fmt(detailLead.valor_campanhas)}</p>
                  )}
                </div>
              )}

              {/* Financial Info */}
              {detailLead.valor_mensalidade != null && (
                <div className="border-t border-border pt-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold">Informações Financeiras</h3>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => setFinancialInfoExpanded((prev) => !prev)}
                    >
                      {financialInfoExpanded ? "Recolher informações financeiras" : "Expandir informações financeiras"}
                    </Button>
                  </div>
                  {financialInfoExpanded && (
                    <>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <p className="text-muted-foreground text-xs mb-1">Comissão mensal</p>
                          <p className="font-medium">{fmt((detailLead.valor_mensalidade || 0) * (detailLead.percentual_consultor || 0))}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs mb-1">Parcelas contratadas</p>
                          <p className="font-medium">{detailLead.comissao_vitalicia ? "Vitalício" : detailLead.qtd_parcelas || 0}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs mb-1">Valor total do contrato</p>
                          <p className="font-bold">{detailLead.comissao_vitalicia ? "Não aplicável" : fmt((detailLead.valor_mensalidade || 0) * (detailLead.percentual_consultor || 0) * (detailLead.qtd_parcelas || 0))}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs mb-1">Embaixador Monnera responsável</p>
                          <p className="font-medium">{parceiros[detailLead.parceiro_id] || "—"}</p>
                        </div>
                      </div>
                      {!detailLead.comissao_vitalicia && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Parcelas pagas: {detailLead.parcelas_pagas || 0} de {detailLead.qtd_parcelas || 0}</span>
                          <span className={`text-xs font-medium ${(detailLead.parcelas_pagas || 0) >= (detailLead.qtd_parcelas || 0) && (detailLead.qtd_parcelas || 0) > 0 ? "text-emerald-600" : "text-amber-600"}`}>
                            {(detailLead.parcelas_pagas || 0) >= (detailLead.qtd_parcelas || 0) && (detailLead.qtd_parcelas || 0) > 0 ? "Quitado" : "Em andamento"}
                          </span>
                        </div>
                        <Progress value={(detailLead.qtd_parcelas || 0) > 0 ? ((detailLead.parcelas_pagas || 0) / (detailLead.qtd_parcelas || 0)) * 100 : 0} className="h-3" />
                        {(detailLead.parcelas_pagas || 0) < (detailLead.qtd_parcelas || 0) && (detailLead.qtd_parcelas || 0) > 0 && (
                          <Button size="sm" onClick={() => handleRegistrarParcela(detailLead.id)}>
                            Registrar parcela paga
                          </Button>
                        )}
                      </div>
                      )}
                    </>
                  )}
                </div>
              )}

              {/* Motivo da Perda */}
              {detailLead.motivo_perda && (
                <div className="border-t border-border pt-4">
                  <h3 className="text-sm font-semibold mb-2">Motivo da Perda</h3>
                  <p className="text-sm text-muted-foreground">{detailLead.motivo_perda}</p>
                </div>
              )}

              {/* Conversion Link */}
              {isConvertedOrBeyond(detailLead.status_lead) && detailLead.completion_token && !detailLead.dados_completos && (
                <div className="border-t border-border pt-4 space-y-3">
                  <h3 className="text-sm font-semibold">Abrir cadastro do cliente</h3>
                  <div className="bg-secondary rounded-lg p-3 text-sm space-y-2">
                    <p>Para formalizarmos nossa parceria, por favor preencha as informações contidas neste link.</p>
                    <p>Desta forma seremos assertivos na condução de seu processo de onboarding no Monnera.</p>
                    <p className="font-medium">Seja bem-vindo!</p>
                  </div>
                  <div className="bg-secondary/50 rounded-lg p-3">
                    <p className="text-xs font-mono text-primary break-all">
                      {`${window.location.origin}/completar-cadastro/${detailLead.completion_token}`}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" onClick={() => {
                      navigator.clipboard.writeText(`${window.location.origin}/completar-cadastro/${detailLead.completion_token}`);
                      toast.success("Link copiado!");
                    }}>
                      <Copy className="mr-1 h-3 w-3" /> Copiar
                    </Button>
                    <Button size="sm" variant="outline" asChild>
                      <a href={`https://wa.me/?text=${encodeURIComponent(
                        `Para formalizarmos nossa parceria, por favor preencha as informações contidas neste link.\n\nDesta forma seremos assertivos na condução de seu processo de onboarding no Monnera.\n\nSeja bem-vindo!\n\n${window.location.origin}/completar-cadastro/${detailLead.completion_token}`
                      )}`} target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="mr-1 h-3 w-3" /> WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              )}

              {detailLead.dados_completos && (
                <div className="border-t border-border pt-4">
                  <div className="flex items-center gap-2 text-sm text-primary">
                    <CheckCircle className="h-4 w-4" />
                    <span className="font-medium">Dados completos recebidos</span>
                  </div>
                </div>
              )}

              {/* Informações de Implantação */}
              {detailLead.dados_completos && detailLead.responsavel_tecnico_nome && (
                <div className="border-t border-border pt-4 space-y-3">
                  <h3 className="text-sm font-semibold">Informações de Implantação</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-muted-foreground">Resp. Técnico</p>
                      <p>{detailLead.responsavel_tecnico_nome}</p>
                      <p className="text-xs text-muted-foreground">{detailLead.responsavel_tecnico_telefone}</p>
                      <p className="text-xs text-muted-foreground">{detailLead.responsavel_tecnico_email}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-muted-foreground">Resp. Comercial</p>
                      <p>{detailLead.responsavel_comercial_nome}</p>
                      <p className="text-xs text-muted-foreground">{detailLead.responsavel_comercial_telefone}</p>
                      <p className="text-xs text-muted-foreground">{detailLead.responsavel_comercial_email}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-muted-foreground">Resp. RH</p>
                      <p>{detailLead.responsavel_rh_nome}</p>
                      <p className="text-xs text-muted-foreground">{detailLead.responsavel_rh_telefone}</p>
                      <p className="text-xs text-muted-foreground">{detailLead.responsavel_rh_email}</p>
                    </div>
                  </div>
                </div>
              )}


              {/* Contract section */}
              {isConvertedOrBeyond(detailLead.status_lead) && (
                <div className="border-t border-border pt-4 space-y-4">
                  <h3 className="text-sm font-semibold">Contrato</h3>
                  <div className="flex items-end gap-2">
                    <div className="flex-1">
                      <label className="text-xs text-muted-foreground mb-1 block">Número da Proposta</label>
                      <Input
                        value={editingNumProposta}
                        onChange={(e) => setEditingNumProposta(e.target.value)}
                        placeholder="Ex: PROP-2026-001"
                        className="h-9"
                      />
                    </div>
                    <Button size="sm" variant="outline" onClick={() => handleSaveNumeroProposta(detailLead.id)}>
                      Salvar
                    </Button>
                  </div>
                  {detailLead.proposta_url && (
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline" onClick={() => openSignedUrl(detailLead.proposta_url)}>
                        <FileText className="mr-2 h-4 w-4" /> Ver Proposta
                      </Button>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Button size="sm" onClick={() => handleGenerateContract(detailLead)} disabled={generatingContract}>
                      {generatingContract ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileText className="mr-2 h-4 w-4" />}
                      {detailLead.contrato_url ? "Regerar Contrato" : "Gerar Contrato"}
                    </Button>
                    {detailLead.contrato_url && (
                      <Button size="sm" variant="outline" onClick={() => openSignedUrl(detailLead.contrato_url, `contrato-${detailLead.nome_fantasia}.docx`)}>
                        <Download className="mr-2 h-4 w-4" /> Download Contrato
                      </Button>
                    )}
                  </div>
                </div>
              )}

              {/* Dossiê download */}
              {detailLead.status_lead === "contrato_assinado" && (
                <div className="border-t border-border pt-4">
                  <Button size="sm" onClick={() => handleDownloadDossie(detailLead.id, detailLead.nome_fantasia)}>
                    <BookOpen className="mr-2 h-4 w-4" /> Baixar dossiê completo
                  </Button>
                </div>
              )}





              {!isCustomCrmPanel && !detailLead.teste_monnera_last_diagnostic_id && !detailLead.teste_monnera_result_color && (
                <div className="border-t border-border pt-4 space-y-3">
                  <h3 className="text-sm font-semibold">Link do Teste Monnera</h3>
                  {(() => {
                    const partner = parceirosAll.find((item: any) => item.id === detailLead.parceiro_id) as any;
                    const partnerSlug = partner?.slug_consultor || partner?.codigo_parceiro;
                    const linkTesteMonnera = partnerSlug
                      ? `${window.location.origin}/testemonnera/${partnerSlug}`
                      : `${window.location.origin}/testemonnera`;
                    return (
                      <>
                        <p className="text-sm text-muted-foreground">
                          Envie este link para o lead preencher a qualificação antes de avançar para Lead Qualificado.
                        </p>
                        <div className="rounded-lg bg-secondary/50 p-3">
                          <p className="break-all font-mono text-xs text-primary">{linkTesteMonnera}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            navigator.clipboard.writeText(buildTesteMonneraMessage(linkTesteMonnera));
                            toast.success("Mensagem com link do Teste Monnera copiada!");
                          }}
                        >
                          <Copy className="mr-1 h-3 w-3" /> Copiar mensagem com link
                        </Button>
                      </>
                    );
                  })()}
                </div>
              )}
                </>
              )}

              {/* Aba: Conversa */}
              {activeSection === "conversa" && (
                <div>
                  {isAmbassadorPanel ? (
                    <AmbassadorCardComments
                      cardId={detailLead.id}
                      currentStage={detailLead.status_lead || detailLead.stage_id || "prospeccao"}
                      userName={currentUserName}
                      canInsertMessage={canInsertMessage}
                      canEditMessage={canEditMessage}
                      canDeleteMessage={canDeleteMessage}
                      canInsertFile={canInsertFile}
                    />
                  ) : isCustomCrmPanel ? (
                    <RepresentativeCardComments
                      cardId={detailLead.id}
                      currentStage={detailLead.status_lead || detailLead.stage_id || ""}
                      userName={currentUserName}
                      canInsertMessage={canInsertMessage}
                      canEditMessage={canEditMessage}
                      canDeleteMessage={canDeleteMessage}
                      canInsertFile={canInsertFile}
                    />
                  ) : (
                    <LeadComments
                      leadId={detailLead.id}
                      currentStage={detailLead.status_lead || "novo_lead"}
                      userName={currentUserName}
                      actionBasePath={location.pathname}
                      canInsertMessage={canInsertMessage}
                      canEditMessage={canEditMessage}
                      canDeleteMessage={canDeleteMessage}
                      canInsertFile={canInsertFile}
                    />
                  )}
                </div>
              )}

              {/* Aba: Tarefas */}
              {activeSection === "tarefas" && (
                <div>
                  <h3 className="text-sm font-semibold mb-3">Tarefas do card</h3>
                  {isAmbassadorPanel ? (
                    <AmbassadorCardTasks
                      cardId={detailLead.id}
                      cardName={detailLead.nome_fantasia}
                      panelId={currentPanelId}
                      actionUrl={cardActionUrl(detailLead.id)}
                    />
                  ) : isCustomCrmPanel ? (
                    <RepresentativeCardTasks
                      cardId={detailLead.id}
                      cardName={detailLead.nome_fantasia}
                      panelId={currentPanelId}
                      actionUrl={cardActionUrl(detailLead.id)}
                      canDelete={canDeleteLead}
                      cardCnpj={detailLead.cnpj || null}
                      stageLabel={pipelineStages.find((s) => s.value === (detailLead.stage_id || detailLead.status_lead))?.label || null}
                    />
                  ) : (
                    <LeadTasks
                      leadId={detailLead.id}
                      leadName={detailLead.nome_fantasia}
                      actionBasePath={location.pathname}
                      canCreateTask={canCreateTask}
                      canCompleteTask={canCompleteTask}
                    />
                  )}
                </div>
              )}

              {/* Aba: Reuniões */}
              {activeSection === "reunioes" && (
                <div>
                  <LeadReuniao
                    leadId={detailLead.id}
                    currentStage={detailLead.status_lead || "novo_lead"}
                    onMoveToRealizada={() => {
                      handleStatusChange(detailLead.id, detailLead.nome_fantasia, "reuniao_realizada");
                    }}
                  />
                </div>
              )}

              {/* Aba: Contatos */}
              {activeSection === "contatos" && (
                <div>
                  <LeadContatos leadId={detailLead.id} />
                </div>
              )}

              {/* Aba: Propostas */}
              {activeSection === "propostas" && (
                <div>
                  <LeadProposalsHistory leadId={detailLead.id} />
                </div>
              )}

              {/* Aba: Teste Monnera */}
              {activeSection === "teste_monnera"
                && ["comercial", "comerc"].includes(currentPanelId)
                && !!detailLead?.teste_monnera_last_diagnostic_id && (
                <div>
                  <TesteMonneraSection leadId={detailLead.id} />
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      <ClienteCrossDialog
        open={clienteDialogOpen}
        onOpenChange={(v) => { setClienteDialogOpen(v); if (!v) setClienteDialogCard(null); }}
        panelId={currentPanelId}
        firstStageId={pipelineStages[0]?.value}
        card={clienteDialogCard}
        onSaved={handleClienteSaved}
      />

      <CommercialNewCardDialog
        open={commercialNewOpen}
        onOpenChange={setCommercialNewOpen}
        parceiros={parceirosAll}
        onCreated={() => void loadData()}
      />

      <Dialog open={newCardOpen} onOpenChange={setNewCardOpen}>

        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Novo cadastro</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Input className="sm:col-span-2" placeholder="Nome do parceiro *" value={newCardData.full_name} onChange={(e) => setNewCardData((p) => ({ ...p, full_name: e.target.value }))} />
            <Input placeholder="Telefone" value={newCardData.phone} onChange={(e) => setNewCardData((p) => ({ ...p, phone: e.target.value }))} />
            <Input placeholder="E-mail" value={newCardData.email} onChange={(e) => setNewCardData((p) => ({ ...p, email: e.target.value }))} />
            <Input className="sm:col-span-2" placeholder="CNPJ opcional" value={newCardData.cnpj} onChange={(e) => setNewCardData((p) => ({ ...p, cnpj: e.target.value }))} />
            <Input placeholder="Cidade" value={newCardData.city} onChange={(e) => setNewCardData((p) => ({ ...p, city: e.target.value }))} />
            <Input placeholder="Estado" value={newCardData.state} onChange={(e) => setNewCardData((p) => ({ ...p, state: e.target.value }))} />
            <Input placeholder="Região de atuação" value={newCardData.region} onChange={(e) => setNewCardData((p) => ({ ...p, region: e.target.value }))} />
            <Textarea className="sm:col-span-2" placeholder="Observações" value={newCardData.notes} onChange={(e) => setNewCardData((p) => ({ ...p, notes: e.target.value }))} />
          </div>
          <Button onClick={createRepresentativeCard} disabled={savingNewCard} className="w-full">
            {savingNewCard ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
            Salvar
          </Button>
        </DialogContent>
      </Dialog>

      <Dialog open={cloneDialogOpen} onOpenChange={setCloneDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Clonar card</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Uma cópia de <span className="font-medium text-foreground">{cloneLead?.nome_fantasia}</span> será criada no painel/etapa selecionados.
            </p>
            <Select value={targetPanelId} onValueChange={(value) => { setTargetPanelId(value); loadTargetStages(value); }}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione o painel de destino" />
              </SelectTrigger>
              <SelectContent>
                {availablePanels.map((p) => (
                  <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={targetStageId} onValueChange={setTargetStageId} disabled={!targetPanelId}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione a etapa de destino" />
              </SelectTrigger>
              <SelectContent>
                {availableTargetStages.map((s) => (
                  <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setCloneDialogOpen(false)} disabled={cloning}>Cancelar</Button>
              <Button onClick={handleCloneCard} disabled={cloning || !targetPanelId || !targetStageId}>
                {cloning ? <Loader2 className="h-4 w-4 animate-spin mr-1" /> : null}
                Confirmar
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Conversion Link Dialog */}
      <Dialog open={conversionLinkOpen} onOpenChange={setConversionLinkOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">Link de Conversão Gerado</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-secondary rounded-lg p-4 text-sm space-y-2">
              <p>Para formalizarmos nossa parceria, por favor preencha as informações contidas neste link.</p>
              <p>Desta forma seremos assertivos na condução de seu processo de onboarding no Monnera.</p>
              <p className="font-medium">Seja bem-vindo!</p>
            </div>
            <div className="bg-secondary/50 rounded-lg p-3">
              <p className="text-xs font-mono text-primary break-all">{conversionLink}</p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => {
                navigator.clipboard.writeText(conversionLink);
                toast.success("Link copiado!");
              }}>
                <Copy className="mr-1 h-3 w-3" /> Copiar Link
              </Button>
              <Button size="sm" variant="outline" onClick={() => setConversionLinkOpen(false)}>
                Fechar
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

const isLostStageLabel = (label?: string | null) =>
  !!label && ["lead perdido", "perdidos"].includes(label.trim().toLowerCase());

// Leads perdidos gravados com o identificador legado "lead_perdido" devem aparecer na coluna "Lead Perdido".
const lostAwareStageValues = (value: string, label?: string | null): string[] =>
  value !== "lead_perdido" && isLostStageLabel(label) ? [value, "lead_perdido"] : [value];

export default AdminLeads;
