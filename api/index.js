// index.js
// Ponto de entrada da API REST da "Plataforma de Podcasts e Áudios".
// Define as três rotas exigidas (GET /status, GET /podcasts, GET /podcasts/:id),
// padroniza a estrutura das respostas JSON e os códigos HTTP (200, 404, 500).

const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

// Caminho do arquivo JSON externo onde ficam os dados simulados.
// Os dados NÃO ficam embutidos no código, conforme exigido no enunciado.
const PODCASTS_PATH = path.join(__dirname, 'data', 'podcasts.json');

// Lê e desserializa o arquivo de dados a cada requisição.
// Optei por ler sob demanda (e não em cache) para que, durante os testes e o
// desenvolvimento, qualquer alteração no JSON seja refletida sem reiniciar o servidor.
function carregarPodcasts() {
  const conteudo = fs.readFileSync(PODCASTS_PATH, 'utf-8');
  return JSON.parse(conteudo);
}

// GET /status -> informações de saúde da aplicação (nome, versão e status).
app.get('/status', (req, res) => {
  res.status(200).json({
    nome: 'API Plataforma de Podcasts e Áudios',
    versao: '1.0.0',
    status: 'online',
  });
});

// GET /podcasts -> lista completa de podcasts.
// Resposta padronizada: { total, dados }.
app.get('/podcasts', (req, res) => {
  try {
    const podcasts = carregarPodcasts();
    res.status(200).json({
      total: podcasts.length,
      dados: podcasts,
    });
  } catch (erro) {
    // Falha ao ler/parsear o arquivo -> erro interno do servidor (500).
    res.status(500).json({ erro: 'Erro interno ao carregar os podcasts.' });
  }
});

// GET /podcasts/:id -> retorna um único podcast pelo identificador.
// Retorna 404 quando o id não existe e 200 quando encontrado.
app.get('/podcasts/:id', (req, res) => {
  try {
    const id = Number(req.params.id);
    const podcasts = carregarPodcasts();
    const podcast = podcasts.find((p) => p.id === id);

    if (!podcast) {
      return res
        .status(404)
        .json({ erro: `Podcast com id ${req.params.id} não encontrado.` });
    }

    return res.status(200).json({ dados: podcast });
  } catch (erro) {
    return res.status(500).json({ erro: 'Erro interno ao buscar o podcast.' });
  }
});

// Exporta o app para que os testes (Supertest) possam importá-lo sem subir a porta.
module.exports = app;

// Só inicia o servidor quando o arquivo é executado diretamente (node index.js),
// e não quando é importado pelos testes. Isso evita que a porta fique presa nos testes.
if (require.main === module) {
  const PORTA = process.env.PORT || 3000;
  app.listen(PORTA, () => {
    // eslint-disable-next-line no-console
    console.log(`API rodando em http://localhost:${PORTA}`);
  });
}
