---
id: telas
titulo: "Inventário e status das telas"
tipo: documento-projeto
status: vigente
atualizado: 2026-12-07
relacionados: [design-system, adr-0020]
---
# Inventário e status das telas

Estados possíveis: rascunho, em revisão, aprovada, implementada. A direção visual está aprovada pela [ADR-0020](adr/0020-design-system-institucional-confiavel.md); as telas abaixo ainda serão redesenhadas no Figma (fonte das telas, seção 8.6 do [design system](design-system.md)). O inventário completo, com estados (vazio, erro, carregando), alertas, toasts e modais, sai no plano da biblioteca e das telas.

| Tela | Caso de uso | Situação hoje | Próximo passo |
|---|---|---|---|
| 1. Login | UC005 | alta fidelidade em JPEG, em revisão | redesenhar no Figma |
| 2. Página do curso | UC003 | alta fidelidade em JPEG, em revisão | redesenhar no Figma |
| 3. Aula e chat com Tutor de IA | UC001, UC009 | alta fidelidade em JPEG, em revisão; tela de teste da ADR-0020 já desenhada | redesenhar no Figma |
| 4. Responder quiz | UC002 | alta fidelidade em JPEG, em revisão | redesenhar no Figma |
| 5. Cadastrar curso | UC006 | alta fidelidade em JPEG, em revisão | redesenhar no Figma |
| 6. Cadastrar quiz com gabarito | UC004 | alta fidelidade em JPEG, em revisão | redesenhar no Figma |
| 7. Dashboard com filtro | UC007 | alta fidelidade em JPEG, em revisão | redesenhar no Figma |
| 8. Gerenciar usuários | UC008 | alta fidelidade em JPEG, em revisão | redesenhar no Figma |

## Andamento do redesenho no Figma (2026-12-03)

| Parte | Situação |
|---|---|
| Biblioteca de componentes, ícones Phosphor e tokens (seções 8.7 e 8.9 do design system) | concluída, em revisão |
| Estados do item 10 em desktop (1440) e laptop (1280), tema claro | feitos e auditados, aguardando a aprovação do Lucas (G7) |
| Tablet (768) e telefone (390), tema claro | feitos; rodadas G8, G9 e G10 aplicadas, aguardando a revisão do Lucas (G10b); escuro regenerado na E5; pendências em [pendencias-g8.md](pendencias-g8.md) |
| Tema escuro | regenerado por clone do Claro (G11), conferido por amostra; reações do protótipo remapeadas; os quatro fluxos ficam na página única `Protótipo` |
| Protótipo navegável (6A: cabeçalho, caminho feliz, X do Swal com BACK, pontos de partida; spike 6B de `matriculado`) e movimento nos componentes (6C) | feitos; falta generalizar 6B, overlay de toast e Swal e o marco M5 |
| Vídeos de evidência (E8) | concluído: quatro MP4, um por fluxo, tema Claro, na [Release `evidencias-figma-g11`](https://github.com/Plataforma-de-Cursos-TCC/plataforma-cursos-docs/releases/tag/evidencias-figma-g11); a timeline de cada um fica na página `Vídeos` do Figma |
| Exportação dos PNG para o item 10 e remoção dos HTML | concluído |
| Achados C01 a C14 da [conferência de 06/12/2026](conferencias/2026-12-06-design.md) | corrigidos no Figma (#214); segunda rodada e pendências em [2026-12-07](conferencias/2026-12-07-design.md) |

Os protótipos HTML foram removidos; os PNG do item 10 saem do Figma por `scripts/export_figma.py`.

## Ligações

- [Design system](design-system.md)
- [ADR-0020](adr/0020-design-system-institucional-confiavel.md)
- [Pesquisa de referências](pesquisas/design-referencias.md)
