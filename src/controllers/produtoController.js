const Produto = require('../models/Produto');

const ler = (b) => ({
  nome: String(b.nome || '').trim(),
  marca: String(b.marca || '').trim(),
  quantidade: Math.max(0, parseInt(b.quantidade, 10) || 0),
  estoque_minimo: Math.max(0, parseInt(b.estoque_minimo, 10) || 0),
});

exports.listar = (req, res) => res.render('produtos/index', { titulo: 'Produtos', produtos: Produto.listar() });

exports.formNovo = (req, res) =>
  res.render('produtos/form', { titulo: 'Novo produto', produto: { nome: '', marca: '', quantidade: 0, estoque_minimo: 1 }, editando: false });

exports.criar = (req, res) => {
  const dados = ler(req.body);
  if (!dados.nome) {
    req.flash('erro', 'Escreva o nome do produto.');
    return res.redirect('/produtos/novo');
  }
  Produto.criar(dados);
  req.flash('sucesso', `“${dados.nome}” foi cadastrado!`);
  res.redirect('/produtos');
};

exports.formEditar = (req, res) => {
  const produto = Produto.buscar(req.params.id);
  if (!produto) return res.redirect('/produtos');
  res.render('produtos/form', { titulo: 'Editar produto', produto, editando: true });
};

exports.atualizar = (req, res) => {
  const dados = ler(req.body);
  if (!dados.nome) {
    req.flash('erro', 'Escreva o nome do produto.');
    return res.redirect(`/produtos/${req.params.id}/editar`);
  }
  Produto.atualizar(req.params.id, dados);
  req.flash('sucesso', 'Produto atualizado!');
  res.redirect('/produtos');
};

exports.remover = (req, res) => {
  Produto.desativar(req.params.id);
  req.flash('sucesso', 'Produto removido da lista. O histórico dele continua nos relatórios.');
  res.redirect('/produtos');
};
