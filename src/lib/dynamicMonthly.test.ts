import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

// O motor mora junto do modelo estático da proposta; aqui ele é carregado como o navegador carrega.
const source = readFileSync(resolve(process.cwd(), "public/gerador-proposta/dynamic-monthly.js"), "utf8");
const mod: { exports: any } = { exports: {} };
new Function("module", "globalThis", source)(mod, {});
const engine = mod.exports;

describe("mensalidade dinâmica: escolha do cenário", () => {
  it("varejo com mais de 10 lojas usa '+ 10 lojas'", () => {
    expect(engine.pickScenario(["campaigns"], 11)).toBe("plus10");
  });

  it("varejo com até 10 lojas usa '- 10 lojas'", () => {
    expect(engine.pickScenario(["campaigns"], 10)).toBe("minus10");
    expect(engine.pickScenario(["light", "paymentOrder"], 3)).toBe("minus10");
  });

  it("Distribuidor ou Indústria usa 'dist/ind' com qualquer número de lojas", () => {
    expect(engine.pickScenario(["campaignsDistributor"], 2)).toBe("distInd");
    expect(engine.pickScenario(["campaigns", "campaignsIndustry"], 40)).toBe("distInd");
  });
});

describe("mensalidade dinâmica: fórmulas da planilha", () => {
  it("'+ 10 lojas' com 22 lojas reproduz a planilha", () => {
    const r = engine.compute("plus10", 22, engine.defaultScenarioState("plus10"));
    expect(r.monthly).toBe(6600);
    expect(r.proposal).toBe(5100);
    expect(r.averagePerStore).toBeCloseTo(231.82, 2);
    expect(r.rows).toHaveLength(10);
    const first = r.rows[0];
    expect(first.discounted).toBeCloseTo(4590, 2);
    expect(first.perStore).toBeCloseTo(208.64, 2);
    expect(first.campaignPerStore).toBeCloseTo(40.91, 2);
    expect(first.total).toBeCloseTo(249.55, 2);
    const last = r.rows[9];
    expect(last.discounted).toBe(0);
    expect(last.total).toBeCloseTo(272.73, 2);
  });

  it("'- 10 lojas' com 3 lojas reproduz a planilha e marca faixas sem valor", () => {
    const r = engine.compute("minus10", 3, engine.defaultScenarioState("minus10"));
    expect(r.monthly).toBe(900);
    expect(r.proposal).toBe(300);
    expect(r.rows[0].filled).toBe(false);
    expect(r.rows[0].total).toBeCloseTo(90, 2);
    expect(r.rows[1].campaignPerStore).toBeCloseTo(110, 2);
    expect(r.rows[1].total).toBeCloseTo(190, 2);
    expect(r.rows[4].total).toBeCloseTo(450, 2);
  });

  it("'dist/ind' alterna a referência entre Proposta e Mensalidade", () => {
    const state = engine.defaultScenarioState("distInd");
    const byProposal = engine.compute("distInd", 18, state);
    expect(byProposal.rows[0].discounted).toBeCloseTo(3420, 2);
    expect(byProposal.rows[0].perStore).toBeCloseTo(190, 2);
    expect(byProposal.rows[0].campaignPerStore).toBeCloseTo(50, 2);
    const byMonthly = engine.compute("distInd", 18, { ...state, reference: "mensalidade" });
    expect(byMonthly.monthly).toBe(34200);
    expect(byMonthly.rows[0].discounted).toBeCloseTo(30780, 2);
  });

  it("a referência Mensalidade só vale no cenário dist/ind", () => {
    const state = { ...engine.defaultScenarioState("plus10"), reference: "mensalidade" };
    expect(engine.compute("plus10", 22, state).rows[0].discounted).toBeCloseTo(4590, 2);
  });

  it("valores digitados pelo vendedor substituem os calculados", () => {
    const state = { ...engine.defaultScenarioState("plus10"), proposal: 4000, processingPercent: 2 };
    const r = engine.compute("plus10", 20, state);
    expect(r.proposal).toBe(4000);
    expect(r.averagePerStore).toBe(200);
    expect(r.rows[4].discounted).toBe(2000);
    expect(r.rows[4].campaignPerStore).toBeCloseTo((90000 * 0.02) / 20, 6);
  });

  it("marca faixas excluídas sem apagar valores nem mudar as demais", () => {
    const state = engine.defaultScenarioState("plus10");
    const before = engine.compute("plus10", 22, state);
    state.excludedDiscounts = [20, 50];
    const after = engine.compute("plus10", 22, state);

    expect(after.rows).toHaveLength(10);
    expect(after.rows[1].excluded).toBe(true);
    expect(after.rows[4].excluded).toBe(true);
    expect(after.rows[1].campaign).toBe(45000);
    expect(after.rows[4].campaign).toBe(90000);
    expect(after.rows[0]).toEqual({ ...before.rows[0], excluded: false });
    expect(after.rows[9]).toEqual({ ...before.rows[9], excluded: false });
  });

  it("trata payloads antigos sem lista de exclusões como nenhuma faixa excluída", () => {
    const state = engine.defaultScenarioState("minus10");
    delete state.excludedDiscounts;
    const r = engine.compute("minus10", 3, state);

    expect(r.rows.every((row: any) => row.excluded === false)).toBe(true);
    expect(r.rows[1].campaign).toBe(11000);
  });
});
