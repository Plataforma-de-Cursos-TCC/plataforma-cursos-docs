# Pesquisa de mercado

Pesquisa vigente sobre produtos similares à Plataforma de Cursos. Na ordem de precedência do [CONTEXT](../CONTEXT.md), ela fica abaixo das decisões ([docs/adr/](../docs/adr/README.md)) e acima de rascunhos e textos antigos.

## Conteúdo

- [similares/](similares/README.md): 10 fichas de produto (Udemy, Coursera, Khan Academy, edX, Duolingo, Skillshare, Alura, Hotmart, DIO e Rocketseat), mais a síntese:
  - [matriz-comparativa.md](similares/matriz-comparativa.md): os 10 produtos lado a lado nos eixos de análise;
  - [lacunas-e-diferencial.md](similares/lacunas-e-diferencial.md): lacunas do mercado, diferencial da Plataforma de Cursos e insumos para os itens 1, 2 e 3.
- [lgpd.md](lgpd.md): base legal e regulatória da LGPD (Lei nº 13.709/2018), Marco Civil da Internet, ECA e resoluções da ANPD aplicadas à Plataforma de Cursos.
- [cdc.md](cdc.md): Código de Defesa do Consumidor e Decreto nº 7.962/2013 aplicados à matrícula, ao pagamento simulado e à página do curso.
- [direitos-autorais.md](direitos-autorais.md): direitos autorais e responsabilidade da plataforma (LDA, Marco Civil da Internet e Tema 987 do STF) aplicados à Plataforma de Cursos.
- [acessibilidade.md](acessibilidade.md): base legal e normativa de acessibilidade (LBI, Lei nº 13.146/2015, e WCAG 2.2 AA, WAI-ARIA 1.2 e guias WAI) aplicada à Plataforma de Cursos.
- [licencas.md](licencas.md): base legal da Lei do Software (Lei nº 9.609/1998) e licenças das dependências da stack aplicadas à Plataforma de Cursos.
- [anpd-ia.md](anpd-ia.md): orientações da ANPD sobre IA generativa, ECA Digital (Lei nº 15.211/2025 e Decreto nº 12.880/2026), revisão de decisões automatizadas (LGPD, art. 20) e lacunas IA-01 a IA-12 da especificação.
- [interpretacao-juridica.md](interpretacao-juridica.md): decisões de interpretação jurídica para o grupo e o professor (bases legais por dado, menores, agente de pequeno porte na Res. CD/ANPD nº 2/2022, indicação do Encarregado e fundamentação das ADRs 0014 e 0016), com lacunas L01 a L12.
- [fontes.md](fontes.md): todas as fontes com numeração global (F01, F02, ...), sem duplicatas por URL.

## Convenções

- Cada afirmação sobre concorrente leva [Fato] (confirmada na fonte) ou [Inferência] (dedução nossa), seguida do ID da fonte, por exemplo `[Fato][F04]`.
- Os IDs são os de [fontes.md](fontes.md). Ao citar número, preço ou recurso de concorrente em qualquer item da especificação, use o mesmo ID.
- Todas as fontes foram consultadas em 2026-10-07. A data de verificação de cada ficha está no campo `verificado:` do cabeçalho.

## O que ler para cada item

| Item | Arquivo |
|---|---|
| 1 - 3 Objetivos | [lacunas e diferencial](similares/lacunas-e-diferencial.md) |
| 2 - É / Não é / Faz / Não faz | [lacunas e diferencial](similares/lacunas-e-diferencial.md), [matriz](similares/matriz-comparativa.md) |
| 3 - Visão do Produto | [similares](similares/README.md), [matriz](similares/matriz-comparativa.md), [lacunas e diferencial](similares/lacunas-e-diferencial.md) |
| 6 - RFs | [matriz](similares/matriz-comparativa.md) |

## Limitações conhecidas

- **Khan Academy:** nenhuma fonte pôde ser confirmada na consulta. Por isso, todas as afirmações da [ficha](similares/khan-academy.md) estão marcadas como [Inferência]. Reconsultar antes de citar a ficha em um item da especificação.
- **Seções "Não encontrado":** algumas fichas têm essa seção, que lista o que não tem fonte pública (por exemplo, o percentual do Teacher Fund do Skillshare). Esses pontos não devem ser citados como fato.
