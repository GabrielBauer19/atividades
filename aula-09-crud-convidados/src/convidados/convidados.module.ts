// convidados.module.ts
import { Module } from '@nestjs/common';
import { ConvidadosController } from './convidados.controller.js';
import { ConvidadosService } from './convidados.service.js';

@Module({
  controllers: [ConvidadosController],
  providers: [ConvidadosService], // sem isso: "Nest can't resolve dependencies"
})
export class ConvidadosModule {}
