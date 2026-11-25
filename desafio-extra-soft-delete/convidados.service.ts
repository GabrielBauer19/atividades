// DESAFIO EXTRA — soft delete
// Substitui src/convidados/convidados.service.ts por este arquivo
// e adicione a rota de restaurar no controller (ver controller-trecho.ts).
import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateConvidadoDto } from '../src/convidados/dto/create-convidado.dto.js';
import { UpdateConvidadoDto } from '../src/convidados/dto/update-convidado.dto.js';
// (dentro de src/convidados, use './dto/create-convidado.dto.js' e './dto/update-convidado.dto.js')

export interface Convidado {
  id: number;
  nome: string;
  idade: number;
  email: string;
  ativo: boolean;
}

@Injectable()
export class ConvidadosService {
  private convidados: Convidado[] = [
    { id: 1, nome: 'Ana', idade: 28, email: 'ana@email.com', ativo: true },
    { id: 2, nome: 'Bruno', idade: 17, email: 'bruno@email', ativo: true },
  ];
  private proximoId = 3;

  // 2. GET /convidados mostra só quem está ativo
  findAll() {
    return this.convidados.filter((c) => c.ativo !== false);
  }

  // Busca ativo ou inativo (o restaurar precisa achar os inativos)
  private buscarQualquer(id: number) {
    const c = this.convidados.find((x) => x.id === id);
    if (!c) {
      throw new NotFoundException(`Convidado ${id} não encontrado`);
    }
    return c;
  }

  // GET /convidados/:id — convidado excluído responde 404
  findOne(id: number) {
    const c = this.buscarQualquer(id);
    if (c.ativo === false) {
      throw new NotFoundException(`Convidado ${id} não encontrado`);
    }
    return c;
  }

  create(dados: CreateConvidadoDto) {
    const novo = { id: this.proximoId++, ...dados, ativo: true };
    this.convidados.push(novo);
    return novo;
  }

  replace(id: number, dados: CreateConvidadoDto) {
    const atual = this.findOne(id);
    const i = this.convidados.indexOf(atual);
    this.convidados[i] = { id, ...dados, ativo: true };
    return this.convidados[i];
  }

  update(id: number, dados: UpdateConvidadoDto) {
    const atual = this.findOne(id);
    return Object.assign(atual, dados);
  }

  // 1. DELETE vira soft delete: marca, não apaga
  remove(id: number) {
    const c = this.findOne(id);
    c.ativo = false;
  }

  // 3. PATCH /convidados/:id/restaurar — volta ativo: true
  restore(id: number) {
    const c = this.buscarQualquer(id);
    c.ativo = true;
    return c;
  }
}
