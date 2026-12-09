const jwt = require('jsonwebtoken');
const User = require('../models/User');
const httpError = require('../utils/httpError');

class AuthService {
    signToken(user) {
        return jwt.sign(
            { sub: String(user._id), role: user.role, name: user.name },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || '8h' }
        );
    }

    // RN-01: no se puede registrar un correo que ya existe
    async register({ name, email, password }) {
        const exists = await User.exists({ email: email.toLowerCase() });
        if (exists) throw httpError(409, 'Ya existe un usuario registrado con ese correo');

        // Desde el registro público siempre se crea con rol lector
        const user = await User.create({ name, email, password, role: 'lector' });
        return { token: this.signToken(user), user };
    }
}

module.exports = AuthService;
