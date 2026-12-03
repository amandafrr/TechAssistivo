const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORTA = 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Serve os arquivos do site (html, css, js)
app.use(express.static(__dirname));

// Abre o banco
const db = new sqlite3.Database('./banco.db');

// ---------- ROTA: Login ----------
app.post('/api/login', (req, res) => {
  const { usuario, senha } = req.body;

  db.get(
    'SELECT * FROM usuarios WHERE usuario = ? AND senha = ?',
    [usuario, senha],
    (erro, linha) => {
      if (erro) return res.status(500).json({ erro: 'Erro no banco' });
      if (!linha) return res.status(401).json({ erro: 'Usuário ou senha incorretos' });
      res.json({ sucesso: true, nome: linha.nome, usuario: linha.usuario });
    }
  );
});

// ---------- ROTA: Listar aplicativos ----------
app.get('/api/aplicativos', (req, res) => {
  db.all('SELECT * FROM aplicativos ORDER BY nome', (erro, linhas) => {
    if (erro) return res.status(500).json({ erro: 'Erro no banco' });
    res.json(linhas);
  });
});

// ---------- ROTA: Adicionar aplicativo ----------
app.post('/api/aplicativos', (req, res) => {
  const { nome, categoria, descricao, link, icone } = req.body;
  if (!nome || !categoria) {
    return res.status(400).json({ erro: 'Nome e categoria são obrigatórios' });
  }
  db.run(
    'INSERT INTO aplicativos (nome, categoria, descricao, link, icone) VALUES (?, ?, ?, ?, ?)',
    [nome, categoria, descricao || '', link || '#', icone || '✨'],
    function (erro) {
      if (erro) return res.status(500).json({ erro: 'Erro ao inserir' });
      res.json({ sucesso: true, id: this.lastID });
    }
  );
});

// ---------- ROTA: Excluir aplicativo ----------
app.delete('/api/aplicativos/:id', (req, res) => {
  db.run('DELETE FROM aplicativos WHERE id = ?', [req.params.id], function (erro) {
    if (erro) return res.status(500).json({ erro: 'Erro ao excluir' });
    res.json({ sucesso: true, removidos: this.changes });
  });
});

// ---------- ROTA: Listar equipamentos ----------
app.get('/api/equipamentos', (req, res) => {
  db.all('SELECT * FROM equipamentos ORDER BY categoria, nome', (erro, linhas) => {
    if (erro) return res.status(500).json({ erro: 'Erro no banco' });
    res.json(linhas);
  });
});

// ---------- ROTA: Adicionar equipamento ----------
app.post('/api/equipamentos', (req, res) => {
  const { nome, categoria, descricao, link } = req.body;
  if (!nome || !categoria) {
    return res.status(400).json({ erro: 'Nome e categoria são obrigatórios' });
  }
  db.run(
    'INSERT INTO equipamentos (nome, categoria, descricao, link) VALUES (?, ?, ?, ?)',
    [nome, categoria, descricao || '', link || '#'],
    function (erro) {
      if (erro) return res.status(500).json({ erro: 'Erro ao inserir' });
      res.json({ sucesso: true, id: this.lastID });
    }
  );
});

// ---------- ROTA: Excluir equipamento ----------
app.delete('/api/equipamentos/:id', (req, res) => {
  db.run('DELETE FROM equipamentos WHERE id = ?', [req.params.id], function (erro) {
    if (erro) return res.status(500).json({ erro: 'Erro ao excluir' });
    res.json({ sucesso: true, removidos: this.changes });
  });
});

// Inicia o servidor
app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});