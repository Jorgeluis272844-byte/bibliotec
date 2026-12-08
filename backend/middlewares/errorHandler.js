// Ruta no encontrada: siempre respondemos JSON, nunca HTML
function notFound(req, res) {
    res.status(404).json({ message: `Ruta ${req.method} ${req.originalUrl} no encontrada` });
}

// Manejador central: todos los errores que lleguen con next(error) terminan aquí
function errorHandler(err, req, res, next) {
    const status = err.status || 500;
    let message = err.message || 'Error interno en el servidor';

    // Los errores 500 se registran en consola pero no se exponen al cliente
    if (status === 500) {
        console.error(err);
        message = 'Error interno en el servidor';
    }

    res.status(status).json({ message });
}

module.exports = { notFound, errorHandler };
