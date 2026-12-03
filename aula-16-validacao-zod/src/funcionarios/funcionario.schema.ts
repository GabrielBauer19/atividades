// funcionario.schema.ts — "a lista do porteiro" do RH
import { z } from 'zod';

// mensagem para campo que faltou ou veio com o tipo errado
const obrigatorio = (tipo: string) => ({
  error: (iss: { input: unknown }) =>
    iss.input === undefined ? 'obrigatório' : `esperado ${tipo}`,
});

export const funcionarioSchema = z.object({
  nome: z.string(obrigatorio('texto')).min(3, 'mínimo 3 letras'),
  email: z.email({
    error: (iss) => (iss.input === undefined ? 'obrigatório' : 'e-mail inválido'),
  }),
  idade: z
    .number(obrigatorio('number'))
    .int('precisa ser inteiro')
    .min(18, 'mínimo 18')
    .max(65, 'máximo 65'),
  departamento: z.enum(['TI', 'RH', 'Vendas'], {
    error: (iss) =>
      iss.input === undefined ? 'obrigatório' : 'precisa ser TI, RH ou Vendas',
  }),
  // DESAFIO EXTRA: senha forte (8+ caracteres e ao menos 1 número)
  senha: z
    .string(obrigatorio('texto'))
    .min(8, 'mínimo 8 caracteres')
    .regex(/[0-9]/, 'precisa de ao menos 1 número'),
});

// o tipo sai do schema: não precisa escrever a classe DTO à mão
export type CreateFuncionarioDto = z.infer<typeof funcionarioSchema>;
