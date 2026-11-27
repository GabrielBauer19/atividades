// dto/update-convidado.dto.ts — todos os campos opcionais (usado no PATCH)
export class UpdateConvidadoDto {
  nome?: string;
  idade?: number;
  email?: string;
  foto?: string;
}
