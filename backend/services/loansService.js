const Loan = require('../models/Loan');
const Book = require('../models/Book');
const User = require('../models/User');
const httpError = require('../utils/httpError');
const { getPagination, buildPage } = require('../utils/pagination');

const populateLoan = [
    { path: 'book', select: 'title author isbn availableCopies' },
    { path: 'user', select: 'name email' },
];

class LoansService {
    // Filtros: estado (activo, vencido o devuelto), usuario y libro
    async find(query = {}) {
        const filter = {};
        const now = new Date();

        if (query.status === 'activo') Object.assign(filter, { status: 'activo', dueDate: { $gte: now } });
        if (query.status === 'vencido') Object.assign(filter, { status: 'activo', dueDate: { $lt: now } });
        if (query.status === 'devuelto') filter.status = 'devuelto';
        if (query.user) filter.user = query.user;
        if (query.book) filter.book = query.book;

        const pagination = getPagination(query);
        const [loans, total] = await Promise.all([
            Loan.find(filter)
                .populate(populateLoan)
                .sort({ loanDate: -1 })
                .skip(pagination.skip)
                .limit(pagination.limit),
            Loan.countDocuments(filter),
        ]);

        return buildPage(loans, total, pagination);
    }

    async findOne(id) {
        const loan = await Loan.findById(id).populate(populateLoan);
        if (!loan) throw httpError(404, 'Préstamo no encontrado');
        return loan;
    }

    async create({ book: bookId, user: userId, dueDate }) {
        // RN-04: el libro y el usuario deben existir
        const [book, user] = await Promise.all([Book.findById(bookId), User.exists({ _id: userId })]);
        if (!book) throw httpError(404, 'El libro seleccionado no existe');
        if (!user) throw httpError(404, 'El usuario seleccionado no existe');

        // RN-03 y RN-08: solo se descuenta si queda al menos un ejemplar.
        // Se hace en una sola operación para que dos préstamos simultáneos no dejen el stock en negativo.
        const updated = await Book.findOneAndUpdate(
            { _id: bookId, availableCopies: { $gt: 0 } },
            { $inc: { availableCopies: -1 } },
            { new: true }
        );
        if (!updated) {
            throw httpError(409, `No hay ejemplares disponibles de "${book.title}"`);
        }

        try {
            const loan = await Loan.create({ book: bookId, user: userId, dueDate });
            return this.findOne(loan._id);
        } catch (error) {
            // Si no se pudo guardar el préstamo regresamos el ejemplar
            await Book.updateOne({ _id: bookId }, { $inc: { availableCopies: 1 } });
            throw error;
        }
    }

    // Solo se puede cambiar la fecha límite de un préstamo activo
    async update(id, { dueDate }) {
        const loan = await Loan.findById(id);
        if (!loan) throw httpError(404, 'Préstamo no encontrado');
        if (loan.status === 'devuelto') {
            throw httpError(409, 'No se puede modificar un préstamo que ya fue devuelto');
        }

        loan.dueDate = dueDate;
        await loan.save();
        return this.findOne(id);
    }

    // RN-09 y RN-11: registra la devolución y regresa el ejemplar al inventario
    async returnLoan(id) {
        const loan = await Loan.findOneAndUpdate(
            { _id: id, status: 'activo' },
            { status: 'devuelto', returnDate: new Date() },
            { new: true }
        );

        if (!loan) {
            const exists = await Loan.exists({ _id: id });
            if (!exists) throw httpError(404, 'Préstamo no encontrado');
            throw httpError(409, 'Este préstamo ya fue devuelto');
        }

        await Book.updateOne({ _id: loan.book }, { $inc: { availableCopies: 1 } });
        return this.findOne(id);
    }

    // Si se borra un préstamo que seguía activo, el ejemplar vuelve a estar disponible
    async delete(id) {
        const loan = await Loan.findById(id);
        if (!loan) throw httpError(404, 'Préstamo no encontrado');

        if (loan.status === 'activo') {
            await Book.updateOne({ _id: loan.book }, { $inc: { availableCopies: 1 } });
        }

        await loan.deleteOne();
        return loan;
    }
}

module.exports = LoansService;
