// media.config.ts — regras de upload compartilhadas (media e convidados)
import {
  FileTypeValidator,
  MaxFileSizeValidator,
  ParseFilePipe,
} from '@nestjs/common';

export const TAMANHO_MAXIMO = 2 * 1024 * 1024; // 2 MB

// Opções do Multer: o arquivo fica em MEMÓRIA (file.buffer).
// O FileTypeValidator lê os bytes reais (magic numbers) e precisa do buffer;
// com diskStorage o buffer não existe e TODO upload seria recusado.
// O "limits" corta o upload no meio se passar de 2 MB (proteção contra DoS).
export const opcoesUpload = {
  limits: { fileSize: TAMANHO_MAXIMO },
};

// Valida tipo real (jpeg/png) e tamanho. Falhou → 400 Validation failed
export const validarImagem = () =>
  new ParseFilePipe({
    validators: [
      new MaxFileSizeValidator({ maxSize: TAMANHO_MAXIMO }),
      new FileTypeValidator({ fileType: /^image\/(jpeg|png)$/ }),
    ],
  });
