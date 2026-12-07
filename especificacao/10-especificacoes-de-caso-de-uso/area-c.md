## 10. UC002 – Responder Quiz

- **Nome do caso de uso:** Responder Quiz
- **Ator(es):** Aluno.
- **Descrição:** o Aluno responde às questões do quiz de um módulo e recebe a nota calculada automaticamente com base no gabarito (US011, RF008).
- **Pré-condições:** o Aluno ter realizado login e estar matriculado no curso; o quiz do módulo estar cadastrado com gabarito (UC004).
- **Pós-condições:** respostas do Aluno e nota calculada salvas no seu progresso; resultado disponível para consulta posterior.
- **Regras de negócio:** R-1 o envio só é aceito com todas as questões respondidas; R-2 a nota é calculada automaticamente comparando as respostas do Aluno com o gabarito; R-3 o Aluno só pode refazer o quiz se o Instrutor permitir; R-4 as respostas corretas só aparecem depois do envio do quiz; antes do envio, a API não devolve o gabarito; R-5 no envio, o sistema preserva o snapshot do enunciado, da alternativa escolhida e do gabarito vigente para manter o histórico imutável após edições posteriores do quiz (UC004 R-2) e permitir ao Aluno solicitar revisão da correção automática ao Instrutor em caso de divergência (LGPD, art. 20; BRASIL, 2018).
- **Protótipo(s) de tela:** tela de quiz com todas as questões de múltipla escolha na mesma página, indicador “X de N respondidas” e botão de envio. As telas de cada fluxo aparecem junto ao fluxo, abaixo.
- **Fluxo básico:**
  1. O Aluno acessa o quiz do módulo, liberado pelo sistema somente após a conclusão das aulas do módulo. (A-1) (E-3) (E-4)
  2. O Aluno responde às questões do quiz. (A-2)
  3. O Aluno aciona “Enviar respostas”.
  4. O sistema compara as respostas com o gabarito e calcula a nota. (E-1) (E-2)
  5. O sistema exibe o resultado ao Aluno e salva o progresso.
  6. Este caso de uso é finalizado.

  ![quiz sem respostas](prototipos/png/laptop/UC002/UC002-FB-1.png)

  *Figura 0 – UC002, fluxo básico: quiz sem respostas*

  ![quiz com respostas preenchidas](prototipos/png/laptop/UC002/UC002-FB-2.png)

  *Figura 0 – UC002, fluxo básico: quiz com respostas preenchidas*

  ![resultado do quiz com nota e gabarito](prototipos/png/laptop/UC002/UC002-FB-3.png)

  *Figura 0 – UC002, fluxo básico: resultado do quiz com nota e gabarito*
- **Fluxos alternativos:**
  - **A1 – O Aluno acessa um quiz já respondido**
    - A-1.1 O sistema identifica que já existe um envio anterior do Aluno para esse quiz.
    - A-1.2 O sistema exibe o resultado salvo; se o Instrutor permitir refazer, oferece a opção de novo envio.
    - A-1.3 Este caso de uso é finalizado, ou retorna ao fluxo básico (passo 2) se o Aluno escolher refazer.

    ![resultado salvo](prototipos/png/laptop/UC002/UC002-A1-1.png)

    *Figura 0 – UC002, fluxo alternativo A1: resultado salvo*

    ![resultado salvo com opção de refazer](prototipos/png/laptop/UC002/UC002-A1-2.png)

    *Figura 0 – UC002, fluxo alternativo A1: resultado salvo com opção de refazer*
  - **A2 – O Aluno salva um rascunho e retoma depois**
    - A-2.1 O Aluno aciona “Salvar rascunho” antes de enviar todas as respostas.
    - A-2.2 O sistema grava as respostas parciais numa tentativa com status draft, uma por Aluno e quiz; se já existe rascunho, atualiza-o.
    - A-2.3 Este caso de uso retorna ao fluxo básico (passo 2) na próxima vez que o Aluno acessar o quiz.

    ![rascunho salvo do quiz](prototipos/png/laptop/UC002/UC002-A2-1.png)

    *Figura 0 – UC002, fluxo alternativo A2: rascunho salvo do quiz*
