// rodar-local.js — simula a plataforma serverless sem precisar da Vercel.
// Cada arquivo em ./api vira uma rota /api/<nome>. Uso: node rodar-local.js
import http from 'node:http';
import { existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const PORTA = process.env.PORT || 3001;
const pastaApi = path.resolve('api');

const servidor = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const nome = url.pathname.replace(/^\/api\//, '');
  const arquivo = path.join(pastaApi, `${nome}.js`);

  if (!url.pathname.startsWith('/api/') || !/^[\w-]+$/.test(nome) || !existsSync(arquivo)) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ erro: 'Rota não encontrada' }));
  }

  const modulo = await import(pathToFileURL(arquivo).href);

  // Função edge: recebe um Request e devolve um Response (APIs da web)
  if (modulo.config?.runtime === 'edge') {
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) headers.set(k, String(v));
    const resposta = await modulo.default(new Request(url, { method: req.method, headers }));
    res.writeHead(resposta.status, Object.fromEntries(resposta.headers));
    return res.end(Buffer.from(await resposta.arrayBuffer()));
  }

  // Função serverless comum: (req, res) com status() e json() no estilo Vercel
  res.status = (codigo) => { res.statusCode = codigo; return res; };
  res.json = (dados) => {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(dados));
  };
  modulo.default(req, res);
});

servidor.listen(PORTA, () => {
  console.log(`Funções rodando em http://localhost:${PORTA}/api/livro-do-dia`);
  console.log(`                    http://localhost:${PORTA}/api/ola-edge`);
});
