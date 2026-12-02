// servidor-tradicional.js — servidor "sempre ligado" (modelo tradicional, como a API Nest).
// Usado para comparar o TTFB quando a API Nest não está rodando. Uso: node servidor-tradicional.js
import http from 'node:http';

const livros = [
  { id: 1, titulo: 'Dom Casmurro' },
  { id: 2, titulo: 'O Cortiço' },
  { id: 3, titulo: 'Vidas Secas' },
];

http.createServer((req, res) => {
  const m = req.url.match(/^\/livros\/(\d+)$/);
  const livro = m && livros.find((l) => l.id === Number(m[1]));
  res.writeHead(livro ? 200 : 404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(livro ?? { erro: 'Livro não encontrado' }));
}).listen(3000, () => console.log('Servidor tradicional em http://localhost:3000/livros/1'));
