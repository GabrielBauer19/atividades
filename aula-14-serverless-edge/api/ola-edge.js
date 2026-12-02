// api/ola-edge.js — função edge (roda perto do usuário)
export const config = { runtime: 'edge' };

export default function handler(req) {
  const pais = req.headers.get('x-vercel-ip-country') ?? '??';
  return Response.json({ ola: pais });
}
