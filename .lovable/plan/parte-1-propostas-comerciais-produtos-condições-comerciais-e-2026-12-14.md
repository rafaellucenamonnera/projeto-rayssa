# Parte 1 — Propostas comerciais: produtos, condições comerciais e custo do participante

## Decisões já tomadas

- Só as propostas novas mudam. As 152 já emitidas (14 aceitas) continuam exatamente como o cliente viu.
- O termo "colaborador" é trocado apenas no gerador e no texto da proposta. O Teste Monnera fica como está.

## O que muda para quem usa

### 1. Produtos (seção "3. Produtos da proposta")

| Hoje | Depois | Descrição |
|---|---|---|
| Monnera Light | Monnera Soft | mantém a descrição atual |
| Monnera Campanhas | Monnera Campanhas Varejo | "Gestão de campanhas de incentivo, regras, apuração e pagamentos — Varejo." |
| (novo) | Monnera Campanhas Distribuidor | "Gestão de campanhas de incentivo, regras, apuração e pagamentos — Distribuição." |
| (novo) | Monnera Campanhas Indústria | "Gestão de campanhas de incentivo, regras, apuração e pagamentos — Indústria." |

Os dois produtos novos se comportam como o Monnera Campanhas: mesma caixa de seleção, mesmos campos em "6. Valores por produto", mesmo cálculo de setup. Ordem de Pagamento e Monnera Cross não mudam.

### 2. Seção "CONDIÇÕES COMERCIAIS CNPJs" na proposta

- Título "CONDIÇÕES COMERCIAIS CNPJs", subtítulo "Investimento e regras comerciais".
- Tabela de investimento, uma linha por produto selecionado:
  - Produto
  - Mensalidade: valor por loja centralizado e, no canto inferior esquerdo da célula, em letra menor, "Total: R$ X" (valor por loja × quantidade de CNPJs)
  - Setup de Implantação: como hoje
  - Taxa de Processamento: aparece só quando o tópico 5 estiver em "Cobrada do contratante"; nos demais casos a coluna some
  - Taxa de Transferência: coluna removida sempre
  - Taxa de Boleto: como hoje
  - Cartão Débito Monnera Visa Digital: texto fixo "Gratuito e sem taxa e/ou anuidade"
- Saem os dois cards grandes "Valor mensalidade por CNPJ" e "Valor mensalidade total".
- O card de Setup de implantação e as Observações comerciais continuam.

### 3. Mensalidade dinâmica na proposta

- Tabela com três colunas: "Valor total pago em campanhas", "Desconto na Mensalidade (%)", "Valor mensalidade por CNPJ". Sai "Mensalidade total".
- Os dois parágrafos explicativos viram um só, com o texto exato enviado.
- Bloco "Benefício máximo por volume atingido" reescrito, calculado pelas linhas da tabela:
  - Meta na plataforma: acima de R$ [última linha] pagos em campanhas (com benefício progressivo a partir de R$ [primeira linha], gerando [% da primeira linha]% de desconto na mensalidade).
  - Desconto máximo aplicado: [% da última linha]%
  - Mensalidade por CNPJ com desconto máximo: R$ [valor por CNPJ da última linha]
- Com uma única linha na tabela, o trecho entre parênteses do benefício progressivo é omitido.

### 4. Custo do participante da campanha

- "colaborador" vira "participante da campanha de venda" no gerador e na proposta: opção do tópico 5 ("Debitada do prêmio do participante da campanha de venda"), frase da forma de cobrança e os dois textos da parte jurídica (termo de aceite e pagamento condicionado à anuência).
- Quando o tópico 5 estiver em "Debitada do prêmio do participante da campanha de venda", a proposta mostra um botão em destaque "Custo do Participante da Campanha", que abre uma janela com:
  - Taxa de processamento: 3%
  - Taxa de transferência: R$ 3,40
  - O aviso exato enviado sobre o valor líquido disponível para saque.
