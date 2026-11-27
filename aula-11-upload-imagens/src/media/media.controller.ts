// media.controller.ts
import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { opcoesUpload, validarImagem } from './media.config.js';
import { MediaService } from './media.service.js';

@Controller('media')
export class MediaController {
  constructor(private readonly media: MediaService) {}

  // POST /media/upload  (Body › Form › Files, campo "file")
  // jpg/png até 2 MB → 201 { url }   |   outro tipo → 400 Validation failed
  @Post('upload')
  @UseInterceptors(FileInterceptor('file', opcoesUpload)) // nome do campo
  async enviar(@UploadedFile(validarImagem()) file: Express.Multer.File) {
    const url = await this.media.salvar(file);
    return { url };
  }
}
