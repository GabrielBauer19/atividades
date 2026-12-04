import { Module } from '@nestjs/common';
import { LivrosController } from './livros.controller.js';
import { LivrosService } from './livros.service.js';

@Module({
  controllers: [LivrosController],
  providers: [LivrosService],
})
export class LivrosModule {}