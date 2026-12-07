const path = require('path');
const Database = require('better-sqlite3');

const db = new Database(path.join(__dirname, '../../data/salao.db'));
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS operadores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    usuario TEXT NOT NULL UNIQUE,
    senha_hash TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS produtos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    marca TEXT DEFAULT '',
    quantidade INTEGER NOT NULL DEFAULT 0 CHECK (quantidade >= 0),
    estoque_minimo INTEGER NOT NULL DEFAULT 1,
    ativo INTEGER NOT NULL DEFAULT 1
  );
  CREATE TABLE IF NOT EXISTS movimentacoes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    produto_id INTEGER NOT NULL REFERENCES produtos(id),
    tipo TEXT NOT NULL CHECK (tipo IN ('entrada','saida','devolucao')),
    quantidade INTEGER NOT NULL CHECK (quantidade > 0),
    profissional TEXT NOT NULL,
    operador_id INTEGER NOT NULL REFERENCES operadores(id),
    observacao TEXT DEFAULT '',
    criado_em TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_mov_data ON movimentacoes(criado_em);
`);

module.exports = db;
