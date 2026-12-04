import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConvidadosModule } from './convidados/convidados.module.js';
import { LivrosModule } from './livros/livros.module.js';

@Module({
  imports: [ConvidadosModule, LivrosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}