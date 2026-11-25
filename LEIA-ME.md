# CRUD de convidados — Aula 09 (PUT, PATCH e DELETE)

## Onde colocar os arquivos

Copie a pasta `src/convidados/` para dentro do `src/` do seu projeto NestJS.

```
src/
├── app.module.ts                 ← importa o ConvidadosModule
└── convidados/
    ├── convidados.controller.ts  ← GET, GET /:id, POST, PUT, PATCH, DELETE
    ├── convidados.service.ts     ← lista + findOne com NotFoundException
    ├── convidados.module.ts      ← controller + service em providers
    └── dto/
        ├── create-convidado.dto.ts
        └── update-convidado.dto.ts   ← campos com ?
```

Se o seu `app.module.ts` já registra o `ConvidadosController` e o `ConvidadosService`
diretamente (sem módulo separado), basta manter assim e não usar o `convidados.module.ts`.

> Os imports usam `.js` no final (`'./convidados.service.js'`), igual aos slides.
> Se o seu projeto não usa esse padrão, apague o `.js` dos imports.

## Rodar

Esta pasta já é um projeto NestJS completo (`package.json`, `tsconfig.json`, `src/main.ts`).

```
npm install
npm run start:dev
```

Deve aparecer:

```
Mapped {/convidados, GET}
Mapped {/convidados/:id, GET}
Mapped {/convidados, POST}
Mapped {/convidados/:id, PUT}
Mapped {/convidados/:id/restaurar, PATCH}
Mapped {/convidados/:id, PATCH}
Mapped {/convidados/:id, DELETE}
```

## Testar no Thunder Client

Importe `thunder-collection_crud-convidados.json`
(Thunder Client → Collections → menu ☰ → Import) e rode na ordem:

| Requisição              | Body                                                     | Esperado |
|-------------------------|----------------------------------------------------------|----------|
| GET    /convidados/1    | —                                                        | 200      |
| PUT    /convidados/1    | `{"nome":"Ana","idade":29,"email":"ana@email.com"}`       | 200      |
| PATCH  /convidados/1    | `{"idade":29}`                                           | 200      |
| DELETE /convidados/2    | —                                                        | 204      |
| GET    /convidados/2    | —                                                        | 404      |

## Desafio extra (soft delete) — já aplicado em `src/`

- DELETE marca `ativo: false` (não apaga da lista) e devolve 204.
- GET /convidados lista só os ativos; GET /convidados/:id de excluído → 404.
- PATCH /convidados/:id/restaurar volta `ativo: true` → 200.

A pasta `desafio-extra-soft-delete/` ficou como referência da versão original.
