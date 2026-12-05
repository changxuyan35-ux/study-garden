import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname } from 'node:path';

const root = process.cwd();
const port = Number(process.env.PORT || 3000);
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8' };
const server = createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/api/coach') {
    if (!process.env.AI_API_KEY || !process.env.AI_MODEL) {
      res.writeHead(503, { 'content-type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify({ error: 'AI 尚未配置。请设置 AI_API_KEY、AI_BASE_URL 和 AI_MODEL。' }));
    }
    try {
      let raw = '';
      for await (const chunk of req) { raw += chunk; if (raw.length > 20000) throw new Error('请求内容过长'); }
      const { prompt } = JSON.parse(raw || '{}');
      if (typeof prompt !== 'string' || !prompt.trim()) throw new Error('请输入复盘内容');
      const base = (process.env.AI_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '');
      const upstream = await fetch(`${base}/chat/completions`, {
        method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${process.env.AI_API_KEY}` },
        body: JSON.stringify({ model: process.env.AI_MODEL, messages: [
          { role: 'system', content: '你是一位温和、务实的考研学习复盘搭子。根据用户提供的学习记录，先指出做得好的地方，再给出一个可执行的小建议。知识复盘时用问题引导主动回忆，不直接灌输答案。简洁使用中文。' },
          { role: 'user', content: prompt }
        ] })
      });
      const data = await upstream.json();
      if (!upstream.ok) throw new Error(data.error?.message || `模型接口返回 ${upstream.status}`);
      res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ reply: data.choices?.[0]?.message?.content || '模型没有返回文字。' }));
    } catch (error) {
      res.writeHead(400, { 'content-type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: error.message || '请求失败' }));
    }
    return;
  }
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const file = resolve(root, pathname === '/' ? 'index.html' : `.${pathname}`);
  if (!file.startsWith(root)) { res.writeHead(403); return res.end('Forbidden'); }
  try { const body = await readFile(file); res.writeHead(200, { 'content-type': mime[extname(file)] || 'application/octet-stream' }); res.end(body); }
  catch { res.writeHead(404); res.end('Not found'); }
});
server.listen(port, () => console.log(`Study Garden: http://localhost:${port}`));
