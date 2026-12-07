// Mensagens de sucesso/erro que aparecem uma única vez após redirecionar
module.exports = (req, res, next) => {
  res.locals.flash = req.session.flash || null;
  delete req.session.flash;
  req.flash = (tipo, texto) => { req.session.flash = { tipo, texto }; };
  next();
};
