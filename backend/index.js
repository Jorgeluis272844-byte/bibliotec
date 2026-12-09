require('dotenv').config({ quiet: true });
const express = require('express');
const cors = require('cors');
const { connectDatabase } = require('./config/database');
const routerApi = require('./routes/router');
const logger = require('./middlewares/logger');
const { notFound, errorHandler } = require('./middlewares/errorHandler');

const app = express();
const port = process.env.PORT || 3000;

// Solo se permiten peticiones desde los orígenes del .env (el frontend de Vite)
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim());

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
    res.json({ message: 'API de BiblioTec funcionando', docs: '/api/v1' });
});

routerApi(app);

app.use(notFound);
app.use(errorHandler); // Siempre al final

connectDatabase()
    .then(() => {
        app.listen(port, () => console.log(`API en http://localhost:${port}`));
    })
    .catch((error) => {
        console.error('No se pudo conectar a MongoDB:', error.message);
        process.exit(1);
    });