- **Fluxos de exceção:**
  - **E1 – Envio sem todas as questões respondidas**
    - E-1.1 O sistema identifica questões sem resposta.
    - E-1.2 O sistema bloqueia o envio e indica as questões pendentes.
    - E-1.3 Este caso de uso retorna ao fluxo básico (passo 2).

    ![questões pendentes impedem o envio](prototipos/png/laptop/UC002/UC002-E1-1.png)

    *Figura 0 – UC002, fluxo de exceção E1: questões pendentes impedem o envio*
  - **E2 – Falha ao calcular a nota (gabarito incompleto)**
    - E-2.1 O sistema identifica que o quiz não tem gabarito completo cadastrado.
    - E-2.2 O sistema informa o erro ao Aluno e registra a falha para o Instrutor responsável.
    - E-2.3 Este caso de uso é finalizado.

    ![gabarito incompleto: nota não calculada](prototipos/png/laptop/UC002/UC002-E2-1.png)

    *Figura 0 – UC002, fluxo de exceção E2: gabarito incompleto: nota não calculada*
  - **E3 – Aulas do módulo não concluídas**
    - E-3.1 O sistema identifica que o Aluno ainda não concluiu todas as aulas do módulo.
    - E-3.2 O sistema bloqueia o acesso ao quiz e indica as aulas pendentes.
    - E-3.3 Este caso de uso é finalizado.

    ![quiz bloqueado: aulas do módulo pendentes](prototipos/png/laptop/UC002/UC002-E3-1.png)

    *Figura 0 – UC002, fluxo de exceção E3: quiz bloqueado: aulas do módulo pendentes*
  - **E4 – Aluno não matriculado no curso**
    - E-4.1 O sistema identifica que o Aluno autenticado não possui matrícula ativa no curso do quiz.
    - E-4.2 O sistema retorna 404 `NOT_FOUND` sem confirmar a existência do quiz, protegendo o recurso contra enumeração.
    - E-4.3 Este caso de uso é finalizado.

## 11. UC003 – Matricular-se em Curso

- **Nome do caso de uso:** Matricular-se em Curso
- **Ator(es):** Aluno.
- **Descrição:** o Aluno se matricula em um curso publicado para ter acesso ao conteúdo das aulas (US007, RF005). Em curso pago, a matrícula depende do pagamento simulado do UC019.
- **Pré-condições:** o Aluno ter realizado login na plataforma; o curso estar com status publicado.
- **Pós-condições:** matrícula registrada vinculando Aluno e curso; o curso passa a aparecer em “Meus cursos” do Aluno.
- **Regras de negócio:** R-1 a matrícula só é permitida em curso publicado; R-2 um Aluno só pode ter uma matrícula por curso; R-3 em curso pago, a matrícula é criada como pendente e só fica ativa depois do pagamento simulado aprovado no UC019 – Processar Pagamento Simulado (RF014); R-4 em curso gratuito, nenhum pagamento é exigido.
- **Protótipo(s) de tela:** página do curso com botão “Matricular-se” e tela “Meus cursos” após a matrícula. As telas de cada fluxo aparecem junto ao fluxo, abaixo.
- **Fluxo básico:**
  1. O Aluno acessa a página de um curso publicado. (A-1)
  2. O Aluno aciona “Matricular-se”.
  3. O sistema verifica que o curso é pago e executa o UC019 – Processar Pagamento Simulado. (A-2) (A-3) (E-1) (E-2)
  4. O sistema registra a matrícula do Aluno no curso.
  5. O curso passa a aparecer em “Meus cursos” e o Aluno pode iniciar as aulas.
  6. Este caso de uso é finalizado.

  ![página do curso com botão Matricular-se](prototipos/png/laptop/UC003/UC003-FB-1.png)

  *Figura 0 – UC003, fluxo básico: página do curso com botão Matricular-se*

  ![meus cursos do aluno após matrícula](prototipos/png/laptop/UC003/UC003-FB-2.png)

  *Figura 0 – UC003, fluxo básico: meus cursos do aluno após matrícula*
