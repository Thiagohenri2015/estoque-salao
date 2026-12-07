const router = require('express').Router();
const { exigirLogin } = require('../middlewares/auth');
const dashboard = require('../controllers/dashboardController');

router.use(require('./auth.routes')); // login/logout são públicos (cada rota se protege)

// Tudo abaixo exige login
router.use(exigirLogin);
router.get('/', dashboard.inicio);
router.use('/produtos', require('./produto.routes'));
router.use('/movimentacoes', require('./movimentacao.routes'));
router.use('/relatorios', require('./relatorio.routes'));

module.exports = router;
