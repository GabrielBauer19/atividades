// convidados.module.ts
import { Module } from '@nestjs/common';
import { MediaModule } from '../media/media.module.js';
import { ConvidadosController } from './convidados.controller.js';
import { ConvidadosService } from './convidados.service.js';

@Module({
  imports: [MediaModule], // para usar o MediaService na rota da foto
  controllers: [ConvidadosController],
  providers: [ConvidadosService], // sem isso: "Nest can't resolve dependencies"
})
export class ConvidadosModule {}