- **Fluxos alternativos:**
  - **A1 – O Aluno já tem matrícula no curso**
    - A-1.1 O sistema identifica matrícula existente do Aluno para esse curso, em qualquer status.
    - A-1.2 Se a matrícula está ativa, o sistema exibe o botão “Continuar assistindo” no lugar de “Matricular-se” e este caso de uso é finalizado.
    - A-1.3 Se a matrícula está pendente (curso pago sem pagamento aprovado), o sistema exibe “Matricule-se”; ao acioná-lo, retoma o UC019 para a mesma matrícula, sem criar nova linha.

    ![aluno matriculado: Continuar assistindo](prototipos/png/laptop/UC003/UC003-A1-1.png)

    *Figura 0 – UC003, fluxo alternativo A1: aluno matriculado: Continuar assistindo*
  - **A2 – O curso é gratuito**
    - A-2.1 O sistema identifica que o curso não tem preço definido.
    - A-2.2 O sistema não executa o UC019.
    - A-2.3 Este caso de uso retorna ao fluxo básico (passo 4).

    ![curso gratuito: matrícula sem preço](prototipos/png/laptop/UC003/UC003-A2-1.png)

    *Figura 0 – UC003, fluxo alternativo A2: curso gratuito: matrícula sem preço*
  - **A3 – O pagamento simulado é aprovado**
    - A-3.1 O UC019 termina com pagamento aprovado para o curso pago.
    - A-3.2 Este caso de uso retorna ao fluxo básico (passo 4).
- **Fluxos de exceção:**
  - **E1 – Curso não publicado ou despublicado durante a matrícula**
    - E-1.1 Se o curso nunca foi publicado (ex.: `status = draft` acessado diretamente pela rota de matrícula), o sistema retorna 404 `NOT_FOUND` sem revelar sua existência e sem registrar a matrícula (R-1).
    - E-1.2 Se o curso foi despublicado durante a matrícula, o sistema retorna 409 `CONFLICT`, informa que o curso não está mais disponível e não registra a matrícula (R-1).
    - E-1.3 Este caso de uso é finalizado.

    ![curso indisponível: aviso e sem matrícula](prototipos/png/laptop/UC003/UC003-E1-1.png)

    *Figura 0 – UC003, fluxo de exceção E1: curso indisponível: aviso e sem matrícula*
  - **E2 – Pagamento não concluído**
    - E-2.1 O UC019 termina sem pagamento aprovado (recusa ou cancelamento pelo Aluno).
    - E-2.2 O sistema mantém a matrícula pendente, sem ativá-la, e mantém o botão “Matricule-se”.
    - E-2.3 Este caso de uso retorna ao fluxo básico (passo 2).

    ![página do curso com aviso Pagamento recusado e botão Matricule-se](prototipos/png/laptop/UC019/UC019-E1-1.png)

    *Figura 0 – UC003, fluxo de exceção E2: página do curso com aviso “Pagamento recusado.” e botão “Matricule-se”*

## 12. UC009 – Assistir Aula

- **Nome do caso de uso:** Assistir Aula
- **Ator(es):** Aluno; Visitante (somente aulas prévias).
- **Descrição:** o Aluno, ou o Visitante no caso de aula prévia, reproduz o vídeo de uma aula do curso em que está matriculado, com o progresso registrado automaticamente, e pode abrir o chat com o Tutor de IA a qualquer momento (US008, US009, RF006). UC001 «extend» UC009.
- **Pré-condições:** o Aluno ter realizado login na plataforma; a aula estar cadastrada com vídeo.
- **Pós-condições:** progresso de visualização do Aluno atualizado; aula marcada como concluída quando o vídeo termina.
- **Regras de negócio:** R-1 só o Aluno matriculado assiste às aulas do curso, exceto as aulas marcadas como prévia, que podem ser assistidas sem matrícula; R-2 o progresso é salvo em segundos assistidos, e não só como concluído ou não concluído; R-3 o ponto salvo é o mesmo em qualquer dispositivo; R-4 o progresso da aula não depende do quiz; R-5 o quiz do módulo é liberado quando todas as aulas do módulo estão concluídas.
- **Protótipo(s) de tela:** mesma tela do UC001: reprodução da videoaula com o chat do Tutor de IA em coluna própria ao lado do vídeo. As telas de cada fluxo aparecem junto ao fluxo, abaixo.
- **Fluxo básico:**
  1. O Aluno acessa a aula dentro do curso. (A-2) (E-1)
  2. O sistema reproduz o vídeo da aula. (E-2)
  3. O Aluno assiste ao vídeo até o fim. (A-1) (A-3)
  4. O sistema marca a aula como concluída e atualiza o progresso do Aluno no curso.
  5. Este caso de uso é finalizado.

  ![aula com vídeo e Tutor de IA fechado](prototipos/png/laptop/UC009/UC009-FB-1.png)

  *Figura 0 – UC009, fluxo básico: aula com vídeo e Tutor de IA fechado*

  ![aula concluída](prototipos/png/laptop/UC009/UC009-FB-2.png)

  *Figura 0 – UC009, fluxo básico: aula concluída*
