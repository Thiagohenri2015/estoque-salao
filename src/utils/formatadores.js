const { fusoHorario } = require('../config/app');

const dataHora = (iso) =>
  new Date(iso).toLocaleString('pt-BR', { timeZone: fusoHorario, dateStyle: 'short', timeStyle: 'short' });

// "2026-10-19" -> limites ISO do dia no fuso do Brasil (UTC-3, sem horário de verão)
const inicioDoDia = (d) => new Date(`${d}T00:00:00-03:00`).toISOString();
const fimDoDia = (d) => new Date(`${d}T23:59:59.999-03:00`).toISOString();
const hojeBR = () => new Date().toLocaleDateString('en-CA', { timeZone: fusoHorario });
const dataBR = (d) => d.split('-').reverse().join('/');

const rotuloTipo = { entrada: 'Entrada no estoque', saida: 'Retirada', devolucao: 'Devolução' };

module.exports = { dataHora, inicioDoDia, fimDoDia, hojeBR, dataBR, rotuloTipo };
