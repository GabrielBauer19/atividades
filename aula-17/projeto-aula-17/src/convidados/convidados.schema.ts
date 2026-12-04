import { z } from 'zod';

export const criarConvidadoSchema = z.object({
  nome: z.string().min(1, 'nome é obrigatório'),
  email: z.string().email('email inválido'),
});

export const atualizarConvidadoSchema = criarConvidadoSchema.partial();

export type CriarConvidadoDto = z.infer<typeof criarConvidadoSchema>;
export type AtualizarConvidadoDto = z.infer<typeof atualizarConvidadoSchema>;