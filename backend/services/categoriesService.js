const Category = require('../models/Category');
const Book = require('../models/Book');
const httpError = require('../utils/httpError');

class CategoriesService {
    // Lista todas las categorías con cuántos libros tiene cada una
    async find() {
        const categories = await Category.find().sort({ name: 1 }).lean();
        const counts = await Book.aggregate([{ $group: { _id: '$category', total: { $sum: 1 } } }]);
        const map = new Map(counts.map((c) => [String(c._id), c.total]));
        return categories.map((c) => ({ ...c, booksCount: map.get(String(c._id)) || 0 }));
    }

    async findOne(id) {
        const category = await Category.findById(id);
        if (!category) throw httpError(404, 'Categoría no encontrada');
        return category;
    }

    async create(data) {
        return Category.create(data);
    }

    async update(id, changes) {
        const category = await Category.findByIdAndUpdate(id, changes, {
            new: true,
            runValidators: true,
        });
        if (!category) throw httpError(404, 'Categoría no encontrada');
        return category;
    }

    // RN-05: no se puede eliminar una categoría que tiene libros asociados
    async delete(id) {
        const category = await this.findOne(id);
        const books = await Book.countDocuments({ category: id });

        if (books > 0) {
            throw httpError(409, `No se puede eliminar "${category.name}" porque tiene ${books} libro(s) asociados`);
        }

        await category.deleteOne();
        return category;
    }
}

module.exports = CategoriesService;
