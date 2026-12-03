const sqlite3 = require('sqlite3').verbose();

// Cria (ou abre) o arquivo banco.db
const db = new sqlite3.Database('./banco.db', (erro) => {
  if (erro) {
    console.error('Erro ao abrir o banco:', erro.message);
    return;
  }
  console.log('Banco banco.db criado/aberto com sucesso!');
});

// Cria as tabelas
db.serialize(() => {
  // Tabela de usuários administradores
  db.run(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario TEXT NOT NULL UNIQUE,
      senha TEXT NOT NULL,
      nome TEXT NOT NULL,
      criado_em TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Tabela de aplicativos
  db.run(`
    CREATE TABLE IF NOT EXISTS aplicativos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      categoria TEXT NOT NULL,
      descricao TEXT,
      link TEXT,
      icone TEXT DEFAULT '✨',
      criado_em TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Tabela de equipamentos físicos
  db.run(`
    CREATE TABLE IF NOT EXISTS equipamentos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      categoria TEXT NOT NULL,
      descricao TEXT,
      link TEXT,
      criado_em TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Insere os usuários administradores iniciais
  const admins = [
    ['guilherme', 'Bomba2003@', 'Guilherme'],
    ['amanda', '545232', 'Amanda'],
    ['raissa', 'carro321@', 'Raissa'],
    ['iasmim', '0105', 'Iasmim']
  ];

  const stmt = db.prepare(
    'INSERT OR IGNORE INTO usuarios (usuario, senha, nome) VALUES (?, ?, ?)'
  );
  admins.forEach(([usuario, senha, nome]) => stmt.run(usuario, senha, nome));
  stmt.finalize();

  // Insere alguns aplicativos iniciais
  const apps = [
    ['NVDA', 'visual estudos', 'Leitor de tela gratuito e em português para Windows.', 'https://www.nvaccess.org/', '🔊'],
    ['Enable Viacam', 'motora estudos', 'Controla o cursor do mouse com movimentos da cabeça.', 'https://eviacam.crea-si.com/', '📷'],
    ['Be My Eyes', 'visual', 'Conecta pessoas cegas a voluntários por vídeo ao vivo.', 'https://www.bemyeyes.com/language/portuguese', '🤝'],
    ['VLibras', 'auditiva', 'Traduz conteúdos digitais para Libras.', 'https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/vlibras', '🤟']
  ];

  const stmtApp = db.prepare(
    'INSERT INTO aplicativos (nome, categoria, descricao, link, icone) VALUES (?, ?, ?, ?, ?)'
  );
  apps.forEach((app) => stmtApp.run(app));
  stmtApp.finalize();
});

db.close((erro) => {
  if (erro) console.error(erro.message);
  else console.log('Tabelas criadas e dados iniciais inseridos!');
});