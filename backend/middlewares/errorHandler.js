// Nombres de campos en español para los mensajes de duplicados
const CAMPOS = { email: 'correo', isbn: 'ISBN', name: 'nombre' };

// Ruta no encontrada: siempre respondemos JSON, nunca HTML
function notFound(req, res) {
    res.status(404).json({ message: `Ruta ${req.method} ${req.originalUrl} no encontrada` });
}

// Traduce los errores conocidos a su código HTTP correcto
function errorHandler(err, req, res, next) {
    let status = err.status || 500;
    let message = err.message || 'Error interno en el servidor';

    // JSON mal formado en el body
    if (err.type === 'entity.parse.failed') {
        status = 400;
        message = 'El cuerpo de la petición no es un JSON válido';
    }

    // Id con formato inválido que llegó hasta Mongoose
    if (err.name === 'CastError') {
        status = 400;
        message = `Valor inválido para el campo ${err.path}`;
    }

    // Validaciones del esquema de Mongoose
    if (err.name === 'ValidationError') {
        status = 400;
        message = Object.values(err.errors).map((e) => e.message).join(', ');
    }

    // Índice único duplicado (por ejemplo correo o ISBN repetido)
    if (err.code === 11000) {
        status = 409;
        const campo = Object.keys(err.keyValue || {})[0];
        message = `Ya existe un registro con ese ${CAMPOS[campo] || campo || 'valor'}`;
    }

    if (status === 500) {
        console.error(err);
        message = 'Error interno en el servidor';
    }

    res.status(status).json({ message });
}

module.exports = { notFound, errorHandler };
