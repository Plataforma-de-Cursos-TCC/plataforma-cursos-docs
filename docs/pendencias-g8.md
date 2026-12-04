---
id: pendencias-g8
titulo: "Pendências e dúvidas da leva de ajustes do G8"
tipo: documento-projeto
status: rascunho
atualizado: 2026-12-04
relacionados: [revisao-figma-g8, telas]
---
# Pendências e dúvidas da leva de ajustes do G8

Tudo que ficar inconclusivo, ambíguo ou não executado durante a leva entra aqui, com o padrão que foi aplicado. O Lucas responde ao final.

| # | Quadro ou componente | O que faltou ou ficou ambíguo | Padrão aplicado | Opções | Resposta do Lucas |
|---|---|---|---|---|---|
| 1 | UC014-FB-1 telefone | Módulo não tem status no modelo; o telefone deve manter um chip | Chip com o estado do módulo (Publicado), canto superior direito | manter chip, remover chip, mostrar nº de aulas | ok |
| 2 | UC003-FB-1 tablet | "Matrícula libera" em dois cartões: valeu só para o telefone | Tablet mantém 2 colunas | empilhar também no tablet | tablet em 2 colunas; empilha só no telefone |
| 3 | UC004-A2-1 e afins | Quadros "Quiz publicado", "Notas preservadas" e "Módulo não encontrado" não identificados pelo ID no texto | Identificar pelo título do quadro na varredura | | Swal com botão "Ver quiz" (aplicado no UC004-FB-7) |
| 4 | Tutor de IA, modo (a) | "Ao lado da página": painel lateral à direita no desktop/laptop/tablet; no telefone vira tela cheia | Painel lateral; tela cheia no telefone | folha da base | ok (chat novo, G9) |
| 5 | UC015-FB-6 | Valor do limite do vídeo | "MP4 ou WebM, até 500 MB." (RNF018, `area-b.md` R-2) | confirmar o valor | confirmado, 500 MB |
| 6 | Player de aula | Altura 16:9 não fica travada (`targetAspectRatio` é só leitura em quadro); instâncias não mudam de altura | Altura calculada na largura de cada dispositivo; tela cheia só em UC009-FB-1c telefone | travar por componente | sempre 16:9; tela cheia nos 4 dispositivos (aplicado) |
| 7 | UC001/UC009 modo (a) | Tutor ao lado da página só em tablet e telefone | Desktop e laptop mantêm o modo (b) | montar o (a) também no desktop | resolvido pelo chat novo |
| 8 | Alertas contextuais | UC002-A1-1/A1-2, UC009-A4-1, UC001-E1/E2/E3, UC007-E2-1 e UC010-E2-1 continuam como alerta de página | Mantidos (informação de estado, não resultado de ação) | virar estado vazio, toast ou Swal | ok |
| 9 | Descrição nos cartões de gestão (telefone) | Linhas de tabela não têm descrição; o texto "Descrição do item" foi ocultado nos cartões | Cartão sem descrição | definir o texto (ex.: nº de aulas) | não agora |
| 10 | UC006-FB-2b telefone | Instância do Modal de recorte foi desanexada para caber em 358 | Mantido desanexado | criar variante telefone no componente | criar variante telefone (feito) |
| 11 | Campo | O texto de ajuda padrão "Use o e-mail institucional." aparece em qualquer uso | Desligado nas barras novas | corrigir o padrão do Campo | qualquer e-mail é válido; placeholder nome@email.com (feito) |
| 12 | Botão Bloquear | Não existe alternância Desbloquear no cartão de usuário | Texto fixo "Bloquear" | propriedade de texto | variante Estado ativo/bloqueado (feito) |
| 13 | Modal Avaliar curso (UC010) | Modal de formulário com 480 no tablet, não 720 | Mantido | trocar para grande (720) | mantém |
| 14 | Escuro | Componentes novos (Toast, Swal, Painel do Tutor, Carrossel) não foram conferidos no escuro | Conferir na E5 | | conferir na E5 |
| 15 | Fluxo C, UC003-FB-2 e UC003-E1-1 telefone | Cartões da página do curso não replicados (estrutura diferente) | Mantidos | conferir | mantém |
| 16 | Quadros `chat-fechado` e `chat-fechado-esquerda` (UC001-FB-1) | Variantes antigas, fora da contagem de 43 | Mantidas em linhas próprias | decidir se ficam | absorvido pelo chat novo |
| 17 | Sessão Figma | Workers criaram sessões próprias (o id do orquestrador foi recusado) | Sem efeito no arquivo | | ok |
| 18 | Lista de usuários, status "Bloqueado" | A etiqueta Bloqueado aparece em verde (mesma cor de Ativo) | Mantida | trocar para `danger` | trocar para danger (feito) |
| 19 | UC013-FB-1b e UC013-E3-1 | Cabeçalho mostra o botão "Entrar" em vez do avatar do usuário logado | Mantido (cópia do quadro original de acesso) | trocar para o cabeçalho do Instrutor | cabeçalho do Instrutor logado (feito) |

