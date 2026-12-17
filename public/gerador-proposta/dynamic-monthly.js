/*
 * Motor da Mensalidade Dinâmica (planilha "Tabela desconto dinâmico").
 * Funções puras, sem DOM: usadas pelo gerador (index.html) e pelos testes.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  root.MonneraDynamicMonthly = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  var TIERS = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
  var DIST_IND_PRODUCTS = ["campaignsDistributor", "campaignsIndustry"];

  // Valores iniciais de cada aba da planilha. `proposal: null` = calculado pela fórmula da aba.
  var SCENARIOS = {
    plus10: {
      label: "+ 10 lojas",
      rule: "Mais de 10 lojas, sem Distribuidor ou Indústria.",
      perStore: 300,
      franchise: 3000,
      extraCnpj: 175,
      processingPercent: 3,
      proposal: null,
      campaign: [30000, 45000, 60000, 75000, 90000, 105000, 120000, 140000, 160000, 200000]
    },
    minus10: {
      label: "- 10 lojas",
      rule: "Até 10 lojas, sem Distribuidor ou Indústria.",
      perStore: 300,
      franchise: 0,
      extraCnpj: 0,
      processingPercent: 3,
      proposal: 300,
      campaign: [null, 11000, null, null, 40000, null, null, null, null, 45000]
    },
    distInd: {
      label: "dist/ind",
      rule: "Monnera Campanhas Distribuidor ou Indústria, com qualquer número de lojas.",
      perStore: 1900,
      franchise: 3000,
      extraCnpj: 300,
      processingPercent: 3,
      proposal: 3800,
      campaign: [30000, 45000, 60000, 75000, 90000, 105000, 120000, 140000, 160000, 200000]
    }
  };

  function num(value) {
    var parsed = Number(value);
    return isFinite(parsed) ? parsed : 0;
  }

  function isBlank(value) {
    return value === null || value === undefined || value === "";
  }

  function storeCount(stores) {
    return Math.max(1, Math.round(num(stores)));
  }

  /** Cenário aplicado conforme produtos selecionados e quantidade de lojas. */
  function pickScenario(productKeys, stores) {
    var keys = Array.isArray(productKeys) ? productKeys : [];
    for (var i = 0; i < DIST_IND_PRODUCTS.length; i += 1) {
      if (keys.indexOf(DIST_IND_PRODUCTS[i]) !== -1) {
        return "distInd";
      }
    }
    return storeCount(stores) > 10 ? "plus10" : "minus10";
  }

  function defaultScenarioState(key) {
    var base = SCENARIOS[key] || SCENARIOS.minus10;
    return {
      perStore: base.perStore,
      franchise: base.franchise,
      extraCnpj: base.extraCnpj,
      processingPercent: base.processingPercent,
      monthly: null,
      proposal: base.proposal,
      reference: "proposta",
      campaign: base.campaign.slice(),
      excludedDiscounts: []
    };
  }

  function defaultPlan() {
    return {
      plus10: defaultScenarioState("plus10"),
      minus10: defaultScenarioState("minus10"),
      distInd: defaultScenarioState("distInd")
    };
  }

  /** Valor mensalidade da planilha: lojas x valor por loja. */
  function autoMonthly(stores, scenarioState) {
    return storeCount(stores) * num(scenarioState && scenarioState.perStore);
  }

  /** Valor proposta calculado; só a aba "+ 10 lojas" tem fórmula. Demais: null. */
  function autoProposal(key, stores, scenarioState) {
    if (key !== "plus10") {
      return null;
    }
    return (storeCount(stores) - 10) * num(scenarioState.extraCnpj) + num(scenarioState.franchise);
  }

  function compute(key, stores, scenarioState) {
    var s = scenarioState || defaultScenarioState(key);
    var n = storeCount(stores);
    var monthly = isBlank(s.monthly) ? autoMonthly(n, s) : num(s.monthly);
    var formulaProposal = autoProposal(key, n, s);
    var proposal = isBlank(s.proposal)
      ? (formulaProposal === null ? num(SCENARIOS[key] && SCENARIOS[key].proposal) : formulaProposal)
      : num(s.proposal);
    var reference = key === "distInd" && s.reference === "mensalidade" ? "mensalidade" : "proposta";
    var base = reference === "mensalidade" ? monthly : proposal;
    var rate = num(s.processingPercent) / 100;
    var campaign = Array.isArray(s.campaign) ? s.campaign : [];
    var excludedDiscounts = Array.isArray(s.excludedDiscounts) ? s.excludedDiscounts.map(num) : [];

    var rows = TIERS.map(function (discount, index) {
      var raw = campaign[index];
      var filled = !isBlank(raw);
      var excluded = excludedDiscounts.indexOf(discount) !== -1;
      var campaignValue = filled ? num(raw) : 0;
      var discounted = base * (1 - discount / 100);
      var perStore = discounted / n;
      var campaignPerStore = (campaignValue * rate) / n;
      return {
        discount: discount,
        filled: filled,
        excluded: excluded,
        campaign: campaignValue,
        discounted: discounted,
        perStore: perStore,
        campaignPerStore: campaignPerStore,
        total: perStore + campaignPerStore
      };
    });

    return {
      scenario: key,
      stores: n,
      monthly: monthly,
      monthlyAuto: isBlank(s.monthly),
      proposal: proposal,
      proposalAuto: isBlank(s.proposal),
      proposalHasFormula: formulaProposal !== null,
      averagePerStore: proposal / n,
      reference: reference,
      rows: rows
    };
  }

  return {
    TIERS: TIERS,
    SCENARIOS: SCENARIOS,
    pickScenario: pickScenario,
    defaultScenarioState: defaultScenarioState,
    defaultPlan: defaultPlan,
    autoMonthly: autoMonthly,
    autoProposal: autoProposal,
    compute: compute
  };
});
