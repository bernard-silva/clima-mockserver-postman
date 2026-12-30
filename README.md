# Postman API Mock

Projeto de estudo com uma **API de clima mockada** no Postman. A collection traz requests GET, POST e PATCH, testes automatizados, exemplos de resposta para o Mock Server e uso de variáveis globais, de ambiente, da collection e locais.

Também inclui um mock local em Node.js para rodar a collection pelo terminal, sem depender de conta no Postman.

![Relatório do Newman](docs/relatorio.png)

## Endpoints mockados

| Método | Rota | Retorno |
|---|---|---|
| GET | `/clima?cidade=Sao Paulo&lang=pt_br&units=metric` | Clima da cidade (200) |
| GET | `/clima?cidade=Atlantida` | Cidade não encontrada (404) |
| GET | `/clima/previsao?cidade=Sao Paulo` | Previsão de 3 dias com valores dinâmicos |
| POST | `/favoritos` | Cria uma cidade favorita (201) |
| PATCH | `/favoritos/{id}` | Atualiza o apelido do favorito (200) |

## Variáveis

| Escopo | Variável | Uso |
|---|---|---|
| Global | `idioma`, `unidade`, `tempoMaximoMs` | Parâmetros da busca e limite do tempo de resposta |
| Ambiente | `baseUrl`, `cidade` | Endereço do mock (local ou Postman) e cidade padrão |
| Collection | `favoritoId`, `apelido` | `favoritoId` é salvo no POST e usado no PATCH |
| Local | `cidadeBusca` | Criada no pre-request; dura só o envio avulso ou, no Runner e no Newman, até o fim da execução |

O primeiro teste espera a resposta de São Paulo, então trocar o valor de `cidade` faz ele falhar. No mock local, escreva `Sao Paulo` sem acento: com acento, a busca retorna 404.

## Estrutura

```
collections/    Collection com requests, testes e exemplos
environments/   Ambientes (mock local e mock do Postman) e variáveis globais
docs/           Imagem do relatório usada neste README
mock/           Mock local em Node.js e script que executa a collection
reports/        Relatório gerado pelo `npm test` (fora do Git)
```

## Tecnologias

- Postman
- Postman Mock Server
- Newman e newman-reporter-htmlextra
- Node.js 18+

## Como executar pelo terminal

```bash
npm install
npm test
```

O comando sobe o mock local na porta 3000, executa a collection e gera o relatório em `reports/relatorio.html`.

Para deixar só o mock rodando e testar pelo Postman:

```bash
npm run mock
```

Encerre esse mock (Ctrl+C) antes de rodar `npm test`: os dois usam a porta 3000 e, com ela ocupada, o teste falha com `EADDRINUSE`.

## Como usar no Postman

1. Importe a collection `collections/clima-api-mock.postman_collection.json`.
2. Importe os ambientes da pasta `environments/` e o arquivo de variáveis globais.
3. Para usar o mock local, selecione o ambiente **Mock Local** e rode `npm run mock`.
4. Para usar o Mock Server do Postman:
   - Na collection, clique em **...** › **Mock collection** e crie o mock.
   - Copie a URL gerada para a variável `baseUrl` do ambiente **Mock Server Postman**.
   - Selecione esse ambiente e execute a collection pelo **Collection Runner**.
