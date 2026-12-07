const Produto = require('../models/Produto');
const Movimentacao = require('../models/Movimentacao');
const { inicioDoDia, fimDoDia, hojeBR, dataHora, rotuloTipo } = require('../utils/formatadores');

function lerFiltros(q) {
  const f = { de: q.de || '', ate: q.ate || '', tipo: q.tipo || '', produto_id: q.produto_id || '', profissional: (q.profissional || '').trim() };
  const registros = Movimentacao.filtrar({
    de: f.de ? inicioDoDia(f.de) : null,
    ate: f.ate ? fimDoDia(f.ate) : null,
    tipo: f.tipo, produto_id: f.produto_id, profissional: f.profissional,
  });
  return { f, registros };
}

exports.index = (req, res) => {
  const { f, registros } = lerFiltros(req.query);
  res.render('relatorios/index', {
    titulo: 'Relatórios', filtros: f, registros, produtos: Produto.listar(),
    queryString: new URLSearchParams(req.query).toString(),
  });
};

exports.imprimirMovimentacoes = (req, res) => {
  const { f, registros } = lerFiltros(req.query);
  res.render('relatorios/imprimir-movimentacoes', { layout: 'layouts/impressao', titulo: 'Relatório de movimentações', filtros: f, registros });
};

exports.exportarCsv = (req, res) => {
  const { registros } = lerFiltros(req.query);
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const linhas = [['Data e hora', 'Ação', 'Produto', 'Quantidade', 'Pessoa', 'Registrado por', 'Observação'].map(esc).join(';')];
  registros.forEach((r) =>
    linhas.push([dataHora(r.criado_em), rotuloTipo[r.tipo], r.produto, r.quantidade, r.profissional, r.operador, r.observacao].map(esc).join(';'))
  );
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="movimentacoes-${hojeBR()}.csv"`);
  res.send('\uFEFF' + linhas.join('\r\n')); // BOM para o Excel abrir com acentos
};

exports.listaArmario = (req, res) =>
  res.render('relatorios/lista-armario', { layout: 'layouts/impressao', titulo: 'Lista do armário', produtos: Produto.listar(), hoje: hojeBR() });
