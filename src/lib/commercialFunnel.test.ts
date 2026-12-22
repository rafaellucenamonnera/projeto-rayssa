import { describe, expect, it } from "vitest";
import {
  COMMERCIAL_FUNNEL_STAGES,
  commercialFunnelConversion,
  commercialFunnelDateRange,
  validateCommercialFunnelDates,
} from "./commercialFunnel";

describe("relatório do funil comercial", () => {
  it("começa em Lead (em contato) e termina em Contrato Assinado", () => {
    expect(COMMERCIAL_FUNNEL_STAGES[0].value).toBe("novo_lead");
    expect(COMMERCIAL_FUNNEL_STAGES.at(-1)?.value).toBe("contrato_assinado");
    expect(COMMERCIAL_FUNNEL_STAGES).toHaveLength(7);
  });

  it("inclui o dia final inteiro usando o horário de Brasília", () => {
    expect(commercialFunnelDateRange("2026-12-01", "2026-12-22")).toEqual({
      start: "2026-12-01T00:00:00-03:00",
      endExclusive: "2026-12-23T00:00:00-03:00",
    });
  });

  it("recusa datas inválidas e período invertido", () => {
    expect(validateCommercialFunnelDates("2026-02-31", "")).not.toBeNull();
    expect(validateCommercialFunnelDates("2026-12-22", "2026-12-01")).not.toBeNull();
    expect(validateCommercialFunnelDates("2026-12-01", "2026-12-22")).toBeNull();
  });

  it("calcula a conversão de Lead (em contato) até Contrato Assinado", () => {
    expect(commercialFunnelConversion([
      { etapa: "novo_lead", total_cards: 1555 },
      { etapa: "contrato_assinado", total_cards: 80 },
    ])).toBeCloseTo(5.1447);
  });

  it("não calcula conversão quando não houve entrada no funil", () => {
    expect(commercialFunnelConversion([
      { etapa: "novo_lead", total_cards: 0 },
      { etapa: "contrato_assinado", total_cards: 0 },
    ])).toBe(0);
  });
});
