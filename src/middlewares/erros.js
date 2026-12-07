exports.naoEncontrado = (req, res) =>
  res.status(404).render('erro', { titulo: 'Página não encontrada', mensagem: 'Esta página não existe.' });

// eslint-disable-next-line no-unused-vars
exports.tratarErro = (err, req, res, next) => {
  console.error(err);
  res.status(500).render('erro', { titulo: 'Algo deu errado', mensagem: 'Tente novamente. Se continuar, chame quem cuida do sistema.' });
};
