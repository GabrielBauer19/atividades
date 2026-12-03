// dto/update-convidado.dto.ts — campos do PATCH (vindos do schema) + foto (Aula 11)
import type { AtualizarConvidadoDto } from '../convidado.schema.js';

export type UpdateConvidadoDto = AtualizarConvidadoDto & { foto?: string };
