// zod-validation.pipe.ts — o "porteiro": confere o dado ANTES de chegar no controller/service
import { BadRequestException, PipeTransform } from '@nestjs/common';
import { ZodType } from 'zod';

export class ZodValidationPipe implements PipeTransform {
  constructor(private schema: ZodType) {}

  transform(valor: unknown) {
    const r = this.schema.safeParse(valor);
    if (!r.success) {
      // todos os erros de uma vez: "campo: mensagem"
      const erros = r.error.issues.map(
        (i) => `${i.path.join('.') || 'body'}: ${i.message}`,
      );
      throw new BadRequestException(erros);
    }
    return r.data; // dado limpo e tipado (campos extras são removidos)
  }
}
