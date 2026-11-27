// app.module.ts
import { Module } from '@nestjs/common';
import { ConvidadosModule } from './convidados/convidados.module.js';

@Module({
  imports: [ConvidadosModule],
})
export class AppModule {}
