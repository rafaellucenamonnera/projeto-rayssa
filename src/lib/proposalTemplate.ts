/**
 * Escolha do modelo (HTML) que desenha uma proposta comercial.
 *
 * Propostas emitidas antes do formato 2 não têm `layoutVersion` no payload e
 * devem continuar exatamente como o cliente viu: abrem no modelo congelado.
 */
export const PROPOSAL_LAYOUT_VERSION = 2;
export const PROPOSAL_TEMPLATE_CURRENT = "/gerador-proposta/index.html";
export const PROPOSAL_TEMPLATE_LEGACY = "/gerador-proposta/v1/index.html";

type ProposalPayload = { layoutVersion?: unknown } | null | undefined;

/** Modelo para exibir uma proposta já emitida. */
export function proposalTemplatePath(payload: ProposalPayload): string {
  const version = Number(payload?.layoutVersion);
  return Number.isFinite(version) && version >= PROPOSAL_LAYOUT_VERSION
    ? PROPOSAL_TEMPLATE_CURRENT
    : PROPOSAL_TEMPLATE_LEGACY;
}

/** Modelo para emitir ou substituir uma proposta: sempre o formato atual. */
export function proposalGeneratorPath(): string {
  return PROPOSAL_TEMPLATE_CURRENT;
}
