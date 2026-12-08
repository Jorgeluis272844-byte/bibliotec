const mongoose = require('mongoose');

const loanSchema = new mongoose.Schema(
    {
        // Relaciones por referencia: el libro prestado y el usuario que lo tiene
        book: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        loanDate: { type: Date, default: Date.now },
        dueDate: { type: Date, required: true },
        returnDate: { type: Date, default: null },
        status: { type: String, enum: ['activo', 'devuelto'], default: 'activo' },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Loan', loanSchema);
