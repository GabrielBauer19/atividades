// funcionarios.controller.ts — criado com: nest g controller funcionarios --no-spec
import { Body, Controller, Get, Post, UsePipes } from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { FuncionariosService } from './funcionarios.service.js';
import {
  funcionarioSchema,
  type CreateFuncionarioDto,
} from './funcionario.schema.js';

@Controller('funcionarios')
export class FuncionariosController {
  constructor(private readonly service: FuncionariosService) {}

  // GET /funcionarios  → 200
  @Get()
  listar() {
    return this.service.findAll();
  }

  // POST /funcionarios  → 201 ou 400 com a mensagem de cada campo
  // A rota não tem :id, então @UsePipes pode validar a rota inteira.
  @Post()
  @UsePipes(new ZodValidationPipe(funcionarioSchema))
  criar(@Body() dados: CreateFuncionarioDto) {
    return this.service.create(dados);
  }
}
