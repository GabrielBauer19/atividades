// api/livro-do-dia.js — um arquivo = uma rota (função serverless, estilo Vercel)
const livros = ['Dom Casmurro', 'O Cortiço', 'Vidas Secas'];

export default function handler(req, res) {
  const hoje = new Date().getDate(); // dia do mês
  const livro = livros[hoje % livros.length];
  res.status(200).json({ livro, dia: hoje });
}

// publicar: npx vercel        testar local: npx vercel dev (ou node rodar-local.js)
// URL: https://<meu-projeto>.vercel.app/api/livro-do-dia
