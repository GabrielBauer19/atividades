// media.service.ts — grava a imagem JÁ VALIDADA na pasta uploads
import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// A extensão vem do tipo validado, não do nome original (que pode ser malicioso)
const EXTENSOES: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
};

@Injectable()
export class MediaService {
  async salvar(file: Express.Multer.File): Promise<string> {
    const nome = randomUUID() + EXTENSOES[file.mimetype];
    await writeFile(join(process.cwd(), 'uploads', nome), file.buffer);
    return `/uploads/${nome}`;
  }
}
