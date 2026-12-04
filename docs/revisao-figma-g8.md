---
id: revisao-figma-g8
titulo: "Mapa de ajustes do G8 (tablet e telefone) no Figma"
tipo: documento-projeto
status: rascunho
atualizado: 2026-12-03
relacionados: [telas, design-system, adr-0020]
---
# Mapa de ajustes do G8 (tablet e telefone) no Figma

Origem: revisão do Lucas sobre as telas de tablet (768) e telefone (390) do tema claro, em 2026-12-03. Este documento só mapeia; nada foi alterado no Figma. A ordem de execução e o plano saem depois da aprovação deste mapa.

Convenções: `UCxxx-xx-n` é o nome do quadro. Onde o texto do Lucas deixou dúvida de qual quadro, está marcado **(confirmar)**.

## 1. Regras transversais (viram padrão do design system)

| # | Regra | Vale para | Observação |
|---|---|---|---|
| R1 | Menus e cartões únicos (entrar, cadastro, recuperar senha) ficam centralizados na tela | tablet e telefone | Largura do cartão igual em todos os quadros de acesso, tomando como referência UC005-FB-1, UC005-E1-1, E2-1, E3-1 e E4-1. Vale também dos UC005 até UC011-E4-1 e para os que vêm depois **(confirmar o texto "abaixo do UC011 E4.1")** |
| R2 | Alertas de sucesso e informação viram toast no canto superior direito, logo abaixo do cabeçalho | desktop, laptop, tablet e telefone | Substitui o toast no canto inferior direito e o banner empurrando o conteúdo. Fecha sozinho (`AFTER_TIMEOUT` + `CLOSE`) |
| R3 | Nenhum aviso desloca conteúdo. Banner inline acima de tabela ou formulário sai | todos | Aviso passa a ser toast (R2), Swal (R4) ou erro do próprio campo |
| R4 | Ação bloqueada, não permitida, erro que exige decisão e confirmação destrutiva viram Swal (modal) centralizado | todos | Resposta à pergunta "o que acha?": concordo. Regra proposta: **toast** = resultado de ação (salvo, publicado, bloqueado, excluído); **Swal** = bloqueio, falha, "não é possível" e confirmação de exclusão; **inline no campo** = validação |
| R5 | Modais informativos e de formulário (novo quiz, nova aula, novo curso, resumo do pagamento) usam a tela inteira e ficam centralizados. Só os modais de conta (entrar, recuperar senha) ficam pequenos | todos | UC004-E1-1 tablet hoje aparece colado ao topo |
| R6 | No telefone, linhas de tabela viram cartão com o status na borda superior direita e botões 50/50 lado a lado; botão sozinho fica 100% | telefone | Referência visual: print de lista com chips "Pgto. aprovado" e "Ativo" na borda superior direita do cartão |
| R7 | Botão de ação principal e de avanço sempre à direita; secundárias à esquerda do principal. Telefone: dois botões 50/50, um botão 100%, Swal com botões um embaixo do outro **(confirmar este último)** | todos | Detalhe do quiz na seção 4 |
| R8 | Modo claro e escuro lado a lado no Figma, não um embaixo do outro | todas as páginas | Muda o layout de seções: dispositivos em linha continuam, tema vira bloco ao lado. Afeta E5 (escuro) e o espaçamento atual |
| R9 | Ícones dentro de campos (calendário nas datas, etc.) | todos | Decidir a lista (seção 6) |
| R10 | Vídeo sempre em 16:9. Tela cheia coloca o vídeo na horizontal (usuário gira o telefone) | player | Botões de legenda e tela cheia ficam |
| R11 | Swal e modais nunca saem da largura do telefone | telefone | Hoje cortados à direita em UC006-A2-1, UC006-E2-1 e UC015-A2-1; varrer todos os telefones |
| R12 | Coluna de cabeçalho da tabela alinhada com os valores abaixo | tablet | Status está deslocado para a esquerda em UC006-E4-1 e UC015-FB-1 |

## 2. Fluxo A (acesso e conta)