- A janela fecha no "x", no Esc e ao clicar fora. No PDF/impressão, o conteúdo aparece como bloco de texto, porque uma janela não abre no papel.
- Com "Cobrada do contratante", o botão não aparece.

## Como as propostas antigas ficam protegidas

```text
proposta salva sem marca de formato  -> abre no modelo antigo (cópia congelada)
proposta salva com formato 2         -> abre no modelo novo
```

- O modelo atual é guardado como cópia congelada e nunca mais é editado.
- Toda proposta emitida a partir da publicação é salva com a marca do formato novo.
- A página pública e a visualização dentro do sistema escolhem o modelo pela marca da proposta.
- Reemitir/substituir uma proposta antiga pelo gerador gera uma proposta no formato novo, com os dados já preenchidos.
- Nenhuma proposta existente é alterada no banco; não há migração.

## Fora do escopo

- Teste Monnera, Painel Comercial, contratos e dossiê.
- Preços, imagens e textos de capa dos produtos existentes.
- Parte 2 em diante da lista de atualizações.

## Pontos que vou assumir (me corrija ao aprovar)

- Os dois produtos novos nascem com os mesmos valores padrão e a mesma imagem do Monnera Campanhas Varejo, e com o mesmo texto longo de apresentação, trocando só o segmento.
- Na janela de custo, 3% e R$ 3,40 ficam fixos como no pedido, mesmo que o vendedor altere as taxas no tópico 6.
- Em proposta só de Ordem de Pagamento, os textos mantêm a variação já existente ("distribuído em lote" no lugar de "pago em campanhas").

## Detalhes técnicos

- `public/gerador-proposta/index.html` (3045 linhas) é o gerador e também o renderizador da proposta pública, via iframe em `src/pages/admin/AdminGeradorProposta.tsx` e `src/pages/PropostaPublica.tsx`.
- Congelar: copiar o arquivo atual para `public/gerador-proposta/v1/index.html` sem mudanças.
- No arquivo novo: `serializeState()` grava `layoutVersion: 2` junto do `productCopyVersion` já existente.
- `PropostaPublica.tsx` e `AdminGeradorProposta.tsx`: escolher o `src` do iframe por `payload.layoutVersion` (ausente → `v1/`); em modo `replace` e em proposta nova, sempre o gerador atual. Regra isolada em uma função pura em `src/lib` com teste (sem marca → antigo; 2 → novo; substituição → novo).
- Chaves internas preservadas: `campaigns` e `light` continuam como chaves (só o título muda); novas chaves `campaignsDistributor` e `campaignsIndustry` em `state.products`, `state.productPricing`, catálogo, imagens e no estado padrão de reset (dois blocos: linhas ~1670 e ~2746). Ao carregar um payload sem as chaves novas, preencher com os padrões para não quebrar.
- Valor interno `processingFeePayer: "colaborador"` permanece; só os rótulos mudam.
- `pricingRowsHtml()` / `pricingHtml()`: colunas condicionais, `colspan` dinâmico, célula de mensalidade com total; remover o `pricing-panel` dos dois cards.
- `discountRowsHtml()`: remover coluna, unificar texto, reescrever bloco de benefício.
- Janela de custo: markup e CSS no próprio HTML, com foco preso, `aria-modal`, e versão estática em `@media print`.
- Conferir no build se algo fora do gerador lê `selectedProducts`/nomes de produto (lista "Propostas emitidas" do card, aceite).

## Verificação

- Teste automatizado da regra de escolha do modelo.
- Na tela: emitir proposta nova com cada opção do tópico 5 e com/sem mensalidade dinâmica; conferir tabela, bloco de benefício, botão e janela; abrir o link público.
- Abrir uma proposta antiga (com "Monnera Campanhas" e a que tem "Monnera Light") e confirmar que está idêntica ao que era.
- Conferir a impressão/PDF da proposta nova.
- Publicar ao final: a mudança só chega ao parceiros.monnera.com.br depois de publicada.
