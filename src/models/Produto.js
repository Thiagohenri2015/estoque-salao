const db = require('../config/database');

module.exports = {
  listar: () => db.prepare('SELECT * FROM produtos WHERE ativo = 1 ORDER BY nome COLLATE NOCASE').all(),
  buscar: (id) => db.prepare('SELECT * FROM produtos WHERE id = ? AND ativo = 1').get(id),
  criar: ({ nome, marca, quantidade, estoque_minimo }) =>
    db
      .prepare('INSERT INTO produtos (nome, marca, quantidade, estoque_minimo) VALUES (?,?,?,?)')
      .run(nome, marca, quantidade, estoque_minimo),
  atualizar: (id, { nome, marca, estoque_minimo }) =>
    db.prepare('UPDATE produtos SET nome = ?, marca = ?, estoque_minimo = ? WHERE id = ?').run(nome, marca, estoque_minimo, id),
  // Não apaga de verdade, para manter o histórico de movimentações
  desativar: (id) => db.prepare('UPDATE produtos SET ativo = 0 WHERE id = ?').run(id),
  baixoEstoque: () =>
    db.prepare('SELECT * FROM produtos WHERE ativo = 1 AND quantidade <= estoque_minimo ORDER BY quantidade').all(),
  resumo: () =>
    db.prepare('SELECT COUNT(*) itens, COALESCE(SUM(quantidade),0) unidades FROM produtos WHERE ativo = 1').get(),
};
