const express = require('express');
const cors = require('cors');
const router = require('./routes');

function createApi() {
  const app = express();
  app.disable('x-powered-by');
  app.use(cors({ origin: true }));
  app.use(express.json({ limit: '2mb' }));
  app.use((req, res, next) => {
    res.on('finish', () => console.log(`${req.method} ${req.path} ${res.statusCode}`));
    next();
  });
  app.use('/api', router);
  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    console.error('API request failed:', error.code || error.name || 'unknown error');
    return res.status(error.status || 500).json({ message: error.status ? error.message : 'Não foi possível concluir a solicitação.' });
  });
  return app;
}

module.exports = { createApi };
