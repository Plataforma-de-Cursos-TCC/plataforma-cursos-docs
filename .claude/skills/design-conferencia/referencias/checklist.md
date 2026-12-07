# Checklist dos prints

## Amostra mínima por rodada
- Um quadro `laptop` de cada uma das 8 telas de [docs/telas.md](../../../../docs/telas.md), alternando Claro e Escuro (pelo menos 4 no Escuro além dos pares lado a lado).
- Um quadro `telefone` de cada fluxo (A a D).
- Claro e Escuro do mesmo quadro sempre que a varredura apontar diferença de tamanho (`tamDif`) ou modo.
- Todo quadro citado em achado da varredura.

## O que olhar em todo print
1. **Claro x Escuro lado a lado**: mesmo conteúdo, mesma altura, nenhum bloco branco no Escuro (contêiner com `fills = []`), texto e ícone sobre vídeo em `cor/video-fg`.
2. **Ordem**: na seção, linhas por caso de uso em FB, A, E; na linha, desktop, laptop, tablet, telefone.
3. **Estados por UC**: o fluxo básico e cada fluxo alternativo e de exceção do item 10 têm quadro; vazio, carregando e erro onde a tela lista dados.
4. **Feedback no lugar certo** ([design-system.md](../../../../docs/design-system.md)): erro de campo inline, erro de envio em alerta no cartão, confirmação curta em toast, ação destrutiva ou irreversível em Swal com verbo + objeto.
5. **Sobreposição dentro do quadro**: janela do Tutor de IA, toast e menus não cobrem controles nem linhas clicáveis (o script não vê isso).

## UX e venda
Aplicar a seção 6 de [estudo-design-ui-ux-venda.md](../../../../docs/pesquisas/estudo-design-ui-ux-venda.md) na tela do print: hierarquia e uma ação primária, foco visível, alvo de 44 px, contraste (4,5:1 texto, 3:1 componente), carga cognitiva (coluna única, rótulo visível, sem jargão). Item marcado "depende da seção 9" de [acessibilidade.md](../../../../pesquisa/acessibilidade.md) vira pendência, não achado, enquanto o grupo não decidir.