## Novas pendências do G9

| # | Quadro ou componente | O que faltou ou ficou ambíguo | Padrão aplicado | Resposta do Lucas |
|---|---|---|---|---|
| 20 | Swal no telefone | G8 dizia "sempre lado a lado"; G9 manda empilhar com dois botões | Empilhado no telefone (G9) | Empilhado no telefone (aplicado) |
| 21 | Botão X do Swal | 32 px, abaixo do alvo de 44 px | Mantido 32 | OK |
| 22 | Chat do Tutor v2 | Expandido tem ~383 px, não metade da tela; ícone arrows-in ausente (placeholder arrows-out-simple) | Mantido | OK |
| 23 | UC001-FB-1b tablet e telefone | Ainda com Painel do Tutor | Mantido (modo b embutido) | Acredito que já foi excluído (conferido no G11) |
| 24 | Player tela cheia no telefone | 844 de largura em telefone deitado; UC009-FB-1c telefone com 6 nós acima de 390 | Mantido | OK |
| 25 | Cartões do telefone | Brief pede raio 20; arquivo usa 12 | Raio 12 | OK |
| 26 | UC003/UC019 telefone, "Com matrícula" | Perdeu o contorno verde de destaque | Sem destaque | Igual ao desktop, laptop e tablet, só em uma coluna (aplicado) |
| 27 | UC010 telefones | Moldura dupla e aba cortada, fora do brief | Não tocado | Pediu explicação. Moldura dupla: o cartão aparecia dentro de outro contorno no quadro de telefone; aba cortada: a aba de status passava da borda do cartão e era clipada. Resolvido pela 45 (chip na linha do título, sem aba) |
| 28 | UC015-A1-1 prévia | Nome do arquivo repete o do campo Vídeo | Mantido | Sem problema; será uma prévia quando o vídeo for enviado |
| 29 | UC004-A1-1 telefone | Banner "Notas preservadas" não tratado; link do "Ver quiz" não modelado | Mantido | Precisamos modelar (feito: Swal com "Ver quiz") |
| 30 | UC008/UC018 | Aluno em `Tipo=neutra` também em desktop e laptop; UC007-E1-1 e Swal UC018-FB-1 sem print | Mantido | Sim, é o status de perfil (Aluno, Instrutor, Administrador); já corrigido. Resta só UC007-E1-1 e Swal UC018-FB-1 sem print |
| 31 | Texto de chips e Swal telefone | Título/texto da variante telefone não ligam a propriedades (limite da API) | Override direto | Criar propriedades só para o telefone (feito: Modal `Título (telefone)` e `Texto (telefone)`; chips expostos como `Rótulo` nos cartões) |
| 32 | Escuro | Componentes novos (aba de status, Chat v2, Swal X) não conferidos no escuro | Conferir na E5 | Vamos conferir (conferido por amostra no G11) |

## Novas pendências do G10

| # | Quadro ou componente | O que faltou ou ficou ambíguo | Padrão aplicado | Resposta do Lucas |
|---|---|---|---|---|
| 33 | Escuro do Fluxo C (UC001 e chat-fechado) | Quadros escuros dos UC001 apagados com o Tutor antigo | Regerados na E5 a partir do claro | Acredito que está certo: o layout mudou e o escuro precisou ser regerado (confirmado) |
| 34 | UC001 telefone | Quadros viraram 390x844 (chat em tela cheia), sem a página atrás visível | Tela cheia | OK |
| 35 | Convite do Tutor | Tempo até o convite aparecer não definido | Sugestão: 60 s sem interação, a validar | OK |
| 36 | UC009-FB-1b/1d | Usam o Chat v2; conferir texto por estado | Mantido | Vamos conferir (conferido) |
| 37 | Chat v2 telefone, fechado | Botão circular (sem rótulo) em vez da pílula | FAB de 52 | Botão com nome primeiro e só o ícone depois, 5 a 10 s (aplicado: 8 s) |

