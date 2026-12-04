import { Module } from '@nestjs/common';
import { ConvidadosController } from './convidados.controller.js';
import { ConvidadosService } from './convidados.service.js';

@Module({
  controllers: [ConvidadosController],
  providers: [ConvidadosService],
})
export class ConvidadosModule {}