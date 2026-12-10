const Book = require('../models/Book');
const Category = require('../models/Category');
const Loan = require('../models/Loan');
const httpError = require('../utils/httpError');
const { getPagination, buildPage, escapeRegex } = require('../utils/pagination');

class BooksService {
    // Listado con búsqueda por título/autor, filtro por categoría y disponibilidad, y paginación
    async find(query = {}) {
        const filter = {};

        if (query.search) {
            const regex = new RegExp(escapeRegex(query.search), 'i');
            filter.$or = [{ title: regex }, { author: regex }];
        }
        if (query.category) filter.category = query.category;
        if (query.available === 'true') filter.availableCopies = { $gt: 0 };
        if (query.available === 'false') filter.availableCopies = 0;

        const pagination = getPagination(query);
        const [books, total] = await Promise.all([
            Book.find(filter)
                .populate('category', 'name')
                .sort({ title: 1 })
                .skip(pagination.skip)
                .limit(pagination.limit),
            Book.countDocuments(filter),
        ]);

        return buildPage(books, total, pagination);
    }

    async findOne(id) {
        const book = await Book.findById(id).populate('category', 'name description');
        if (!book) throw httpError(404, 'Libro no encontrado');
        return book;
    }

    // RF-10: historial de préstamos de un libro, del más reciente al más antiguo
    async findLoans(id) {
        await this.findOne(id);
        return Loan.find({ book: id }).populate('user', 'name email').sort({ loanDate: -1 });
    }

    // No se permiten referencias a categorías que no existen
    async ensureCategory(categoryId) {
        const exists = await Category.exists({ _id: categoryId });
        if (!exists) throw httpError(404, 'La categoría seleccionada no existe');
    }

    async create(data) {
        await this.ensureCategory(data.category);
        const book = await Book.create({ ...data, availableCopies: data.totalCopies });
        return this.findOne(book._id);
    }

    async update(id, changes) {
        const book = await Book.findById(id);
        if (!book) throw httpError(404, 'Libro no encontrado');

        if (changes.category) await this.ensureCategory(changes.category);

        // Si cambia el total, los disponibles se ajustan con la misma diferencia
        if (changes.totalCopies !== undefined) {
            const prestados = book.totalCopies - book.availableCopies;
            if (changes.totalCopies < prestados) {
                throw httpError(409, `No puedes dejar menos de ${prestados} ejemplares: están prestados`);
            }
            book.availableCopies = changes.totalCopies - prestados;
        }

        Object.assign(book, changes);
        await book.save();
        return this.findOne(id);
    }

    // RN-06: no se puede eliminar un libro con préstamos activos
    async delete(id) {
        const book = await Book.findById(id);
        if (!book) throw httpError(404, 'Libro no encontrado');

        const activos = await Loan.countDocuments({ book: id, status: 'activo' });
        if (activos > 0) {
            throw httpError(409, `No se puede eliminar "${book.title}" porque tiene ${activos} préstamo(s) activos`);
        }

        // Los préstamos ya devueltos solo eran historial de este libro
        await Loan.deleteMany({ book: id });
        await book.deleteOne();
        return book;
    }
}

module.exports = BooksService;
