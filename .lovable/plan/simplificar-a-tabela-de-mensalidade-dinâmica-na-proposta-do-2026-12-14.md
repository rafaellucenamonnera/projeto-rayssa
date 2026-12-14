# Simplificar a tabela de mensalidade dinâmica na proposta do cliente

## Adequação

Na versão da proposta exibida ao cliente, a tabela de mensalidade dinâmica ficará somente com estas três colunas:

1. **Valor pago em campanha mensal** — ou **Valor distribuído em lote no mês**, quando a proposta for somente de Ordem de Pagamento.
2. **Desconto na Mensalidade (%)**.
3. **Valor mensalidade com desconto**.

Serão retiradas da versão do cliente:

- **Valor mensalidade por loja**.
- **Valor campanha por loja**.
- **Valor por loja**.

Os R$ 300 usados como valor-base não aparecerão na proposta do cliente. Não será incluído valor riscado em vermelho.

## Área de construção da proposta

A aba lateral de construção continuará exibindo o valor-base por loja e todas as colunas atuais de apoio ao cálculo, incluindo **Mensalidade por loja**, **Campanha por loja** e **Valor por loja**.

Os cálculos, as faixas editáveis e os demais blocos da mensalidade dinâmica não serão alterados.

## Alcance

- Alterar somente o modelo atual da proposta, usado pelas propostas novas.
- Manter as propostas antigas no modelo congelado, sem qualquer mudança visual.
- Não alterar banco de dados, propostas já salvas ou regras comerciais.

## Detalhes técnicos

- Em `public/gerador-proposta/index.html`, ajustar apenas `discountRowsHtml()`, retirando os três cabeçalhos e as três células correspondentes de cada linha da tabela pública.
- Não alterar o painel do vendedor nem `public/gerador-proposta/dynamic-monthly.js`.
- Não editar `public/gerador-proposta/v1/`.

## Verificação

- Rodar os testes existentes do motor da mensalidade dinâmica.
- Conferir no navegador a proposta nova: a tabela do cliente deve ter exatamente três colunas, enquanto a área lateral mantém os campos e cálculos completos.
- Conferir a impressão/PDF e uma proposta antiga para garantir que o formato anterior permanece intacto.
