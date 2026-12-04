import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiBody, ApiQuery, ApiTags } from '@nestjs/swagger';
import { ConvidadosService } from './convidados.service.js';
import {
  atualizarConvidadoSchema,
  criarConvidadoSchema,
} from './convidados.schema.js';
import type {
  AtualizarConvidadoDto,
  CriarConvidadoDto,
} from './convidados.schema.js';
import { ZodValidationPipe } from '../pipes/zod-validation/zod-validation.pipe.js';

const corpoConvidado = {
  type: 'object',
  properties: {
    nome: { type: 'string', example: 'Ana Souza' },
    email: { type: 'string', example: 'ana@email.com' },
  },
  required: ['nome', 'email'],
};

@ApiTags('convidados')
@Controller('convidados')
export class ConvidadosController {
  constructor(private readonly service: ConvidadosService) {}

  @Get()
  @ApiQuery({ name: 'nome', required: false })
  listar(@Query('nome') nome?: string) {
    return this.service.listar(nome);
  }

  @Get(':id')
  buscar(@Param('id', ParseIntPipe) id: number) {
    return this.service.buscar(id);
  }

  @Post()
  @ApiBody({ schema: corpoConvidado })
  criar(
    @Body(new ZodValidationPipe(criarConvidadoSchema)) body: CriarConvidadoDto,
  ) {
    return this.service.criar(body);
  }

  @Put(':id')
  @ApiBody({ schema: corpoConvidado })
  substituir(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(criarConvidadoSchema)) body: CriarConvidadoDto,
  ) {
    return this.service.substituir(id, body);
  }

  @Patch(':id')
  @ApiBody({ schema: { ...corpoConvidado, required: [] } })
  atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(atualizarConvidadoSchema))
    body: AtualizarConvidadoDto,
  ) {
    return this.service.atualizar(id, body);
  }

  @Delete(':id')
  @HttpCode(204)
  remover(@Param('id', ParseIntPipe) id: number) {
    this.service.remover(id);
  }
}