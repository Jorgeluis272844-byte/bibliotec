const Category = require('../models/Category');
const httpError = require('../utils/httpError');

class CategoriesService {
    async find() {
        return Category.find().sort({ name: 1 });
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

    async delete(id) {
        const category = await Category.findByIdAndDelete(id);
        if (!category) throw httpError(404, 'Categoría no encontrada');
        return category;
    }
}

module.exports = CategoriesService;
