// Calcula skip/limit y arma el objeto de paginación que regresa la API
function getPagination(query) {
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;
    return { page, limit, skip: (page - 1) * limit };
}

function buildPage(data, total, { page, limit }) {
    return {
        data,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.max(Math.ceil(total / limit), 1),
        },
    };
}

// Escapa caracteres especiales para usar el texto del usuario en una RegExp
function escapeRegex(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

module.exports = { getPagination, buildPage, escapeRegex };
