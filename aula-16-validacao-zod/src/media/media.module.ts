// media.module.ts
import { Module } from '@nestjs/common';
import { MediaController } from './media.controller.js';
import { MediaService } from './media.service.js';

@Module({
  controllers: [MediaController],
  providers: [MediaService],
  exports: [MediaService], // o módulo de convidados reaproveita
})
export class MediaModule {}
