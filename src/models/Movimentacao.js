const db = require('../config/database');

const SINAL = { entrada: 1, devolucao: 1, saida: -1 };

const SELECT = `
  SELECT m.*, p.nome AS produto, p.marca, o.nome AS operador
  FROM movimentacoes m
  JOIN produtos p ON p.id = m.produto_id
  JOIN operadores o ON o.id = m.operador_id`;

module.exports = {
  // Registra a movimentação e atualiza o estoque na mesma transação
  registrar: db.transaction(({ produto_id, tipo, quantidade, profissional, operador_id, observacao }) => {
    const produto = db.prepare('SELECT quantidade FROM produtos WHERE id = ? AND ativo = 1').get(produto_id);
    if (!produto) throw new Error('Produto não encontrado.');
    const novoSaldo = produto.quantidade + SINAL[tipo] * quantidade;
    if (novoSaldo < 0) throw new Error(`Só existem ${produto.quantidade} unidade(s) deste produto.`);
    db.prepare('UPDATE produtos SET quantidade = ? WHERE id = ?').run(novoSaldo, produto_id);
    db.prepare(
      `INSERT INTO movimentacoes (produto_id, tipo, quantidade, profissional, operador_id, observacao, criado_em)
       VALUES (?,?,?,?,?,?,?)`
    ).run(produto_id, tipo, quantidade, profissional, operador_id, observacao, new Date().toISOString());
  }),

  recentes: (limite = 8) => db.prepare(`${SELECT} ORDER BY m.id DESC LIMIT ?`).all(limite),

  filtrar({ de, ate, tipo, produto_id, profissional }) {
    const where = [];
    const args = [];
    if (de) { where.push('m.criado_em >= ?'); args.push(de); }
    if (ate) { where.push('m.criado_em <= ?'); args.push(ate); }
    if (tipo) { where.push('m.tipo = ?'); args.push(tipo); }
    if (produto_id) { where.push('m.produto_id = ?'); args.push(produto_id); }
    if (profissional) { where.push('m.profissional LIKE ?'); args.push(`%${profissional}%`); }
    const sql = `${SELECT} ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY m.id DESC LIMIT 2000`;
    return db.prepare(sql).all(...args);
  },

  profissionais: () =>
    db.prepare('SELECT DISTINCT profissional FROM movimentacoes ORDER BY profissional COLLATE NOCASE').all().map((r) => r.profissional),

  // Quem está com produtos na mão: retiradas menos devoluções, por pessoa e produto
  pendencias: () =>
    db
      .prepare(
        `SELECT m.profissional, p.nome AS produto,
                SUM(CASE m.tipo WHEN 'saida' THEN m.quantidade WHEN 'devolucao' THEN -m.quantidade ELSE 0 END) AS com_a_pessoa
         FROM movimentacoes m JOIN produtos p ON p.id = m.produto_id
         WHERE m.tipo IN ('saida','devolucao')
         GROUP BY m.profissional, m.produto_id
         HAVING com_a_pessoa > 0
         ORDER BY m.profissional COLLATE NOCASE`
      )
      .all(),
};
