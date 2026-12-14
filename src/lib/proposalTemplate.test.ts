import { describe, expect, it } from "vitest";
import {
  PROPOSAL_TEMPLATE_CURRENT,
  PROPOSAL_TEMPLATE_LEGACY,
  proposalGeneratorPath,
  proposalTemplatePath,
} from "./proposalTemplate";

describe("modelo da proposta comercial", () => {
  it("proposta emitida sem marca de formato abre no modelo antigo", () => {
    expect(proposalTemplatePath({ productCopyVersion: "2026-07-30-product-specific-v1" } as any)).toBe(
      PROPOSAL_TEMPLATE_LEGACY,
    );
    expect(proposalTemplatePath(null)).toBe(PROPOSAL_TEMPLATE_LEGACY);
    expect(proposalTemplatePath({ layoutVersion: 1 })).toBe(PROPOSAL_TEMPLATE_LEGACY);
  });

  it("proposta emitida no formato 2 abre no modelo novo", () => {
    expect(proposalTemplatePath({ layoutVersion: 2 })).toBe(PROPOSAL_TEMPLATE_CURRENT);
  });

  it("emitir ou substituir uma proposta usa sempre o modelo novo", () => {
    expect(proposalGeneratorPath()).toBe(PROPOSAL_TEMPLATE_CURRENT);
  });
});
