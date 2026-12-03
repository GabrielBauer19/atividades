// convidado.schema.ts — DESAFIO EXTRA: convidados validados
import { z } from 'zod';

const obrigatorio = (tipo: string) => ({
  error: (iss: { input: unknown }) =>
    iss.input === undefined ? 'obrigatório' : `esperado ${tipo}`,
});

export const convidadoSchema = z.object({
  nome: z.string(obrigatorio('texto')).min(3, 'mínimo 3 letras'),
  idade: z
    .number(obrigatorio('number'))
    .int('precisa ser inteiro')
    .min(0, 'mínimo 0')
    .max(120, 'máximo 120'),
  email: z.email({
    error: (iss) => (iss.input === undefined ? 'obrigatório' : 'e-mail inválido'),
  }),
  telefone: z.string('esperado texto').optional(), // pode faltar
});

// PATCH: todos os campos opcionais
export const atualizarConvidadoSchema = convidadoSchema.partial();

export type CreateConvidadoDto = z.infer<typeof convidadoSchema>;
export type AtualizarConvidadoDto = z.infer<typeof atualizarConvidadoSchema>;
