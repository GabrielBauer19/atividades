// funcionarios.service.ts — "a festa": só recebe dado já conferido pelo pipe
import { Injectable } from '@nestjs/common';
import { CreateFuncionarioDto } from './funcionario.schema.js';

export interface Funcionario extends Omit<CreateFuncionarioDto, 'senha'> {
  id: number;
}

@Injectable()
export class FuncionariosService {
  private funcionarios: (Funcionario & { senha: string })[] = [];
  private proximoId = 1;

  findAll(): Funcionario[] {
    return this.funcionarios.map(({ senha, ...f }) => f); // nunca devolve a senha
  }

  create(dados: CreateFuncionarioDto): Funcionario {
    const novo = { id: this.proximoId++, ...dados };
    this.funcionarios.push(novo);
    const { senha, ...semSenha } = novo;
    return semSenha;
  }
}
