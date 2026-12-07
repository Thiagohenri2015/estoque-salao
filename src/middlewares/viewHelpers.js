const f = require('../utils/formatadores');
module.exports = (req, res, next) => {
  Object.assign(res.locals, f, { rotaAtual: req.path });
  next();
};
