// convidados.controller.ts
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Put,
} from '@nestjs/common';
import { ConvidadosService } from './convidados.service.js';
import { CreateConvidadoDto } from './dto/create-convidado.dto.js';
import { UpdateConvidadoDto } from './dto/update-convidado.dto.js';

@Controller('convidados')
export class ConvidadosController {
  constructor(private readonly service: ConvidadosService) {}

  // GET /convidados  → 200
  @Get()
  listar() {
    return this.service.findAll();
  }

  // GET /convidados/2  → 200 ou 404
  @Get(':id')
  buscar(@Param('id') id: string) {
    return this.service.findOne(+id); // '2' vira 2
  }

  // POST /convidados  → 201
  @Post()
  criar(@Body() dados: CreateConvidadoDto) {
    return this.service.create(dados);
  }

  // PUT /convidados/1  → 200 (manda o objeto completo)
  @Put(':id')
  substituir(@Param('id') id: string, @Body() dados: CreateConvidadoDto) {
    return this.service.replace(+id, dados);
  }

  // DESAFIO EXTRA — PATCH /convidados/2/restaurar  → 200 (volta ativo: true)
  // Fica ANTES do @Patch(':id') para a rota mais específica vir primeiro.
  @Patch(':id/restaurar')
  restaurar(@Param('id') id: string) {
    return this.service.restore(+id);
  }

  // PATCH /convidados/1  → 200 (manda só os campos que mudam)
  @Patch(':id')
  atualizar(@Param('id') id: string, @Body() dados: UpdateConvidadoDto) {
    return this.service.update(+id, dados);
  }

  // DELETE /convidados/2  → 204 (sem corpo) — soft delete: marca ativo: false
  @Delete(':id')
  @HttpCode(204)
  remover(@Param('id') id: string) {
    this.service.remove(+id);
  }
}
