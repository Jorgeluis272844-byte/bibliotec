const User = require('../models/User');
const httpError = require('../utils/httpError');

class UsersService {
    async find() {
        return User.find().sort({ name: 1 });
    }

    async findOne(id) {
        const user = await User.findById(id);
        if (!user) throw httpError(404, 'Usuario no encontrado');
        return user;
    }

    async ensureEmailAvailable(email, exceptId) {
        const filter = { email: email.toLowerCase() };
        if (exceptId) filter._id = { $ne: exceptId };
        if (await User.exists(filter)) {
            throw httpError(409, 'Ya existe un usuario registrado con ese correo');
        }
    }

    async create(data) {
        await this.ensureEmailAvailable(data.email);
        return User.create(data);
    }

    // Se usa save() y no findByIdAndUpdate para que el hook de bcrypt cifre la nueva contraseña
    async update(id, changes) {
        const user = await this.findOne(id);
        if (changes.email) await this.ensureEmailAvailable(changes.email, id);

        Object.assign(user, changes);
        await user.save();
        return user;
    }

    async delete(id, currentUserId) {
        if (String(id) === String(currentUserId)) {
            throw httpError(409, 'No puedes eliminar tu propia cuenta mientras tienes la sesión iniciada');
        }

        const user = await this.findOne(id);
        await user.deleteOne();
        return user;
    }
}

module.exports = UsersService;
