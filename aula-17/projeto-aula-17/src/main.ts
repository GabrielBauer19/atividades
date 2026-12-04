import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { HttpErrorFilter } from './filters/http-error/http-error.filter.js';


async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.useGlobalFilters(new HttpErrorFilter());

  const config = new DocumentBuilder()
  .setTitle('Biblioteca API')
  .setDescription('Projeto da UC Codificação para Back-End - Checkpoint 1')
  .setVersion('1.0')
  .addTag('livros', 'Consulta e filtros do acervo de livros')
  .addTag('convidados', 'Consulta e filtros de convidados validado com Zod')
  .addBearerAuth()
  .build();

  const documento = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('docs', app, documento);

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();