- **Fluxos alternativos:**
  - **A1 – O Aluno sai da aula antes do fim**
    - A-1.1 O Aluno sai da tela antes de o vídeo terminar.
    - A-1.2 O sistema salva os segundos assistidos até aquele ponto.
    - A-1.3 Este caso de uso é finalizado.
  - **A2 – O Aluno retoma uma aula já iniciada**
    - A-2.1 O Aluno acessa novamente uma aula que já tinha assistido parcialmente.
    - A-2.2 O sistema inicia a reprodução a partir do ponto salvo anteriormente.
    - A-2.3 Este caso de uso retorna ao fluxo básico (passo 3).

    ![aula retomada do ponto salvo](prototipos/png/laptop/UC009/UC009-A2-1.png)

    *Figura 0 – UC009, fluxo alternativo A2: aula retomada do ponto salvo*
  - **A3 – O Aluno tem dúvida sobre a aula**
    - A-3.1 O Aluno aciona o chat do Tutor de IA durante a aula.
    - A-3.2 O caso de uso UC001 (Conversar com Tutor de IA) é iniciado.
    - A-3.3 Este caso de uso retorna ao fluxo básico (passo 3).

    ![aula com painel do Tutor de IA aberto, com campo Sua pergunta e botão Enviar](prototipos/png/laptop/UC001/UC001-FB-1.png)

    *Figura 0 – UC009, fluxo alternativo A3: aula “Aula 2 · Entrevistas de descoberta” com painel do Tutor de IA aberto, campo “Sua pergunta” e botão “Enviar”*
  - **A4 – O Visitante assiste a uma aula prévia**
    - A-4.1 O Visitante, sem login, acessa uma aula marcada como prévia (R-1).
    - A-4.2 O sistema reproduz o vídeo sem registrar progresso e indica que é uma aula prévia.
    - A-4.3 Este caso de uso é finalizado.

    ![aula prévia sem login](prototipos/png/laptop/UC009/UC009-A4-1.png)

    *Figura 0 – UC009, fluxo alternativo A4: aula prévia sem login*
- **Fluxos de exceção:**
  - **E1 – Aula indisponível (sem matrícula ou Visitante em aula privada)**
    - E-1.1 Se o ator for Visitante (sem login) tentando acessar aula não marcada como prévia, o sistema retorna 401 `UNAUTHENTICATED`, não vaza dados da mídia e redireciona para a tela de login (R-1).
    - E-1.2 Se o ator for Aluno autenticado sem matrícula ativa no curso e a aula não for prévia, o sistema retorna 403 `FORBIDDEN`, bloqueia o acesso e sugere a matrícula no curso (UC003) (R-1).
    - E-1.3 Este caso de uso é finalizado.

    ![aula bloqueada: matricule-se para assistir](prototipos/png/laptop/UC009/UC009-E1-1.png)

    *Figura 0 – UC009, fluxo de exceção E1: aula bloqueada: matricule-se para assistir*
  - **E2 – Falha ao carregar o vídeo**
    - E-2.1 O sistema identifica falha na entrega do vídeo da aula.
    - E-2.2 O sistema exibe o erro e oferece a opção de tentar carregar novamente.
    - E-2.3 Este caso de uso é finalizado.

    ![erro ao carregar o vídeo](prototipos/png/laptop/UC009/UC009-E2-1.png)

    *Figura 0 – UC009, fluxo de exceção E2: erro ao carregar o vídeo*

## 13. UC010 – Avaliar Curso