| Quadro | Ajuste | Regras |
|---|---|---|
| UC013-FB-1 | Criar versão de **Instrutor** com todos os campos ativos: mini biografia, link e alterar senha. Hoje só existe a do usuário sem biografia e link, então "alterar senha" aparece mais acima | novo estado |
| UC013-FB-1 tablet e telefone | Dividir em 2 colunas e conferir com todos os campos ativos. Avatar redondo (hoje esticado) | |
| UC013-FB-1 tablet | "Tema" fica ao lado do avatar e sobra espaço; rever junto com as 2 colunas | |
| UC013-FB-2 **(confirmar: texto cita "UC03FB2")** | "Alterações salvas" vira toast superior direito, abaixo do cabeçalho, em tablet, telefone e também desktop e laptop | R2 |
| UC005 a UC011-E4-1 tablet e telefone | Cartão de entrar e demais cartões únicos centralizados, mesma largura entre si | R1 |
| Todos os alertas do fluxo A | Passam para o canto superior direito | R2 |

## 3. Fluxo B (autoria do instrutor)

### 3.1 Defeitos meus a corrigir (não vieram do Lucas)

Ao rever os prints encontrei erros de conteúdo nos telefones de cartão que eu gerei a partir da `Linha de gestão`:

| Quadro | Defeito |
|---|---|
| UC006-FB-1 telefone | Segundo cartão repete "Fundamentos de Pesquisa com Usuários"; o tablet mostra "Prototipação de Interfaces" |
| UC014-FB-1 telefone | Cartões mostram título de curso e status "Publicado" no lugar de módulos |
| UC015-FB-1 e UC015-FB-7 telefone | Cartões mostram "Fundamentos de Pesquisa com Usuários" no lugar das aulas ("Objetivos da pesquisa", "Roteiro de entrevista", "Recrutamento de participantes"); aula sem status deixa espaço vazio |

Causa provável: o texto do cartão não foi ligado ao texto da linha de origem. Corrigir na reconstrução do componente (R6).

### 3.2 Ajustes pedidos

| Quadro | Ajuste | Regras |
|---|---|---|
| UC006-E4-1 (tablet e telefone) | "Publicação bloqueada" não pode empurrar a tabela. O Lucas pediu duas coisas: Swal (primeira frase) e alerta no canto superior direito (depois). **Pendente de decisão**: sugiro Swal, por ser bloqueio | R3, R4 |
| UC006-E4-1 tablet | Coluna Status desalinhada | R12 |
| UC006-FB-2 | Campo "Capa do curso" ganha tela de recorte como a da foto de perfil (UC013): proporção 16:9, mas aceita outras imagens e deixa o usuário ajustar e recortar. Pede **novo estado** de recorte | novo estado |
| UC006-FB-1, UC006-A2-1, UC006-E2-1 telefone | Cartões com status na borda superior direita e botões 50/50 | R6 |
| UC006-A2-1 telefone | Swal "Excluir curso" cortado à direita | R11 |
| UC006-E2-1 telefone | Swal "Não é possível excluir" cortado à direita; botões um embaixo do outro **(confirmar a que a frase "Ajustar os botões pra ficarem um embaixo do outro" se refere; li como botões do Swal no telefone)** | R7, R11 |
| UC014-FB-1 | Desktop, laptop e tablet não têm coluna de status e nem precisam: módulos não têm status. Só o telefone mostra status, por erro (ver 3.1). **Decidir**: módulos sem status em todos os dispositivos | |
| UC015-FB-1 telefone | Botões "Novo quiz" e "Nova aula" saem da tela (cortado à direita). Cartões com status na borda superior direita e botões ajustados | R6 |
| UC015-FB-1 tablet | Coluna Status desalinhada | R12 |
| UC015-FB-7 tablet e telefone | Pílula "Transcrevendo" quebra ("Transcreve ndo" no tablet): texto inteiro em uma linha | |
| UC015-FB-6 | Adicionar **prévia do vídeo** carregado. Limite (tamanho e formato) visível desde o início, não só durante o envio. Valor do limite vem do caso de uso da área B | novo estado |
| UC015-E2-1 | Erro "Falha no envio" vira Swal | R4 |
| UC015-A2-1 telefone | Swal de exclusão da aula cortado à direita | R11 |
| UC004-FB-3 | "Adicionar pergunta" sai do cartão do enunciado e fica fora, abaixo; "Adicionar alternativa" continua dentro da pergunta | |
| UC004-FB-3 telefone | Em cada alternativa, botão "Remover" vira só o ícone de lixeira (texto da alternativa "Alternativa 1" hoje quebra em duas linhas). "Salvar como rascunho" e "Salvar quiz" ficam um embaixo do outro, 100% | R6, R7 |
| UC004-A2-1 | "Rascunho salvo" sai de dentro do modal e vira toast superior direito. Mesmo para "Quiz publicado", "Notas preservadas" e "Módulo não encontrado" (quadros a identificar na varredura) | R2 |
| UC004-E1-1 tablet | Modal "Novo quiz" fica centralizado e usa a tela, conforme R5 | R5 |

