# Exportação

- REST: `GET https://api.figma.com/v1/images/<fileKey>?ids=1:2,1:3&format=png&scale=2` com header `X-Figma-Token`. Token pessoal com escopo `file_content:read`, em variável de ambiente, nunca no repo.
- Lotes de 10 a 20 ids; tratar 429 com `Retry-After`; limite de 32 MP por imagem; as URLs expiram em 30 dias, então baixar na hora.
- O endpoint não escolhe modo de variável: o escuro exige quadros próprios com modo Escuro explícito (a validar com o token na Fase 4).
- O limite de chamadas depende do plano onde o arquivo mora: Starter 6 a 20 por mês; Professional e educacional cerca de 10 por minuto.
- `get_screenshot` do MCP serve para conferência, não para lote (uma URL por chamada e cota de leitura).
- Nome do arquivo = nome do quadro sem a parte do dispositivo: `UC005-FB-1.png`; pasta por tema e dispositivo.
- Code Connect e Dev Mode não entram.
