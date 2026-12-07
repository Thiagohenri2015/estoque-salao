// Botões + e − das quantidades
document.querySelectorAll('[data-passo]').forEach((btn) =>
  btn.addEventListener('click', () => {
    const campo = document.getElementById(btn.dataset.alvo);
    const min = campo.min === '' ? 0 : Number(campo.min);
    campo.value = Math.max(min, (Number(campo.value) || 0) + Number(btn.dataset.passo));
  })
);

// Pergunta antes de ações que apagam
document.querySelectorAll('form[data-confirmar]').forEach((f) =>
  f.addEventListener('submit', (e) => { if (!confirm(f.dataset.confirmar)) e.preventDefault(); })
);

// Mostrar/ocultar senha
document.querySelectorAll('[data-mostrar-senha]').forEach((btn) =>
  btn.addEventListener('click', () => {
    const campo = document.getElementById(btn.dataset.mostrarSenha);
    const mostrar = campo.type === 'password';
    campo.type = mostrar ? 'text' : 'password';
    btn.textContent = mostrar ? 'Ocultar' : 'Mostrar';
  })
);

// Imprimir / voltar nas telas de impressão
document.querySelectorAll('[data-imprimir]').forEach((b) => b.addEventListener('click', () => window.print()));
document.querySelectorAll('[data-voltar]').forEach((b) => b.addEventListener('click', () => (history.length > 1 ? history.back() : window.close())));

// Pergunta "Quem retirou?" vira "Quem devolveu?" conforme a escolha
const legenda = document.getElementById('legenda-pessoa');
if (legenda) {
  const textos = { saida: '4. Quem retirou?', devolucao: '4. Quem devolveu?', entrada: '4. Quem recebeu o produto?' };
  const atualizar = () => {
    const marcado = document.querySelector('input[name="tipo"]:checked');
    if (marcado) legenda.textContent = textos[marcado.value];
  };
  document.querySelectorAll('input[name="tipo"]').forEach((r) => r.addEventListener('change', atualizar));
  atualizar();
}