## 4. Fluxo C (aprendizagem do aluno)

| Quadro | Ajuste | Regras |
|---|---|---|
| UC003-FB-1 desktop e laptop | Chip "Prévia" corta a borda do cartão do módulo: colocar dentro | |
| UC003-FB-1 tablet | Chip "Prévia" já está certo; mover para dentro também, por consistência | |
| UC003-FB-1 telefone | Status do módulo e da aula/curso na borda superior direita. Título do módulo inteiro; embaixo, status ("Bloqueado") e duração em minutos como descrição | R6 |
| UC003-FB-1 | "O que a matrícula libera": dois cartões, um embaixo do outro (telefone certo; tablet **confirmar**) | |
| UC003-FB-1 e UC009 | **Tutor de IA, dois modos para teste**: (a) cartão embutido na página, como hoje; (b) botão que abre o chat (folha ou tela cheia). Montar os dois em tablet e telefone e comparar. Pode virar regra por dispositivo | novo componente |
| UC020-FB-1 telefone | Busca 100% e categoria 100%, uma embaixo da outra. Cartões de curso hoje sobrepostos: reorganizar com mais espaço; testar também disposição horizontal (capa à esquerda, texto à direita). Corrigir paginação (cortada) | |
| UC020-E1-1 telefone | Estado vazio: título "Nenhum curso disponível no momento" sobrepõe a descrição; ajustar | |
| UC003-FB-2 tablet e telefone | Aumentar espaço entre a descrição e o botão "Continuar". Telefone: botão 100% | R7 |
| UC019-FB-1 tablet | Fundo escurecido (elevação) cobre só uma faixa no meio; deve cobrir a tela toda. Rever o modal "Resumo do pagamento" | R5 |
| UC019-FB-1 telefone | Modal está de ponta cabeça (ícone, textos e botões invertidos); o fundo escurecido está certo | R5 |
| UC019-FB-2 e UC019-E2-1 | Mesma correção do UC019-FB-1 | |
| Quizzes (UC002-FB-1 e UC002-A1-2, todos os dispositivos) | Enviar respostas à direita, Salvar rascunho logo à esquerda dele (também no bloco da direita). Refazer quiz e Voltar ao curso agrupados à esquerda | R7 |
| Quizzes telefone | Enviar respostas e Salvar rascunho 50/50; Refazer quiz e Voltar ao curso 50/50. Um botão só: 100% | R7 |
| UC009 (player) | Vídeo sempre 16:9 fora da tela cheia; tela cheia vira horizontal | R10 |
| UC009-FB-1 telefone | O botão fixo "Tutor de IA" cobre o canto do último item (aceito antes); resolvido em parte pelo modo (b) do Tutor | |
| UC009-E2-1 telefone | Aviso "Não foi possível carregar o vídeo" e a descrição se sobrepõem: ajustar | |
| Página Fluxo C | Quadros muito abaixo na página: reposicionar para cima, para o protótipo não ficar no fim | layout |

## 5. Fluxo D (tutor, analytics e administração)

| Quadro | Ajuste | Regras |
|---|---|---|
| UC007-E1-1 | Remover o banner "Intervalo inválido" no topo; fica só o erro no campo "Data final" | R3 |
| UC007-FB-1 tablet | KPIs em 3 colunas. Filtros (data inicial, data final, curso) numa única linha | |
| UC007-FB-1 telefone | KPIs num slider, um cartão por vez. Data inicial e data final na mesma linha; curso embaixo | |
| UC008-FB-3 | "Usuário bloqueado" vira toast superior direito, não cartão sobre a lista | R2 |
| UC008-E1-1 | "Ação não permitida" (bloquear a própria conta) vira Swal centralizado | R4 |
| UC008-E2-1 **(confirmar)** | "Registro indisponível": "mesma coisa", Swal centralizado | R4 |
| UC008-E3-1 **(confirmar)** | "Ação não permitida" ao alterar o próprio perfil: "mesma coisa", Swal. O Lucas listou duas respostas ("mesma coisa" e "como é confirmação, toast") para três quadros; assumi E2-1 e E3-1 como Swal e UC018-FB-2 como toast | R4 |
| UC018-FB-2 | "Usuário excluído" (confirmação) vira toast superior direito | R2 |
| UC008-FB-1 tablet e telefone | Cartões estão quase certos. Função (Administrador) e status (Ativo) vão para a borda superior direita do cartão | R6 |
| UC008-FB-1 telefone | Campo de busca e filtro de perfil, 100% de largura, um embaixo do outro (placeholder hoje quebra em 3 linhas) | |

