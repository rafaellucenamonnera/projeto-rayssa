// Regras do Painel Comercial (versão com Mercado, Tipo, Impacto e MRR).

export const COMMERCIAL_STAGE_PROSPECTS = "etapa_comercial_prospects";
export const COMMERCIAL_STAGE_MQL = "etapa_comercial_mql";
export const COMMERCIAL_STAGE_PERDIDOS = "etapa_comercial_1781718801678";

export const isCommercialLostStage = (value: string, label?: string | null) =>
  value === COMMERCIAL_STAGE_PERDIDOS || value === "lead_perdido" ||
  ["perdidos", "lead perdido"].includes(label?.trim().toLowerCase() ?? "");

export const validateLostReason = (reason: string): string | null => {
  if (!reason.trim()) return "É obrigatório informar o motivo da perda do card.";
  if (reason.trim().length > 200) return "O motivo da perda deve ter no máximo 200 caracteres.";
  return null;
};

export const MERCADO_OPTIONS = [
  { value: "farma", label: "Farma" },
  { value: "pet", label: "Pet" },
  { value: "material_construcao", label: "Material de Construção" },
  { value: "autopecas", label: "Autopeças" },
  { value: "alimentar", label: "Alimentar" },
  { value: "outros", label: "Outros" },
] as const;

export const TIPO_NEGOCIO_OPTIONS = [
  { value: "varejo", label: "Varejo" },
  { value: "distribuicao", label: "Distribuição" },
  { value: "operador_logistico", label: "Operador Logístico" },
  { value: "industria", label: "Indústria" },
] as const;

export const IMPACTO_OPTIONS = [
  { value: "alto", label: "Alto" },
  { value: "medio", label: "Médio" },
  { value: "baixo", label: "Baixo" },
] as const;

export const CANAL_OPTIONS = [
  { value: "parceiros", label: "Parceiros" },
  { value: "prospeccao", label: "Prospecção" },
  { value: "trafego_pago", label: "Tráfego Pago" },
  { value: "busca_organica", label: "Busca Orgânica" },
  { value: "eventos", label: "Eventos" },
] as const;

const labelOf = (list: readonly { value: string; label: string }[], v?: string | null) =>
  list.find((o) => o.value === v)?.label ?? null;

export const mercadoLabel = (v?: string | null) => labelOf(MERCADO_OPTIONS, v);
export const tipoNegocioLabel = (v?: string | null) => labelOf(TIPO_NEGOCIO_OPTIONS, v);
export const canalLabel = (v?: string | null) => labelOf(CANAL_OPTIONS, v);
export const impactoLabel = (v?: string | null) => labelOf(IMPACTO_OPTIONS, v);

export const impactoTagClass = (v?: string | null) => {
  if (v === "alto") return "bg-red-600 text-white border-red-700";
  if (v === "medio") return "bg-orange-500 text-white border-orange-600";
  if (v === "baixo") return "bg-yellow-300 text-yellow-950 border-yellow-500";
  return "";
};

/** Colunas que aceitam card sem Mercado e Tipo. */
const STAGES_WITHOUT_QUALIFICATION = [COMMERCIAL_STAGE_PROSPECTS, COMMERCIAL_STAGE_PERDIDOS, "lead_perdido"];

/** Até Reunião Realizada, Impacto e Temperatura são opcionais. */
export const STAGES_IMPACT_TEMPERATURE_OPTIONAL = [
  COMMERCIAL_STAGE_PROSPECTS, COMMERCIAL_STAGE_MQL, "novo_lead", "reuniao_agendada", "reuniao_realizada",
];

/** Retorna os nomes dos campos que faltam para mover o card para a coluna. */
export const missingQualification = (
  lead: {
    mercado?: string | null; tipo_negocio?: string | null; impacto?: string | null; canal?: string | null; temperatura?: string | null;
    quantidade_lojas?: number | null; numero_vendedores?: number | null; volume_premiacao_comissao?: number | null;
  },
  targetStage: string,
): string[] => {
  const isLost = targetStage === COMMERCIAL_STAGE_PERDIDOS || targetStage === "lead_perdido";
  if (isLost) return [];
  const missing: string[] = [];
  if (!lead.canal) missing.push("Canal");
  if (STAGES_WITHOUT_QUALIFICATION.includes(targetStage)) return missing;
  if (!lead.mercado) missing.push("Mercado");
  if (!lead.tipo_negocio) missing.push("Tipo");
  if (STAGES_IMPACT_TEMPERATURE_OPTIONAL.includes(targetStage)) return missing;
  if (!lead.impacto) missing.push("Impacto");
  if (!lead.temperatura) missing.push("Temperatura");
  if (lead.quantidade_lojas == null) missing.push("Número de lojas");
  if (lead.numero_vendedores == null) missing.push("Número de vendedores");
  if (lead.volume_premiacao_comissao == null) missing.push("Valor pago em premiação");
  return missing;
};

