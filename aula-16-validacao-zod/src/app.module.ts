// app.module.ts
import { Module } from '@nestjs/common';
import { ConvidadosModule } from './convidados/convidados.module.js';
import { MediaModule } from './media/media.module.js';
import { FuncionariosController } from './funcionarios/funcionarios.controller.js';
import { FuncionariosService } from './funcionarios/funcionarios.service.js';

@Module({
  imports: [ConvidadosModule, MediaModule],
  // criado com: nest g controller funcionarios --no-spec
  controllers: [FuncionariosController],
  providers: [FuncionariosService],
})
export class AppModule {}
