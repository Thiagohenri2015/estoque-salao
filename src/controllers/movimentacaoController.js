const Produto = require('../models/Produto');
const Movimentacao = require('../models/Movimentacao');

const TIPOS = ['saida', 'devolucao', 'entrada'];

exports.form = (req, res) =>
  res.render('movimentacoes/form', {
    titulo: 'Entrada e saída',
    produtos: Produto.listar(),
    profissionais: Movimentacao.profissionais(),
    recentes: Movimentacao.recentes(5),
    tipoInicial: TIPOS.includes(req.query.tipo) ? req.query.tipo : 'saida',
    produtoInicial: req.query.produto || '',
  });

exports.registrar = (req, res) => {
  const { tipo, produto_id, profissional, observacao } = req.body;
  const quantidade = parseInt(req.body.quantidade, 10);
  const voltar = `/movimentacoes?tipo=${encodeURIComponent(tipo || '')}`;

  if (!TIPOS.includes(tipo)) { req.flash('erro', 'Escolha o que deseja fazer: retirar, devolver ou dar entrada.'); return res.redirect('/movimentacoes'); }
  if (!produto_id) { req.flash('erro', 'Escolha o produto.'); return res.redirect(voltar); }
  if (!quantidade || quantidade < 1) { req.flash('erro', 'Informe uma quantidade maior que zero.'); return res.redirect(voltar); }
  const nome = String(profissional || '').trim();
  if (!nome) { req.flash('erro', tipo === 'devolucao' ? 'Escreva o nome de quem devolveu.' : 'Escreva o nome de quem retirou.'); return res.redirect(voltar); }

  try {
    Movimentacao.registrar({
      produto_id, tipo, quantidade, profissional: nome,
      operador_id: req.session.operadorId,
      observacao: String(observacao || '').trim().slice(0, 200),
    });
  } catch (e) {
    req.flash('erro', e.message);
    return res.redirect(voltar);
  }
  const verbo = { saida: 'Retirada registrada', devolucao: 'Devolução registrada', entrada: 'Entrada registrada' }[tipo];
  req.flash('sucesso', `${verbo} com sucesso!`);
  res.redirect(voltar);
};
