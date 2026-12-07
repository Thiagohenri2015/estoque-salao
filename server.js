const path = require('path');
const express = require('express');
const session = require('express-session');
const helmet = require('helmet');
const layouts = require('express-ejs-layouts');
const cfg = require('./src/config/app');
require('./src/config/database');

const app = express();
app.set('trust proxy', 1); // necessário atrás de Render, Cloudflare, ngrok etc.
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views'));
app.use(layouts);
app.set('layout', 'layouts/principal');

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", 'https://fonts.googleapis.com'],
      fontSrc: ['https://fonts.gstatic.com'],
      scriptSrc: ["'self'"],
      formAction: ["'self'"],
      upgradeInsecureRequests: cfg.cookieSecure ? [] : null,
    },
  },
}));
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  name: 'salao.sid', secret: cfg.sessionSecret, resave: false, saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', secure: cfg.cookieSecure, maxAge: 1000 * 60 * 60 * 10 },
}));

app.use(require('./src/middlewares/flash'));
app.use(require('./src/middlewares/viewHelpers'));
app.use(require('./src/middlewares/auth').carregarOperador);
app.use(require('./src/routes'));
app.use(require('./src/middlewares/erros').naoEncontrado);
app.use(require('./src/middlewares/erros').tratarErro);

app.listen(cfg.port, () => console.log(`Sistema do salão rodando em http://localhost:${cfg.port}`));