- **Nome do caso de uso:** Avaliar Curso
- **Ator(es):** Aluno.
- **Descrição:** o Aluno avalia um curso em que está matriculado com nota de 1 a 5 e comentário opcional (US014, RF011).
- **Pré-condições:** o Aluno ter realizado login e estar matriculado no curso.
- **Pós-condições:** avaliação salva e visível na página do curso; nota média do curso recalculada.
- **Regras de negócio:** R-1 o Aluno precisa ter concluído ao menos uma aula do curso para avaliá-lo; R-2 cada Aluno tem uma única avaliação por curso, e uma nova avaliação substitui a anterior; R-3 a nota é obrigatória e o comentário é opcional.
- **Protótipo(s) de tela:** formulário na página do curso (a mesma página do UC003) com seleção de nota de 1 a 5 e campo opcional de comentário. As telas de cada fluxo aparecem junto ao fluxo, abaixo.
- **Fluxo básico:**
  1. O Aluno acessa a página do curso em que está matriculado.
  2. O Aluno aciona “Avaliar curso”. (A-1) (E-1)
  3. O Aluno informa a nota (1 a 5) e, opcionalmente, um comentário.
  4. O Aluno confirma o envio. (A-2) (E-2)
  5. O sistema salva a avaliação e recalcula a nota média do curso.
  6. Este caso de uso é finalizado.

  ![avaliar curso: abrir a partir de Avaliar curso](prototipos/png/laptop/UC003/UC003-A1-1.png)

  *Figura 0 – UC010, fluxo básico: avaliar curso: abrir a partir de Avaliar curso*

  ![modal Avaliar curso vazio](prototipos/png/laptop/UC010/UC010-FB-2.png)

  *Figura 0 – UC010, fluxo básico: modal Avaliar curso vazio*

  ![modal Avaliar curso preenchido](prototipos/png/laptop/UC010/UC010-FB-3.png)

  *Figura 0 – UC010, fluxo básico: modal Avaliar curso preenchido*

  ![avaliação salva na página do curso](prototipos/png/laptop/UC010/UC010-FB-4.png)

  *Figura 0 – UC010, fluxo básico: avaliação salva na página do curso*
- **Fluxos alternativos:**
  - **A1 – O Aluno já avaliou o curso antes (correção da avaliação)**
    - A-1.1 O sistema identifica avaliação anterior do Aluno para esse curso.
    - A-1.2 O sistema preenche o formulário com a avaliação existente, pronta para edição e revisão pelo titular (LGPD, art. 18, III; BRASIL, 2018).
    - A-1.3 Este caso de uso retorna ao fluxo básico (passo 3), atualizando a avaliação existente em vez de criar uma nova.

    ![avaliação existente para editar](prototipos/png/laptop/UC010/UC010-A1-1.png)

    *Figura 0 – UC010, fluxo alternativo A1: avaliação existente para editar*
  - **A2 – O Aluno cancela antes de confirmar**
    - A-2.1 O Aluno fecha o formulário de avaliação sem confirmar.
    - A-2.2 O sistema descarta as alterações e mantém a avaliação anterior, se houver.
    - A-2.3 Este caso de uso é finalizado.
- **Fluxos de exceção:**
  - **E1 – Usuário sem matrícula ou Aluno sem aula concluída**
    - E-1.1 Se o Usuário autenticado não possuir matrícula ativa no curso, o sistema bloqueia a avaliação (403 `FORBIDDEN`) e informa que apenas alunos matriculados podem avaliar o curso.
    - E-1.2 Se o Aluno matriculado ainda não concluiu nenhuma aula do curso, o sistema bloqueia a avaliação (403 `FORBIDDEN`) e informa que é preciso concluir ao menos uma aula (R-1).
    - E-1.3 Este caso de uso é finalizado.

    ![avaliação bloqueada: concluir uma aula antes](prototipos/png/laptop/UC010/UC010-E1-1.png)

    *Figura 0 – UC010, fluxo de exceção E1: avaliação bloqueada: concluir uma aula antes*
  - **E2 – Envio sem nota selecionada**
    - E-2.1 O sistema identifica que o campo de nota não foi preenchido.
    - E-2.2 O sistema bloqueia o envio e indica que a nota é obrigatória.
    - E-2.3 Este caso de uso retorna ao fluxo básico (passo 3).

    ![avaliação sem nota: aviso obrigatório](prototipos/png/laptop/UC010/UC010-E2-1.png)

    *Figura 0 – UC010, fluxo de exceção E2: avaliação sem nota: aviso obrigatório*