## Novas pendências do E6

| # | Quadro ou componente | O que faltou ou ficou ambíguo | Padrão aplicado | Resposta do Lucas |
|---|---|---|---|---|
| 38 | Links entre fluxos | `NAVIGATE` só vale na mesma página; link do cabeçalho para outro fluxo não liga | Só dentro do fluxo | Juntar tudo em uma página com seções (feito: página `Protótipo`) |
| 39 | Toast e Swal | Sem `OVERLAY`; toast não fecha sozinho (exigiria quadro sem toast) | Estados separados; X do Swal com `BACK` | OK |
| 40 | Variáveis de protótipo | Só `matriculado` está ligada (UC003-FB-1, UC003-A2-1 e UC019-FB-2, 4 dispositivos, Claro e Escuro). Perfil, aula concluída, quiz e tentativas ficaram fora: sem tela que consuma a variável no mesmo fluxo, o valor não mudaria nada | Perfil por ponto de partida (um por perfil); demais variáveis só se o Lucas pedir | Seguir a recomendação: perfil por ponto de partida, demais variáveis só se o Lucas pedir |
| 41 | Esqueleto `linha` | A API não grava keyframe em variante que é o próprio componente | Sem animação | OK, Esqueleto `linha` segue sem animação |
| 42 | Botão `carregando` | Ícone fora da propriedade `Ícone` (circle-notch, traço) | Mantido | Colocar dentro da propriedade; mantido pelo limite da API (ver 52, OK) |
| 43 | M5, percurso no modo apresentação | O MCP não abre o modo apresentação; conferi o grafo de reações (desktop, Claro). Do início, só 11 de 30 quadros (A), 8 de 37 (B), 12 de 46 (C) e 3 de 17 (D) são alcançáveis por clique; os alternativos e de erro dependem de dado, não de clique | Todo quadro virou ponto de partida (A 142, B 165, C 207, D 80); cartões do catálogo levam à página do curso | A verificar pelo Lucas no modo apresentação |

## Novas pendências do G11

| # | Quadro ou componente | O que faltou ou ficou ambíguo | Padrão aplicado | Resposta do Lucas |
|---|---|---|---|---|
| 44 | Página `Protótipo` | Os quatro fluxos (A, B, C, D) foram reunidos em uma página, Claro e Escuro lado a lado; as páginas `Fluxo A` a `Fluxo D` ficaram vazias | `NAVIGATE` vale entre fluxos | Apague (feito); ordem das seções corrigida para A, B, C, D |
| 45 | Aba "Nota média" (UC010-FB-4 telefone) | O título da aba precisa ficar em uma linha; ajustar o componente do cartão | Modelo 4: chip `accent` com ícone Phosphor `star` (fill) e "4,6 · 12 avaliações" na linha do título, sem aba | Lucas aprovou o modelo 4 (aplicado, Claro e Escuro) |
| 46 | Pílula do Tutor | O MCP não abre o modo apresentação: o timer de 8 s não foi verificado | Mantido como especificado | Confia que está certo |
| 47 | Cabeçalho do Administrador | Logo e links ficavam juntos (`MIN`) | `SPACE_BETWEEN` nas variantes larga (Usuários e Dashboard), como nos outros perfis | Pedido do Lucas (feito) |
| 48 | UC004-A1-1 | Swal "Notas preservadas" com "Ver quiz" substituiu o toast | `DISSOLVE` 0,2 s, FB-7 e A1-1 se ligam | OK |
| 49 | UC009-FB-1c | Tela cheia sem cabeçalho; controles em `cor/video-fg` (variável nova) | Aplicado nos quatro dispositivos | OK |
| 50 | Card de avaliações (UC010) | "O título deve ficar inteiro" | Mantido | Respondido na 45 |
| 51 | Pílula do Tutor, telefone fechado | Saía 58 px do quadro (x=314) | Realinhada a 16 px da borda direita (x=240) | OK |
| 52 | Spinner (pendência 42) | Limite da API: ícone fora da propriedade `Ícone` | Mantido | OK |

## Ligações

- [Mapa de ajustes do G8](revisao-figma-g8.md)
- [Inventário e status das telas](telas.md)
