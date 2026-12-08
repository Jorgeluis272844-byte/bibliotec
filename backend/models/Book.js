const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true, maxlength: 150 },
        author: { type: String, required: true, trim: true, maxlength: 100 },
        isbn: { type: String, required: true, trim: true, unique: true },
        publishedYear: { type: Number, min: 1000 },
        description: { type: String, trim: true, maxlength: 1000, default: '' },
        // Relación por referencia: cada libro pertenece a una categoría
        category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
        totalCopies: { type: Number, required: true, min: 1 },
        // Se actualiza sola al prestar (-1) y al devolver (+1)
        availableCopies: { type: Number, required: true, min: 0 },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Book', bookSchema);