## 14. UC019 – Processar Pagamento Simulado

- **Nome do caso de uso:** Processar Pagamento Simulado
- **Ator(es):** Aluno.
- **Descrição:** o sistema apresenta o resumo da compra de um curso pago e processa o pagamento simulado, sem gateway externo, antes da matrícula (US018, RF014). Estende o UC003 – Matricular-se em Curso quando o curso é pago.
- **Pré-condições:** o Aluno ter acionado “Matricular-se” em um curso pago e publicado (UC003).
- **Pós-condições:** pagamento simulado registrado como aprovado (ou recusado, no fluxo de exceção E1), vinculado ao Aluno e ao curso, e controle devolvido ao UC003.
- **Regras de negócio:** R-1 o pagamento é simulado e não aciona gateway nem cobrança real; R-2 o valor cobrado é o preço do curso exibido no resumo; R-3 a matrícula só fica ativa com pagamento aprovado.
- **Protótipo(s) de tela:** modal “Resumo do pagamento” sobre a página do curso, com título, valor e botões “Confirmar pagamento” e “Cancelar”, e indicação de processamento. As telas de cada fluxo aparecem junto ao fluxo, abaixo.
- **Fluxo básico:**
  1. O sistema exibe o resumo do pagamento com o título do curso e o valor. (A-1)
  2. O Aluno aciona “Confirmar pagamento”.
  3. O sistema processa o pagamento simulado. (E-1)
  4. O sistema registra o pagamento aprovado.
  5. Este caso de uso retorna ao UC003 (passo 4).

  ![resumo do pagamento com Confirmar pagamento](prototipos/png/laptop/UC019/UC019-FB-1.png)

  *Figura 0 – UC019, fluxo básico: resumo do pagamento com Confirmar pagamento*

  ![processando pagamento simulado](prototipos/png/laptop/UC019/UC019-FB-2.png)

  *Figura 0 – UC019, fluxo básico: processando pagamento simulado*
- **Fluxos alternativos:**
  - **A1 – O Aluno cancela no resumo**
    - A-1.1 O Aluno aciona “Cancelar”.
    - A-1.2 O sistema fecha o resumo sem registrar pagamento.
    - A-1.3 Este caso de uso é finalizado.

    ![página do curso sem matrícula após cancelar](prototipos/png/laptop/UC003/UC003-FB-1.png)

    *Figura 0 – UC019, fluxo alternativo A1: página do curso sem matrícula após cancelar*
- **Fluxos de exceção:**
  - **E1 – Pagamento simulado recusado**
    - E-1.1 O sistema identifica falha no processamento do pagamento simulado.
    - E-1.2 O sistema informa o erro ao Aluno, registra o pagamento como recusado e não ativa a matrícula.
    - E-1.3 O sistema volta à página do curso com o botão “Matricule-se” e este caso de uso retorna ao fluxo básico (passo 1).

    ![página do curso com aviso Pagamento recusado e botão Matricule-se](prototipos/png/laptop/UC019/UC019-E1-1.png)

    *Figura 0 – UC019, fluxo de exceção E1: página do curso com aviso “Pagamento recusado.” e botão “Matricule-se”*
  - **E2 – Curso indisponível ou preço alterado**
    - E-2.1 O sistema identifica que o curso foi despublicado ou teve o preço alterado depois de o resumo ser exibido.
    - E-2.2 O sistema não registra pagamento, informa o motivo e, se o preço mudou, exibe o novo resumo.
    - E-2.3 Este caso de uso retorna ao fluxo básico (passo 1), ou é finalizado se o curso está indisponível.

    ![resumo de pagamento com aviso de preço alterado](prototipos/png/laptop/UC019/UC019-E2-1.png)

    *Figura 0 – UC019, fluxo de exceção E2: resumo de pagamento com aviso de preço alterado*
  - **E3 – Matrícula já existente**
    - E-3.1 O sistema identifica que o Aluno já possui matrícula ativa no curso, por exemplo por duplo acionamento de “Confirmar pagamento”.
    - E-3.2 O sistema não registra novo pagamento e informa que o Aluno já está matriculado.
    - E-3.3 Este caso de uso é finalizado.

    ![aviso de matrícula já existente, sem novo pagamento](prototipos/png/laptop/UC019/UC019-E3-1.png)

    *Figura 0 – UC019, fluxo de exceção E3: aviso de matrícula já existente, sem novo pagamento*

