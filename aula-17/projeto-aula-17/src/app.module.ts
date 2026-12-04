import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { LivrosController } from './livros/livros.controller.js';
import { ConvidadosController } from './convidados/convidados.controller.js';
import { ConvidadosService } from './convidados/convidados.service.js';

@Module({
  imports: [],
  controllers: [AppController, LivrosController, ConvidadosController],
  providers: [AppService, ConvidadosService],
})
export class AppModule {}
