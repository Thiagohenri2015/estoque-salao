const router = require('express').Router();
const c = require('../controllers/relatorioController');

router.get('/', c.index);
router.get('/imprimir', c.imprimirMovimentacoes);
router.get('/csv', c.exportarCsv);
router.get('/lista-armario', c.listaArmario);

module.exports = router;
