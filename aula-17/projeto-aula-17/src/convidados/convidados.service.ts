import { Injectable, NotFoundException } from '@nestjs/common';
import type { AtualizarConvidadoDto, CriarConvidadoDto } from './convidados.schema.js';

export interface Convidado {
  id: number;
  nome: string;
  email: string;
}

@Injectable()
export class ConvidadosService {
  private convidados: Convidado[] = [];
  private proximoId = 1;

  listar(nome?: string) {
    if (!nome) return this.convidados;
    return this.convidados.filter((c) =>
      c.nome.toLowerCase().includes(nome.toLowerCase()),
    );
  }

  buscar(id: number) {
    const convidado = this.convidados.find((c) => c.id === id);
    if (!convidado) {
      throw new NotFoundException(`Convidado ${id} não encontrado`);
    }
    return convidado;
  }

  criar(dados: CriarConvidadoDto) {
    const novo: Convidado = { id: this.proximoId++, ...dados };
    this.convidados.push(novo);
    return novo;
  }

  substituir(id: number, dados: CriarConvidadoDto) {
    const atual = this.buscar(id);
    atual.nome = dados.nome;
    atual.email = dados.email;
    return atual;
  }

  atualizar(id: number, dados: AtualizarConvidadoDto) {
    const atual = this.buscar(id);
    Object.assign(atual, dados);
    return atual;
  }

  remover(id: number) {
    this.buscar(id);
    this.convidados = this.convidados.filter((c) => c.id !== id);
  }
}