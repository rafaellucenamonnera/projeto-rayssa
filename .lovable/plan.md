# Excluir faixas e expandir a tabela da mensalidade dinâmica

## Objetivo

Na área de construção da proposta, permitir que o vendedor remova as faixas de desconto que não deseja usar e visualize a tabela inteira sem ficar espremido na coluna esquerda.

## O que muda

### 1. Excluir linhas da tabela

- Cada faixa de 10% a 100% terá um botão **“X”** antes do percentual, com nome acessível como “Excluir faixa de 50%”.
- Ao clicar no “X”, aquela linha sai imediatamente da tabela de construção e da proposta apresentada ao cliente.
- As outras linhas mantêm seus percentuais, valores digitados e resultados; exclusão não significa colocar zero nem recalcular as demais faixas com outra regra.
- O bloco “Benefício máximo por volume atingido” passa a considerar somente as linhas restantes que tenham valor de campanha preenchido.
- Se todas as linhas forem removidas, a tabela e o bloco de benefício não aparecem na proposta do cliente.
- A escolha fica separada por cenário (“+ 10 lojas”, “- 10 lojas” e “dist/ind”) e é gravada ao usar “Salvar e gerar link”.

### 2. Expandir a área de construção

- A seção **“5. Política comercial da proposta”**, onde fica a mensalidade dinâmica, terá um controle **“Expandir tabela”**.
- Ao clicar, a área de construção ocupa a largura da tela, permitindo ver todas as colunas da tabela sem a rolagem horizontal causada pelo espaço atual de 320–430 px.
- Um botão **“Fechar expansão”** e a tecla **Esc** retornam à visualização dividida entre construção e proposta.
- A expansão não altera valores, não salva sozinha e não muda a página pública da proposta.

## O que permanece igual

- Fórmulas, cenários, valores padrão e colunas da mensalidade dinâmica.
- Tabela do cliente com apenas três colunas: campanha mensal, desconto e mensalidade com desconto.
- Modelo congelado das propostas antigas em `public/gerador-proposta/v1/`; nenhum arquivo dessa pasta será alterado.
- Propostas já salvas sem registro de linhas excluídas continuam mostrando todas as faixas preenchidas, como hoje.
- Nenhuma mudança no Painel Comercial, nos leads ou em tabelas do banco.

## Detalhes técnicos

- Alterar o modelo atual em `public/gerador-proposta/index.html`: botão de exclusão por linha, estado expandido da área de edição, estilos e eventos de clique/teclado.
- Em `public/gerador-proposta/dynamic-monthly.js`, acrescentar ao estado de cada cenário uma lista de percentuais excluídos. O motor marcará essas linhas sem apagar seus valores, evitando deslocamento dos índices de `campaign` e preservando os dados no payload.
- Editor e proposta filtrarão as linhas excluídas pela identificação estável do percentual, não pela posição depois da exclusão.
- Payloads antigos sem essa lista serão tratados como “nenhuma linha excluída”. Não haverá migração nem nova versão de layout, pois a mudança visual é no editor e o formato da proposta existente permanece compatível.
- Atualizar `src/lib/dynamicMonthly.test.ts` com testes de exclusão, preservação dos valores e compatibilidade com estados antigos.

## Verificação

- Excluir uma faixa preenchida e confirmar que ela some da construção e da proposta, sem mudar as demais.
- Conferir o texto de benefício com a primeira e a última faixa restantes e o comportamento quando todas forem removidas.
- Alternar entre os três cenários e confirmar que cada um conserva suas próprias exclusões.
- Expandir, editar, fechar com botão e com Esc; conferir a tabela completa e a volta à tela dividida.
- Verificar impressão/PDF e uma proposta antiga no modelo congelado.
- Rodar os testes da mensalidade dinâmica e a verificação de build antes de concluir.
