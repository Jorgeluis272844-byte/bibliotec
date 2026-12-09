const Book = require('../models/Book');
const Category = require('../models/Category');
const httpError = require('../utils/httpError');

class BooksService {
    async find() {
        return Book.find().populate('category', 'name').sort({ title: 1 });
    }

    async findOne(id) {
        const book = await Book.findById(id).populate('category', 'name description');
        if (!book) throw httpError(404, 'Libro no encontrado');
        return book;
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
        if (changes.category) await this.ensureCategory(changes.category);

        const book = await Book.findByIdAndUpdate(id, changes, { new: true, runValidators: true });
        if (!book) throw httpError(404, 'Libro no encontrado');
        return this.findOne(id);
    }

    async delete(id) {
        const book = await Book.findByIdAndDelete(id);
        if (!book) throw httpError(404, 'Libro no encontrado');
        return book;
    }
}

module.exports = BooksService;
