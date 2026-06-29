// tests/api.test.js
// Testes unitários da API usando Jest + Supertest.
// O Supertest sobe o app Express em memória, sem precisar abrir uma porta real.

const request = require('supertest');
const app = require('../index');

describe('GET /podcasts', () => {
  // Teste obrigatório 1: a rota da entidade central deve responder 200.
  test('deve retornar HTTP 200', async () => {
    const resposta = await request(app).get('/podcasts');
    expect(resposta.statusCode).toBe(200);
  });

  // Teste obrigatório 2: validação da estrutura do JSON retornado.
  // Garante o envelope { total, dados } e os campos obrigatórios de cada registro.
  test('deve retornar a estrutura JSON com os campos obrigatórios', async () => {
    const resposta = await request(app).get('/podcasts');

    expect(resposta.body).toHaveProperty('total');
    expect(resposta.body).toHaveProperty('dados');
    expect(Array.isArray(resposta.body.dados)).toBe(true);
    expect(resposta.body.dados.length).toBeGreaterThanOrEqual(10);

    const primeiro = resposta.body.dados[0];
    expect(primeiro).toHaveProperty('id');
    expect(primeiro).toHaveProperty('titulo');
    expect(primeiro).toHaveProperty('autor');
    expect(primeiro).toHaveProperty('categoria');
    expect(primeiro).toHaveProperty('duracaoSegundos');
  });
});

describe('GET /podcasts/:id', () => {
  // Teste obrigatório 3: id inexistente deve retornar 404 com mensagem de erro.
  test('deve retornar HTTP 404 para um id inexistente', async () => {
    const resposta = await request(app).get('/podcasts/99999');
    expect(resposta.statusCode).toBe(404);
    expect(resposta.body).toHaveProperty('erro');
  });

  // Teste 4 (autoria própria): além do "caminho feliz" (200), este teste verifica
  test('deve retornar o registro correto e íntegro para um id existente', async () => {
    const resposta = await request(app).get('/podcasts/3');

    expect(resposta.statusCode).toBe(200);
    expect(resposta.body.dados.id).toBe(3);
    expect(typeof resposta.body.dados.titulo).toBe('string');
    expect(resposta.body.dados.duracaoSegundos).toBeGreaterThan(0);
  });
});

describe('GET /status', () => {
  // Teste extra de saúde da aplicação (healthcheck).
  test('deve retornar HTTP 200 e os dados de saúde da aplicação', async () => {
    const resposta = await request(app).get('/status');
    expect(resposta.statusCode).toBe(200);
    expect(resposta.body).toHaveProperty('versao');
    expect(resposta.body.status).toBe('online');
  });
});
