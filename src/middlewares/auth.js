const Operador = require('../models/Operador');

// Bloqueia qualquer rota se a secretária não estiver logada
exports.exigirLogin = (req, res, next) => {
  if (req.session.operadorId) return next();
  req.session.voltarPara = req.originalUrl;
  res.redirect('/login');
};

// Impede que quem já entrou veja a tela de login de novo
exports.apenasVisitante = (req, res, next) => (req.session.operadorId ? res.redirect('/') : next());

// Deixa o nome da operadora disponível em todas as telas
exports.carregarOperador = (req, res, next) => {
  res.locals.operador = req.session.operadorId ? Operador.buscarPorId(req.session.operadorId) : null;
  if (req.session.operadorId && !res.locals.operador) delete req.session.operadorId;
  next();
};