/** Validação do cadastro de um card novo. */
export const validateNewCommercialCard = (card: {
  razao_social: string;
  canal: string;
  parceiro_id?: string | null;
  contatos: { nome: string; telefone: string }[];
}): string[] => {
  const errs: string[] = [];
  if (!card.razao_social.trim()) errs.push("Empresa (Razão Social)");
  if (!card.canal) errs.push("Canal");
  if (card.canal === "parceiros" && !card.parceiro_id) errs.push("Embaixador Monnera que indicou");
  if (!card.contatos.some((c) => c.nome.trim())) errs.push("Nome de pelo menos um contato");
  return errs;
};

export const TEMPERATURA_OPTIONS = [
  { value: "fria", label: "Fria" },
  { value: "morna", label: "Morno" },
  { value: "quente", label: "Quente" },
] as const;
export const temperaturaLabel = (v?: string | null) => labelOf(TEMPERATURA_OPTIONS, v);
export const temperaturaTagClass = (v?: string | null) => {
  if (v === "fria") return "bg-blue-600 text-white border-blue-700";
  if (v === "morna") return "bg-yellow-400 text-yellow-950 border-yellow-500";
  if (v === "quente") return "bg-red-600 text-white border-red-700";
  return "";
};

/** Dias sem atualização valem de MQL até Contrato Enviado. */
export const STAGES_WITH_UPDATE_COUNT = [
  COMMERCIAL_STAGE_MQL, "novo_lead", "reuniao_agendada", "reuniao_realizada", "proposta_enviada", "lead_convertido", "contrato_enviado",
];

/** Dias completos desde a última atualização (null quando não se aplica). */
export const daysWithoutUpdate = (lastUpdate: string | null | undefined, stage: string, now = Date.now()): number | null => {
  if (!lastUpdate || !STAGES_WITH_UPDATE_COUNT.includes(stage)) return null;
  const t = new Date(lastUpdate).getTime();
  if (Number.isNaN(t)) return null;
  return Math.max(0, Math.floor((now - t) / 86400000));
};

/** Até 2 dias sem atualização: amarelo. Mais de 2 dias: vermelho. Atualizado hoje: sem linha. */
export const staleLevel = (days: number | null): "yellow" | "red" | null => {
  if (days == null || days < 1) return null;
  return days > 2 ? "red" : "yellow";
};

export const propostaStatusLabel = (v?: string | null) =>
  v === "aceita" ? "Proposta Aceita" : v === "aberta" ? "Proposta Aberta" : v === "emitida" ? "Proposta Enviada" : null;

// ===== Contrato Assinado: data de assinatura + arquivo obrigatórios =====
export const SIGNED_CONTRACT_MAX_BYTES = 20 * 1024 * 1024;
export const SIGNED_CONTRACT_EXTENSIONS = ["pdf", "doc", "docx", "jpg", "jpeg", "png"];
export const SIGNED_CONTRACT_FOLDER = "contratos-assinados";

const localToday = (now: Date) =>
  `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

/** Valida o que é exigido para o card entrar em Contrato Assinado. `date` no formato AAAA-MM-DD. */
export const validateSignedContract = (
  input: { date: string; file: { name: string; size: number } | null },
  now = new Date(),
): string | null => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(input.date || "");
  if (!m) return "Informe a data de assinatura do contrato.";
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  if (d.getMonth() !== Number(m[2]) - 1 || d.getDate() !== Number(m[3])) return "Informe uma data de assinatura válida.";
  if (input.date > localToday(now)) return "A data de assinatura não pode ser futura.";
  if (!input.file) return "Anexe o contrato assinado.";
  const ext = input.file.name.split(".").pop()?.toLowerCase() ?? "";
  if (!input.file.name.includes(".") || !SIGNED_CONTRACT_EXTENSIONS.includes(ext)) return "Envie o contrato em PDF, Word ou imagem (JPG/PNG).";
  if (input.file.size <= 0) return "O arquivo do contrato está vazio.";
  if (input.file.size > SIGNED_CONTRACT_MAX_BYTES) return "O contrato deve ter no máximo 20 MB.";
  return null;
};

/** Data de assinatura (AAAA-MM-DD) gravada ao meio-dia de Brasília, para não trocar de dia nem de mês. */
export const signedContractDateToIso = (date: string) => new Date(`${date}T12:00:00-03:00`).toISOString();

export const formatSignedContractDate = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" }) : "";

export const signedContractPath = (leadId: string, fileName: string, now = Date.now()) => {
  const safe = fileName.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9._-]+/g, "_").slice(-120);
  return `${SIGNED_CONTRACT_FOLDER}/${leadId}/${now}-${safe}`;
};
