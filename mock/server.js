// Servidor mock local que reproduz os exemplos da collection
const http = require('http');

const PORTA = process.env.PORT || 3000;

const climas = {
  'sao paulo': { cidade: 'São Paulo', pais: 'BR', temperatura: 24.5, sensacao: 25.1, umidade: 68, descricao: 'céu limpo' },
  recife: { cidade: 'Recife', pais: 'BR', temperatura: 29.8, sensacao: 33.0, umidade: 79, descricao: 'nuvens dispersas' },
};

const favoritos = {};
let proximoId = 101;

const responder = (res, status, corpo) => {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(corpo === undefined ? '' : JSON.stringify(corpo));
};

const lerCorpo = (req) =>
  new Promise((resolve) => {
    let dados = '';
    req.on('data', (parte) => (dados += parte));
    req.on('end', () => resolve(dados ? JSON.parse(dados) : {}));
  });

const aleatorio = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const servidor = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const cidade = (url.searchParams.get('cidade') || '').toLowerCase();

  if (req.method === 'GET' && url.pathname === '/clima') {
    const clima = climas[cidade];
    if (!clima) return responder(res, 404, { erro: 'Cidade não encontrada' });
    return responder(res, 200, {
      ...clima,
      idioma: url.searchParams.get('lang'),
      unidade: url.searchParams.get('units'),
    });
  }

  if (req.method === 'GET' && url.pathname === '/clima/previsao') {
    const previsao = [1, 2, 3].map((dia) => ({ dia, minima: 15, maxima: aleatorio(15, 35) }));
    return responder(res, 200, { cidade: url.searchParams.get('cidade'), previsao });
  }

  if (req.method === 'POST' && url.pathname === '/favoritos') {
    const corpo = await lerCorpo(req);
    const favorito = { id: proximoId++, cidade: corpo.cidade, apelido: corpo.apelido };
    favoritos[favorito.id] = favorito;
    return responder(res, 201, favorito);
  }

  const patch = url.pathname.match(/^\/favoritos\/(\d+)$/);
  if (req.method === 'PATCH' && patch) {
    const favorito = favoritos[patch[1]];
    if (!favorito) return responder(res, 404, { erro: 'Favorito não encontrado' });
    Object.assign(favorito, await lerCorpo(req));
    return responder(res, 200, favorito);
  }

  responder(res, 404, { erro: 'Rota não encontrada' });
});

if (require.main === module) {
  servidor.listen(PORTA, () => console.log(`Mock rodando em http://localhost:${PORTA}`));
}

module.exports = servidor;
