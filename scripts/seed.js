// Cria a secretária inicial e alguns produtos de exemplo. Uso: npm run seed
const Operador = require('../src/models/Operador');
const Produto = require('../src/models/Produto');

if (Operador.total() === 0) {
  Operador.criar({ nome: 'Secretária', usuario: 'secretaria', senha: 'salao123' });
  console.log('Acesso criado -> usuário: secretaria | senha: salao123  (troque no menu "Trocar senha")');
} else console.log('Já existe operadora cadastrada.');

if (Produto.listar().length === 0) {
  [['Shampoo Hidratação', 'Exemplo', 6, 2], ['Máscara Nutritiva', 'Exemplo', 4, 2], ['Tintura 7.1', 'Exemplo', 10, 3]]
    .forEach(([nome, marca, quantidade, estoque_minimo]) => Produto.criar({ nome, marca, quantidade, estoque_minimo }));
  console.log('Produtos de exemplo criados.');
}
