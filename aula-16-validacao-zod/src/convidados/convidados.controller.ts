// convidados.controller.ts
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
  UploadedFile,
  UseInterceptors,
  UsePipes,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { opcoesUpload, validarImagem } from '../media/media.config.js';
import { MediaService } from '../media/media.service.js';
import { ConvidadosService } from './convidados.service.js';
import {
  atualizarConvidadoSchema,
  convidadoSchema,
  type AtualizarConvidadoDto,
  type CreateConvidadoDto,
} from './convidado.schema.js';

@Controller('convidados')
export class ConvidadosController {
  constructor(
    private readonly service: ConvidadosService,
    private readonly media: MediaService,
  ) {}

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

  // POST /convidados  → 201 ou 400 (AULA 16: validado pelo Zod)
  // Sem :id na rota, então @UsePipes pode validar a rota inteira.
  @Post()
  @UsePipes(new ZodValidationPipe(convidadoSchema))
  criar(@Body() dados: CreateConvidadoDto) {
    return this.service.create(dados);
  }

  // PUT /convidados/1  → 200 (manda o objeto completo) ou 400
  // Rota com :id → o pipe vai SÓ no @Body() (senão ele validaria o id também).
  @Put(':id')
  substituir(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(convidadoSchema)) dados: CreateConvidadoDto,
  ) {
    return this.service.replace(id, dados);
  }

  // DESAFIO AULA 11 — POST /convidados/1/foto  (Body › Form › Files, campo "file")
  // Valida a imagem, confere se o convidado existe e SÓ ENTÃO grava no disco.
  // Convidado inexistente → 404 e nenhum arquivo órfão fica em uploads/.
  @Post(':id/foto')
  @UseInterceptors(FileInterceptor('file', opcoesUpload))
  async enviarFoto(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile(validarImagem()) file: Express.Multer.File,
  ) {
    this.service.findOne(id); // lança 404 antes de salvar
    const foto = await this.media.salvar(file);
    return this.service.update(id, { foto });
  }

  // DESAFIO EXTRA — PATCH /convidados/2/restaurar  → 200 (volta ativo: true)
  // Fica ANTES do @Patch(':id') para a rota mais específica vir primeiro.
  @Patch(':id/restaurar')
  restaurar(@Param('id') id: string) {
    return this.service.restore(+id);
  }

  // PATCH /convidados/1  → 200 (manda só os campos que mudam) ou 400
  // .partial() deixa todos os campos opcionais, mas o que vier é validado.
  @Patch(':id')
  atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(atualizarConvidadoSchema))
    dados: AtualizarConvidadoDto,
  ) {
    return this.service.update(id, dados);
  }

  // DELETE /convidados/2  → 204 (sem corpo) — soft delete: marca ativo: false
  @Delete(':id')
  @HttpCode(204)
  remover(@Param('id') id: string) {
    this.service.remove(+id);
  }
}
