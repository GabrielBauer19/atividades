# Aula 11 — Upload de Imagens e Mídia

Continuação do CRUD de convidados (Aula 09), agora recebendo arquivos com
`multipart/form-data`, Multer e `FileInterceptor`.

## O que foi feito

```
src/
├── main.ts                       ← useStaticAssets: /uploads abre no navegador
├── app.module.ts                 ← importa MediaModule
├── media/
│   ├── media.config.ts           ← limite de 2 MB + ParseFilePipe (jpg/png)
│   ├── media.service.ts          ← grava em uploads/ com nome UUID
│   ├── media.controller.ts       ← POST /media/upload
│   └── media.module.ts
└── convidados/
    └── convidados.controller.ts  ← DESAFIO: POST /convidados/:id/foto
uploads/                          ← fotos enviadas (fora do git)
```

### Por que não usei `diskStorage` (diferente do slide)

No NestJS 11.2 o `FileTypeValidator` confere os **bytes reais** do arquivo
(magic numbers) e precisa de `file.buffer`. Com `diskStorage` o buffer não existe
e **todo** upload volta 400. Então:

1. O Multer guarda o arquivo em memória, com `limits.fileSize` de 2 MB
   (corta o envio no meio → 413, proteção contra DoS).
2. O `ParseFilePipe` valida tamanho e tipo real.
3. Só então o `MediaService` grava em `uploads/<uuid>.jpg|png`.
   A extensão vem do tipo validado, não do nome original.

## Testar no Thunder Client

New Request → POST → Body → Form → marque **Files** → campo **`file`** → escolha a imagem → Send.

| Requisição                      | Arquivo                       | Esperado |
|---------------------------------|-------------------------------|----------|
| POST /media/upload              | `ana.png`                     | 201 `{"url":"/uploads/<uuid>.png"}` |
| GET  /uploads/&lt;uuid&gt;.png  | —                             | 200 (abre a imagem) |
| POST /media/upload              | `nota.txt`                    | 400 Validation failed |
| POST /media/upload              | `.txt` renomeado para `.jpg`  | 400 (o conteúdo não é imagem) |
| POST /media/upload              | imagem de 3 MB                | 413 File too large |
| POST /media/upload              | campo com outro nome          | 400 Unexpected file field |
| POST /convidados/1/foto         | `ana.png`                     | 201, convidado com `foto` |
| GET  /convidados/1              | —                             | 200, mostra o campo `foto` |
| POST /convidados/99/foto        | `ana.png`                     | 404 |

## Desafio extra — respostas

1. `POST /convidados/:id/foto` recebe a foto e guarda a URL no convidado.
2. `GET /convidados/:id` mostra o campo `foto`.
3. **Convidado que não existe:** com o código do slide (`diskStorage`) o arquivo é
   gravado *antes* do método rodar — a API responde 404, mas a foto fica órfã em
   `uploads/`. Aqui o controller confere se o convidado existe **antes** de salvar,
   então nenhum arquivo sobra.

As rotas da Aula 09 (CRUD + soft delete) continuam funcionando — ver
[../aula-09-crud-convidados/LEIA-ME.md](../aula-09-crud-convidados/LEIA-ME.md).