## 15. UC020 – Consultar Catálogo de Cursos

- **Nome do caso de uso:** Consultar Catálogo de Cursos
- **Ator(es):** Visitante, Aluno.
- **Descrição:** o Visitante ou o Aluno consulta o catálogo de cursos publicados e filtra a lista por categoria (US019, RF015).
- **Pré-condições:** nenhuma, porque o catálogo é público.
- **Pós-condições:** lista de cursos exibida conforme o filtro selecionado.
- **Regras de negócio:** R-1 só cursos publicados aparecem no catálogo; R-2 o card mostra título, nome do instrutor e preço em R$, ou “Gratuito”; R-3 uma categoria por vez, e “Todas” mostra todos os cursos; R-4 a lista é paginada (20 cursos por página por padrão) e o estado de filtro e página fica na URL (ADR-0009).
- **Protótipo(s) de tela:** página do catálogo com chips de categoria e grade de cards, com estados de lista filtrada, catálogo vazio e categoria vazia. As telas de cada fluxo aparecem junto ao fluxo, abaixo.
- **Fluxo básico:**
  1. O ator acessa o catálogo.
  2. O sistema lista os cursos publicados. (E-1)
  3. O ator seleciona uma categoria. (A-1)
  4. O sistema filtra a lista pela categoria. (E-2)
  5. O ator seleciona um curso e o sistema abre a página do curso. Se o ator for Aluno, ele pode executar o UC003 – Matricular-se em Curso.
  6. Este caso de uso é finalizado.

  ![catálogo de cursos com todas as categorias](prototipos/png/laptop/UC020/UC020-FB-1.png)

  *Figura 0 – UC020, fluxo básico: catálogo de cursos com todas as categorias*

  ![catálogo filtrado por categoria](prototipos/png/laptop/UC020/UC020-FB-2.png)

  *Figura 0 – UC020, fluxo básico: catálogo filtrado por categoria*

  ![página do curso aberta a partir do catálogo](prototipos/png/laptop/UC003/UC003-FB-1.png)

  *Figura 0 – UC020, fluxo básico: página do curso aberta a partir do catálogo*
- **Fluxos alternativos:**
  - **A1 – O ator limpa o filtro**
    - A-1.1 O ator seleciona “Todas” ou limpa o filtro.
    - A-1.2 O sistema exibe a lista completa de cursos publicados.
    - A-1.3 Este caso de uso retorna ao fluxo básico (passo 3).

    ![filtro limpo: catálogo com todas as categorias](prototipos/png/laptop/UC020/UC020-FB-1.png)

    *Figura 0 – UC020, fluxo alternativo A1: filtro limpo: catálogo com todas as categorias*
- **Fluxos de exceção:**
  - **E1 – Nenhum curso publicado**
    - E-1.1 O sistema identifica que não há cursos publicados.
    - E-1.2 O sistema exibe “Nenhum curso disponível no momento.”
    - E-1.3 Este caso de uso é finalizado.

    ![nenhum curso publicado no catálogo](prototipos/png/laptop/UC020/UC020-E1-1.png)

    *Figura 0 – UC020, fluxo de exceção E1: nenhum curso publicado no catálogo*
  - **E2 – Categoria sem cursos**
    - E-2.1 O sistema identifica que a categoria selecionada não tem cursos publicados.
    - E-2.2 O sistema exibe “Nenhum curso encontrado nesta categoria.” e o botão “Ver todos os cursos” (A-1).
    - E-2.3 Este caso de uso retorna ao fluxo básico (passo 3).

    ![categoria sem cursos publicados](prototipos/png/laptop/UC020/UC020-E2-1.png)

    *Figura 0 – UC020, fluxo de exceção E2: categoria sem cursos publicados*
