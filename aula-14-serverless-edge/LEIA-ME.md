# Aula 14 — Serverless Functions e Edge Runtime

**Unidade curricular:** Codificação para Back-End · **Data:** 01/12/2026
**Atividade:** latência e escolhas

## Estrutura

```
aula-14-serverless-edge/
├── api/
│   ├── livro-do-dia.js       # função serverless (req, res) estilo Vercel
│   └── ola-edge.js           # função edge (runtime: 'edge', Request/Response)
├── rodar-local.js            # simula a plataforma: cada arquivo de /api vira uma rota
├── servidor-tradicional.js   # servidor sempre ligado (modelo tradicional) para comparar
└── package.json
```

## Como rodar

```bash
cd aula-14-serverless-edge
node rodar-local.js            # http://localhost:3001/api/livro-do-dia e /api/ola-edge
node servidor-tradicional.js   # http://localhost:3000/livros/1
# ou, com a CLI da Vercel:  npx vercel dev
```

Respostas obtidas:

```json
GET /api/livro-do-dia  ->  {"livro":"O Cortiço","dia":1}
GET /api/ola-edge      ->  {"ola":"??"}   // "??" porque localmente não existe o header x-vercel-ip-country
```

## Medição do TTFB (3 vezes cada)

Comando usado (no Windows `cmd`, trocar `/dev/null` por `nul` e `\` por `^`):

```bash
curl -o /dev/null -s -w "%{time_starttransfer}\n" http://localhost:3001/api/livro-do-dia
```

| Alvo | Modelo | 1ª | 2ª | 3ª | Média |
| --- | --- | --- | --- | --- | --- |
| `localhost:3001/api/livro-do-dia` | Serverless (local) | 0.0012 s | 0.0014 s | 0.0011 s | **0.0012 s** |
| `localhost:3001/api/ola-edge` | Edge (local) | 0.0015 s | 0.0017 s | 0.0014 s | **0.0015 s** |
| `localhost:3000/convidados` (API Nest da Aula 11) | Tradicional (sempre ligado) | 0.0013 s | 0.0011 s | 0.0011 s | **0.0012 s** |
| `localhost:3000/livros/1` (`servidor-tradicional.js`) | Tradicional (Node puro) | 0.0044 s | 0.0011 s | 0.0010 s | **0.0022 s** |
| `https://vercel.com` | Site externo (edge/CDN) | 0.5485 s | 0.1393 s | 0.1379 s | **0.2752 s** |
| `https://www.google.com` | Site externo | 0.6172 s | 0.2402 s | 0.2502 s | **0.3692 s** |

> A API Nest medida é a da pasta [`aula-11-upload-imagens`](../aula-11-upload-imagens/)
> (`npm run start` e `GET /convidados`). O `servidor-tradicional.js` é uma alternativa sem Nest,
> para comparar sem instalar dependências.

### Conclusões

- **Localhost ganha sempre** (≈ 1 a 4 ms; a função e a API Nest ficaram praticamente empatadas): a requisição nem sai do computador.
- **Sites externos levam centenas de ms**: há DNS, TLS e a distância até o servidor.
- **A 1ª requisição de cada alvo foi a mais lenta** (ex.: 0.548 s → 0.139 s na Vercel; 0.0044 s → 0.0010 s
  no servidor local). Fora do computador é principalmente DNS/conexão; numa função serverless publicada,
  a 1ª chamada ainda soma o **cold start** (ligar ambiente + carregar código).
- Na internet, o **edge** tende a ganhar do datacenter distante porque responde de um ponto mais perto do usuário.

## Classificação de 4 tarefas

| Tarefa | Modelo escolhido | Motivo |
| --- | --- | --- |
| Webhook de pagamento (aviso do gateway a cada compra) | **Serverless** | Cada transação dispara uma execução isolada; paga só quando chega pagamento e escala sozinho. |
| Redirecionar o usuário para a loja do país dele / checar estoque na Black Friday | **Edge** | Tarefa curta e leve, milhares de acessos ao mesmo tempo, precisa responder perto do usuário. |
| Gerar o relatório pesado de empréstimos do mês (PDF) | **Serverless / Cloud Function** (com fila se passar do limite) | Processamento longo e esporádico no datacenter; edge não aguenta e servidor 24h ficaria ocioso. |
| API da biblioteca com banco de dados (CRUD de livros) | **Tradicional** | Uso constante e conexão aberta com o banco; o custo fixo compensa e não há cold start. |

**Não existe modelo melhor: existe o modelo certo para cada tarefa.**
