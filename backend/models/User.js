const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const ROLES = ['admin', 'lector'];

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true, maxlength: 80 },
        email: { type: String, required: true, trim: true, lowercase: true, unique: true },
        // select: false para que nunca salga en las consultas por accidente
        password: { type: String, required: true, select: false },
        role: { type: String, enum: ROLES, default: 'lector' },
    },
    { timestamps: true }
);

// RN-02: la contraseña se guarda cifrada con bcrypt, nunca en texto plano
userSchema.pre('save', async function hashPassword() {
    if (!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = function comparePassword(plain) {
    return bcrypt.compare(plain, this.password);
};

// Al convertir a JSON quitamos la contraseña aunque se haya seleccionado
userSchema.set('toJSON', {
    transform: (doc, ret) => {
        delete ret.password;
        delete ret.__v;
        return ret;
    },
});

module.exports = mongoose.model('User', userSchema);
module.exports.ROLES = ROLES;
