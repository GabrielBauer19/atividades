// app.module.ts
import { Module } from '@nestjs/common';
import { ConvidadosModule } from './convidados/convidados.module.js';
import { MediaModule } from './media/media.module.js';

@Module({
  imports: [ConvidadosModule, MediaModule],
})
export class AppModule {}
