---
id: adr-0020
titulo: "ADR-0020 — Design system Institucional Confiável mantido, com tokens fechados e o Figma como fonte"
tipo: decisao
decisao: D20
status: aceita
data: 2026-12-02
decisor: Grupo
itens_template: [10]
areas: [A, B, C, D]
relacionados: [design-system, pesquisa-design-referencias, adr-0005]
---
# ADR-0020 — Design system Institucional Confiável mantido, com tokens fechados e o Figma como fonte

- **Status:** aceita · **Data:** 02/12/2026 · **Decisor:** Grupo

## Contexto

- O [design system](../design-system.md) vinha de 16 protótipos, com valores estimados de imagem JPEG, sem arquivo de origem, sem cor de aviso e com duas falhas de contraste no escuro.
- Antes de redesenhar as telas no Figma, o sistema foi reavaliado do zero contra referências reais ([pesquisa](../pesquisas/design-referencias.md)): plataformas de curso, dashboards, chat de IA e design systems públicos.
- Três direções foram desenhadas na mesma tela de teste (Aula com Tutor de IA, claro e escuro) e todos os pares de cor passaram em AA: A teal "Institucional Confiável" (controle), B azul com Inter única e C violeta com Plus Jakarta Sans.

## Opções consideradas

- **A, Institucional Confiável (teal, Source Serif 4 + Inter, raio 8):** mantém a identidade já usada nos protótipos e na especificação. Escolhida.
- **B, Azul Acadêmico (Inter única, raio 10):** acompanha a convenção do nicho (Coursera, Khan), mas apaga a identidade atual. Descartada.
- **C, Violeta Vivo (Jakarta + Inter, raio 14):** mais jovem e próxima de Rocketseat e Udemy, menos institucional. Descartada.

## Decisão

1. Fica o design system **Institucional Confiável**: teal como cor principal, Source Serif 4 em títulos e Inter no resto, base shadcn/ui, raio de 8 px em controles e 12 px em cartões.
2. Os tokens do [design-system.md](../design-system.md) passam de estimativa a decisão, com as correções de contraste do escuro, os tokens `warning`, `info` e `ai` nos dois temas e as regras de foco, erro e desabilitado.
3. Meta de acessibilidade: WCAG 2.2 AA nos dois temas, alvo de toque de 44 px e estado nunca só por cor.
4. O **Figma** passa a ser a fonte das telas e dos tokens (variáveis com modos Claro e Escuro). Os protótipos HTML serão descartados e as imagens do item 10 serão exportadas do Figma depois de finalizado; até lá os arquivos atuais continuam no repositório.
5. Alerta, toast, modal de confirmação e banner entram na biblioteca de componentes; toast só confirma ação não bloqueante, erro que exige ação fica em mensagem persistente e erro de campo fica no campo.

## Consequências

- A identidade visual do RA1 e do RA2 não muda; o redesenho refina e completa o sistema (estados, feedback, escuro).
- O tema escuro passa a ter tokens próprios validados, e o token `--warning` deixa de ser provisório.
- Trocar de direção depois custa o retrabalho de variáveis e componentes no Figma; por isso a escolha foi feita antes da biblioteca.
- A etapa seguinte (biblioteca, telas A a D, protótipo navegável, exportação e troca das imagens do item 10 e do DOCX) tem plano próprio.
