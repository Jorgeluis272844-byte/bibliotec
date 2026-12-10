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
    { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

// RN-10: un préstamo activo cuya fecha límite ya pasó se considera "vencido".
// No se guarda en la base: se calcula cada vez para que siempre esté al día.
loanSchema.virtual('isOverdue').get(function isOverdue() {
    return this.status === 'activo' && this.dueDate < new Date();
});

module.exports = mongoose.model('Loan', loanSchema);
