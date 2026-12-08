require('dotenv').config({ quiet: true });
const express = require('express');
const { connectDatabase } = require('./config/database');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'API de BiblioTec funcionando', docs: '/api/v1' });
});

connectDatabase()
    .then(() => {
        app.listen(port, () => console.log(`API en http://localhost:${port}`));
    })
    .catch((error) => {
        console.error('No se pudo conectar a MongoDB:', error.message);
        process.exit(1);
    });
