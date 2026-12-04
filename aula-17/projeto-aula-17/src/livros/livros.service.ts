import { Injectable, NotFoundException } from '@nestjs/common';

export interface Livro {
  id: number;
  titulo: string;
  autor: string;
  ano: number;
}

@Injectable()
export class LivrosService {
  private livros: Livro[] = [
    { id: 1, titulo: 'Dom Casmurro', autor: 'Machado de Assis', ano: 1899 },
    { id: 2, titulo: 'Capitães da Areia', autor: 'Jorge Amado', ano: 1937 },
    { id: 3, titulo: 'Vidas Secas', autor: 'Graciliano Ramos', ano: 1938 },
    { id: 4, titulo: 'O Cortiço', autor: 'Aluísio Azevedo', ano: 1890 },
  ];

  listar(titulo?: string) {
    if (!titulo) return this.livros;
    return this.livros.filter((l) =>
      l.titulo.toLowerCase().includes(titulo.toLowerCase()),
    );
  }

  buscar(id: number) {
    const livro = this.livros.find((l) => l.id === id);
    if (!livro) {
      throw new NotFoundException(`Livro ${id} não encontrado`);
    }
    return livro;
  }
}