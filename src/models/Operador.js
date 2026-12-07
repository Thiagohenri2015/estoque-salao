const db = require('../config/database');
const bcrypt = require('bcryptjs');

module.exports = {
  buscarPorUsuario: (usuario) => db.prepare('SELECT * FROM operadores WHERE usuario = ?').get(usuario),
  buscarPorId: (id) => db.prepare('SELECT id, nome, usuario FROM operadores WHERE id = ?').get(id),
  autenticar(usuario, senha) {
    const op = this.buscarPorUsuario(String(usuario || '').trim().toLowerCase());
    if (!op || !bcrypt.compareSync(String(senha || ''), op.senha_hash)) return null;
    return { id: op.id, nome: op.nome };
  },
  criar({ nome, usuario, senha }) {
    return db
      .prepare('INSERT INTO operadores (nome, usuario, senha_hash) VALUES (?,?,?)')
      .run(nome, usuario.toLowerCase(), bcrypt.hashSync(senha, 10));
  },
  trocarSenha(id, nova) {
    db.prepare('UPDATE operadores SET senha_hash = ? WHERE id = ?').run(bcrypt.hashSync(nova, 10), id);
  },
  total: () => db.prepare('SELECT COUNT(*) n FROM operadores').get().n,
  senhaConfere(id, senha) {
    const op = db.prepare('SELECT senha_hash FROM operadores WHERE id = ?').get(id);
    return !!op && bcrypt.compareSync(senha, op.senha_hash);
  },
};