## 6. Ícones em campos (pedido geral)

Lista proposta para decidir, usando os ícones Phosphor já na biblioteca:

| Campo | Ícone |
|---|---|
| Datas (UC007) | calendário |
| Busca | lupa (já existe) |
| E-mail | envelope |
| Senha | olho (já existe) |
| Seleção (curso, categoria, perfil) | seta para baixo (já existe) |
| Upload (vídeo, capa) | upload (já existe) |
| Preço (UC006-FB-2) | cifrão ou prefixo "R$" |

Pergunta aberta: quais campos além do de data entram.

## 7. Impacto no plano

**Componentes novos ou alterados**: toast superior direito (R2), Swal com variantes de largura e botões empilhados (R4, R7, R11), cartão de gestão no telefone com status no canto e botões 50/50 (R6), recorte de imagem 16:9, prévia de vídeo, slider de KPIs, folha de chat do Tutor, campo com ícone, cartão centralizado de acesso.

**Quadros novos** (fora da lista de 132 estados do item 10; definir nome, por exemplo sufixo `b`): UC013-FB-1 versão instrutor, recorte de capa (UC006-FB-2), prévia de vídeo (UC015-FB-6, pode ser ajuste do mesmo quadro), Tutor de IA em modo chat aberto, UC009 e UC003 em duas variantes de Tutor.

**Efeito em etapas já feitas**: R2 e R3 alteram também desktop e laptop (que o G7 já aprovou); R8 muda o layout das seções e da E5 (escuro). Reabrir G7 só para esses itens.

**Ordem sugerida**
1. Decisões das perguntas abertas abaixo.
2. Componentes transversais: toast, Swal responsivo, cartão de gestão do telefone, campo com ícone, cartão de acesso centralizado, folha de chat.
3. Correção dos defeitos 3.1 e dos modais cortados e invertidos (R11, UC019).
4. Aplicação por área, por worker, com lista fechada de quadros.
5. R8 (claro e escuro lado a lado) antes da E5, para o escuro já nascer na posição final.
6. Novo G8 por área.

## 8. Decisões do Lucas (2026-12-03)

1. UC006-E4-1 "Publicação bloqueada": Swal.
2. O toast de alterações salvas é do UC003-FB-2 (Matrícula realizada), em todos os dispositivos; UC013-FB-2 segue a mesma regra de toast.
3. UC008-E1-1, E2-1 e E3-1: Swal. UC008-FB-3 e UC018-FB-2: toast.
4. Swal sempre com botões lado a lado, em qualquer dispositivo (cancela o empilhamento da R7 para Swal).
5. UC014-FB-1: módulos sem status em desktop, laptop e tablet; telefone mantém o status.
6. "O que a matrícula libera" em dois cartões empilhados (Sem matrícula em cima, Com matrícula embaixo): só no telefone.
7. Tutor de IA, dois modos para teste: (a) chat aberto ao lado da página; (b) chat dentro da página, como hoje.
8. Ícones em campos: lista da seção 6, em todos os campos do projeto.
9. Quadros novos (fora dos 132 estados do item 10): mesmo UC e fluxo com sufixo de letra, por exemplo `UC013-FB-1b / laptop`; entram no item 10 depois.
10. Limite do vídeo (UC015-FB-6) sempre visível antes do envio.

Pendências que surgirem na execução ficam em [pendencias-g8.md](pendencias-g8.md).

## Ligações

- [Inventário e status das telas](telas.md)
- [Design system](design-system.md)
- [ADR-0020](adr/0020-design-system-institucional-confiavel.md)
