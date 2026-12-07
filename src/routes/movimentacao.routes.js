const router = require('express').Router();
const c = require('../controllers/movimentacaoController');

router.get('/', c.form);
router.post('/', c.registrar);

module.exports = router;
