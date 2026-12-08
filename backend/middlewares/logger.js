// Muestra en consola cada petición con su código y lo que tardó
function logger(req, res, next) {
    const inicio = Date.now();

    res.on('finish', () => {
        const ms = Date.now() - inicio;
        console.log(`${req.method} ${req.originalUrl} - ${res.statusCode} (${ms} ms)`);
    });

    next();
}

module.exports = logger;
