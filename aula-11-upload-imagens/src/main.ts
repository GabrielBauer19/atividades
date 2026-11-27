// main.ts
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Arquivos estáticos: /uploads/<uuid>.png abre direto no navegador
  app.useStaticAssets('uploads', { prefix: '/uploads' });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
