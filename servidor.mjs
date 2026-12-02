// Prévia local: node servidor.mjs -> http://localhost:4173 (só responde nesta máquina)
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';

const tipos = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };

createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://x');
  const arquivo = pathname === '/' ? '/index.html' : pathname;
  try {
    const corpo = await readFile(join(import.meta.dirname, arquivo));
    res.writeHead(200, { 'content-type': tipos[extname(arquivo)] ?? 'application/octet-stream' }).end(corpo);
  } catch {
    res.writeHead(404).end();
  }
}).listen(4173, '127.0.0.1');
