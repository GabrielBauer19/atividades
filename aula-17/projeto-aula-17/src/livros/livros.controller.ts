import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ApiQuery, ApiTags } from '@nestjs/swagger';
import { LivrosService } from './livros.service.js';

@ApiTags('livros')
@Controller('livros')
export class LivrosController {
  constructor(private readonly service: LivrosService) {}

  @Get()
  @ApiQuery({ name: 'titulo', required: false })
  listar(@Query('titulo') titulo?: string) {
    return this.service.listar(titulo);
  }

  @Get(':id')
  buscar(@Param('id', ParseIntPipe) id: number) {
    return this.service.buscar(id);
  }
}