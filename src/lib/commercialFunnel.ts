export const COMMERCIAL_FUNNEL_STAGES = [
  { value: "novo_lead", label: "Lead (em contato)" },
  { value: "reuniao_agendada", label: "Reunião Agendada" },
  { value: "reuniao_realizada", label: "Reunião Realizada" },
  { value: "proposta_enviada", label: "Proposta Enviada" },
  { value: "lead_convertido", label: "Cliente Convertido" },
  { value: "contrato_enviado", label: "Contrato Enviado" },
  { value: "contrato_assinado", label: "Contrato Assinado" },
] as const;

export interface CommercialFunnelRow {
  etapa: string;
  total_cards: number;
}

const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

function parseDateParam(value: string): Date | null {
  const match = DATE_PATTERN.exec(value);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  return date;
}

export function validateCommercialFunnelDates(start: string, end: string): string | null {
  if (start && !parseDateParam(start)) return "Informe uma data inicial válida.";
  if (end && !parseDateParam(end)) return "Informe uma data final válida.";
  if (start && end && start > end) return "A data inicial deve ser anterior ou igual à data final.";
  return null;
}

export function commercialFunnelDateRange(start: string, end: string) {
  const parsedStart = start ? parseDateParam(start) : null;
  const parsedEnd = end ? parseDateParam(end) : null;

  return {
    start: parsedStart ? `${start}T00:00:00-03:00` : null,
    // A consulta usa data final exclusiva para incluir o dia inteiro em Brasília.
    endExclusive: parsedEnd
      ? `${new Date(parsedEnd.getTime() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10)}T00:00:00-03:00`
      : null,
  };
}

export function commercialFunnelConversion(rows: CommercialFunnelRow[]): number {
  const initial = rows.find((row) => row.etapa === COMMERCIAL_FUNNEL_STAGES[0].value)?.total_cards ?? 0;
  const signed = rows.find((row) => row.etapa === "contrato_assinado")?.total_cards ?? 0;
  return initial > 0 ? (signed / initial) * 100 : 0;
}
