const router = require('express').Router();
const rateLimit = require('express-rate-limit');
const c = require('../controllers/authController');
const { apenasVisitante, exigirLogin } = require('../middlewares/auth');

// Protege contra tentativas de adivinhar a senha (importante com link externo)
const limitarLogin = rateLimit({
  windowMs: 15 * 60 * 1000, max: 10, standardHeaders: true, legacyHeaders: false,
  handler: (req, res) => { req.flash('erro', 'Muitas tentativas. Aguarde alguns minutos e tente de novo.'); res.redirect('/login'); },
});

router.get('/login', apenasVisitante, c.formLogin);
router.post('/login', apenasVisitante, limitarLogin, c.login);
router.post('/sair', exigirLogin, c.logout);
router.get('/senha', exigirLogin, c.formSenha);
router.post('/senha', exigirLogin, c.trocarSenha);

module.exports = router;
