# plataforma-cursos-docs

Documentação da **Plataforma de Cursos**, projeto da disciplina Especificação de Software, BSI PUCPR, 2026.

A Plataforma de Cursos é um ambiente de cursos online em que instrutores publicam cursos em módulos e aulas, com quiz e gabarito, e alunos estudam com apoio de um **Tutor de IA** que responde dúvidas no contexto da aula.

Este repositório não tem código do sistema. Ele guarda três coisas:

1. a **especificação** que o grupo entrega na disciplina (pasta `especificacao/`);
2. a **base de conhecimento** que sustenta a especificação: pesquisa de mercado, decisões e regras de escrita;
3. o **processo** de trabalho do grupo: plano de tarefas, critérios de aceite e convenções.

| Integrante | GitHub | E-mail vinculado | Área funcional |
|---|---|---|---|
| Adrian Antônio de Souza Gomes | [@adrian69-droid](https://github.com/adrian69-droid) | adangom3112@gmail.com | Área B: autoria do instrutor |
| Lucas Bruno e Silva | [@Luc-Bruno](https://github.com/Luc-Bruno) | cucabruno06@gmail.com | Área C: aprendizagem do aluno |
| Lucas Stopinski da Silva | [@LucasStop](https://github.com/LucasStop) | lucasstopinskidasilva@gmail.com | Área A: acesso e conta |
| Vinicius Lima Teider | [@Teider011](https://github.com/Teider011) | teider.vinicius11@gmail.com | Área D: Tutor de IA, analytics e administração |

Áreas, uma por integrante: **A** acesso e conta; **B** autoria do instrutor; **C** aprendizagem do aluno; **D** Tutor de IA, analytics e administração. Escopo de cada uma no [CONTEXT.md](CONTEXT.md).

## Estado atual

O repositório começa cru. Cada parte da estrutura abaixo entra por um pull request próprio, para que o histórico mostre de onde veio cada decisão. Enquanto um PR não for integrado, a pasta correspondente não existe na `main`.

## Mapa do repositório (estrutura prevista)

```
.
├── README.md                  este arquivo
├── CONTEXT.md                 porta de entrada: o que está decidido e o que ler para cada item
├── AGENTS.md                  regras para assistentes de IA (Codex, Copilot, Cursor e outros)
├── CLAUDE.md                  faz o Claude Code carregar o AGENTS.md e o CONTEXT.md
├── CHANGELOG.md               o que mudou em cada versão enviada ao professor, e por quê
│
├── especificacao/             a entrega: itens 1 a 11 do template da disciplina
├── entregas/                  plano de tarefas e critérios de aceite de cada entrega
├── scripts/build_doc.py       gera o DOCX da especificação a partir do Template.docx
├── scripts/export_figma.py    exporta os quadros do Figma (página Protótipo) em PNG para o item 10
├── scripts/drawio-seqgen/     gera os diagramas de sequência (.drawio) e o ícone de tipo do item 13
├── .claude/commands/          comandos do Claude Code do projeto (`/review-saas-cursos`)
│
├── pesquisa/                  pesquisa de mercado: produtos similares e concorrentes
├── docs/
│   ├── adr/                   decisões do projeto, uma por arquivo
│   ├── agents/                configuração das skills de IA (issues, rótulos, domínio)
│   │                          RA2 / rascunho, fora do PDF do RA1:
│   ├── prd.md                 Product Requirements Document
│   ├── sdd.md                 Software Design Document (arquitetura, componentes, integrações)
│   ├── tdd.md                 Technical Design Document (stack, dados, APIs)
│   ├── ssd/                   diagramas de sequência do sistema, um por caso de uso
│   ├── testes/                estratégia, casos de teste e cobertura
│   └── design-system.md       tokens, componentes e acessibilidade
│
├── graphify-out/              grafo de conhecimento gerado a partir dos arquivos acima
└── .graphifyignore            o que fica fora do grafo
```

## Gerar o documento

```sh
python3 scripts/build_doc.py [de] [até]
```

Gera `build/Especificação - itens <de>-<até>.docx` com capa, sumário, cabeçalho, rodapé e a declaração de uso de IA no fim. O padrão é `1 11` (escopo do RA1); `1 15` inclui os itens do RA2 (12 a 15), com as áreas ainda sem conteúdo marcadas como "a preencher". O template da disciplina fica em `scripts/template/ESSW-template.docx`; `--template` ou a variável `ESSW_TEMPLATE` trocam por outro. Precisa de pandoc, LibreOffice (`soffice`) e python-docx. A pasta `build/` não é versionada.

Os protótipos de tela do item 10 vivem no Figma (página Protótipo, um quadro por estado e dispositivo). A lista de capturas fica em `especificacao/10-especificacoes-de-caso-de-uso/prototipos/estados-*.txt`, e `python3 scripts/export_figma.py` baixa os PNG pela API do Figma: uma pasta por dispositivo em `prototipos/png/<dispositivo>/<UC>/` (claro) e `.../<dispositivo>/escuro/<UC>/`; só `laptop` (o que entra no DOCX) é versionado, desktop, tablet e telefone ficam fora do git. Precisa de token pessoal do Figma com escopo `file_content:read`, em `FIGMA_TOKEN` ou em `~/.config/figma/token` (nunca no repositório); `--check` só valida nomes e contagem.

## Como trabalhamos

### Tarefas e board

- As tarefas são issues no board do projeto da organização. As do RA1 têm o rótulo `ra1`.
- Os itens 6, 7, 8 e 10 da especificação têm uma tarefa-mãe e 4 sub-issues, uma por área.
- Quem puxar uma tarefa sem responsável se atribui e move o card para **In progress**.

### Branches e pull requests

- Uma branch por tarefa, em minúsculas e sem acentos:
  - tarefas da especificação: `ra1/<tarefa>-<descricao-curta>` (ex.: `ra1/t05-atores`);
  - estrutura e documentos de apoio: `docs/<descricao-curta>` ou `chore/<descricao-curta>`.
- Nada entra na `main` sem **pull request**. O título do PR é o título da issue, e o corpo traz `Closes #<n>` e a evidência de cada critério de aceite.
- Com o PR aberto, o card vai para **In review**. Outro integrante revisa, e o card vai para **Done** depois do merge (merge commit).

### Commits

Mensagem em inglês, no imperativo, explicando o porquê da mudança.

## Licença

[MIT](LICENSE).
