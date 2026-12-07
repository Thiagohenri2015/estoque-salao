const Produto = require('../models/Produto');
const Movimentacao = require('../models/Movimentacao');

exports.inicio = (req, res) =>
  res.render('dashboard/index', {
    titulo: 'Início',
    resumo: Produto.resumo(),
    baixoEstoque: Produto.baixoEstoque(),
    pendencias: Movimentacao.pendencias(),
    recentes: Movimentacao.recentes(6),
  });
