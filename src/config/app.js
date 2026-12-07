require('dotenv').config();
module.exports = {
  port: process.env.PORT || 3000,
  sessionSecret: process.env.SESSION_SECRET || 'dev-secret-trocar',
  cookieSecure: process.env.COOKIE_SECURE === 'true',
  fusoHorario: 'America/Sao_Paulo',
};
