# Aula 16 — Validação de Dados com Zod

**Atividade:** o validador de RH + desafio extra (convidados validados e senha forte).
Continuação do CRUD de convidados (Aulas 09 e 11), agora barrando dado inválido na entrada da API.

## O que foi feito

```
src/
├── common/pipes/
│   └── zod-validation.pipe.ts    ← o "porteiro": safeParse + 400 com a mensagem de cada campo
├── funcionarios/                 ← nest g controller funcionarios --no-spec
│   ├── funcionario.schema.ts     ← nome 3+, e-mail, idade 18–65, departamento TI/RH/Vendas, senha forte
│   ├── funcionarios.controller.ts← POST /funcionarios com @UsePipes(new ZodValidationPipe(...))
│   └── funcionarios.service.ts   ← guarda em memória e nunca devolve a senha
└── convidados/
    ├── convidado.schema.ts       ← DESAFIO: convidadoSchema + .partial() para o PATCH
    ├── convidados.controller.ts  ← pipe no POST (rota toda) e no PUT/PATCH (só no @Body)
    └── dto/                      ← os tipos agora saem do schema (z.infer)
```

### Detalhes

- **Zod 4** (`npm i zod` instalou a 4.6.7). Nela o e-mail é `z.email()` (o `z.string().email()` do slide
  ainda funciona, mas está marcado como obsoleto).
- As mensagens foram traduzidas: campo que falta → `obrigatório`, tipo errado → `esperado number`.
- No PUT e no PATCH o pipe vai **só no `@Body()`**, porque `@UsePipes` validaria também o `:id`.
  O `:id` usa `ParseIntPipe`.
- Campos a mais (ex.: `"admin": true`) são **descartados** pelo `z.object`: não chegam no service.

## Como rodar

```bash
cd aula-16-validacao-zod
npm install
npm run start:dev
```

## Testes (resultados reais)

### Atividade: POST /funcionarios (5 casos inválidos + 1 válido)

| # | Body enviado | Status | Resposta (`message`) |
|---|---|---|---|
| 1 | `{"nome":"Bia","idade":17,"departamento":"Mkt"}` | 400 | `email: obrigatório`, `idade: mínimo 18`, `departamento: precisa ser TI, RH ou Vendas`, `senha: obrigatório` |
| 2 | `{}` | 400 | `nome: obrigatório`, `email: obrigatório`, `idade: obrigatório`, `departamento: obrigatório`, `senha: obrigatório` |
| 3 | `{"nome":"Al","email":"bia@email","idade":30,"departamento":"TI","senha":"abcdefgh"}` | 400 | `nome: mínimo 3 letras`, `email: e-mail inválido`, `senha: precisa de ao menos 1 número` |
| 4 | `{... "idade":"30" ...}` (número entre aspas) | 400 | `idade: esperado number` |
| 5 | `{... "idade":70.5, "departamento":"rh", "senha":"123"}` | 400 | `idade: precisa ser inteiro`, `departamento: precisa ser TI, RH ou Vendas`, `senha: mínimo 8 caracteres` |
| ✔ | `{"nome":"Bianca","email":"bia@email.com","idade":30,"departamento":"TI","senha":"segredo12","admin":true}` | 201 | `{"id":1,"nome":"Bianca","email":"bia@email.com","idade":30,"departamento":"TI"}` (sem senha e sem `admin`) |

### Desafio extra: /convidados

| Requisição | Status | Resposta |
|---|---|---|
| `POST /convidados {}` | 400 | `nome: obrigatório`, `idade: obrigatório`, `email: obrigatório` |
| `POST /convidados {"nome":"","idade":"abc","email":"x"}` | 400 | `nome: mínimo 3 letras`, `idade: esperado number`, `email: e-mail inválido` |
| `POST /convidados {"nome":"Carla","idade":30,"email":"carla@email.com","telefone":"5199999"}` | 201 | convidado criado |
| `PUT /convidados/1 {"nome":"Ana"}` | 400 | `idade: obrigatório`, `email: obrigatório` (PUT exige tudo) |
| `PATCH /convidados/1 {"idade":-5}` | 400 | `idade: mínimo 0` |
| `PATCH /convidados/1 {"idade":29}` | 200 | só a idade muda (`.partial()`) |
| `PATCH /convidados/abc {"idade":29}` | 400 | `ParseIntPipe` barra o id |

Exemplo de resposta completa:

```json
{
  "message": ["email: obrigatório", "idade: mínimo 18", "departamento: precisa ser TI, RH ou Vendas", "senha: obrigatório"],
  "error": "Bad Request",
  "statusCode": 400
}
```
