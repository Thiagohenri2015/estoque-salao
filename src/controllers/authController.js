const Operador = require('../models/Operador');

exports.formLogin = (req, res) => res.render('auth/login', { layout: 'layouts/publico', titulo: 'Entrar' });

exports.login = (req, res) => {
  const op = Operador.autenticar(req.body.usuario, req.body.senha);
  if (!op) {
    req.flash('erro', 'Usuário ou senha incorretos. Confira e tente de novo.');
    return res.redirect('/login');
  }
  const destino = req.session.voltarPara || '/';
  // regenera a sessão após o login (evita fixação de sessão)
  req.session.regenerate(() => {
    req.session.operadorId = op.id;
    res.redirect(destino.startsWith('/') ? destino : '/');
  });
};

exports.logout = (req, res) => req.session.destroy(() => res.redirect('/login'));

exports.formSenha = (req, res) => res.render('auth/senha', { titulo: 'Trocar senha' });

exports.trocarSenha = (req, res) => {
  const { atual, nova, confirmar } = req.body;
  if (!Operador.senhaConfere(req.session.operadorId, atual || '')) {
    req.flash('erro', 'A senha atual não confere.');
    return res.redirect('/senha');
  }
  if (!nova || nova.length < 6 || nova !== confirmar) {
    req.flash('erro', 'A nova senha precisa ter 6 letras ou mais, e as duas devem ser iguais.');
    return res.redirect('/senha');
  }
  Operador.trocarSenha(req.session.operadorId, nova);
  req.flash('sucesso', 'Senha trocada com sucesso!');
  res.redirect('/');
};
